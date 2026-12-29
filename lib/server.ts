import { neon } from "@neondatabase/serverless";
import crypto from "crypto";
import { cookies } from "next/headers";
import { seedState } from "./seed";

export type Role = "admin" | "gvcn" | "bcs";
export type Session = { uid: number; username: string; name: string; role: Role; cls: string };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyState = any;

export function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Chưa cấu hình DATABASE_URL trên Vercel (Neon riêng của app Cảnh báo sớm).");
  return neon(url);
}

let schemaReady: Promise<void> | null = null;
export function ensureSchema() {
  if (!schemaReady) {
    schemaReady = (async () => {
      const sql = db();
      await sql`CREATE TABLE IF NOT EXISTS cbs_accounts (
        id SERIAL PRIMARY KEY, username TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
        role TEXT NOT NULL CHECK (role IN ('admin','gvcn','bcs')), cls TEXT NOT NULL DEFAULT '',
        pin_hash TEXT NOT NULL DEFAULT '', active BOOLEAN NOT NULL DEFAULT false,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
      await sql`CREATE TABLE IF NOT EXISTS cbs_state (
        id INT PRIMARY KEY, data JSONB NOT NULL, version INT NOT NULL DEFAULT 1,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_by TEXT NOT NULL DEFAULT '')`;
      await sql`CREATE TABLE IF NOT EXISTS cbs_audit (
        id SERIAL PRIMARY KEY, at TIMESTAMPTZ NOT NULL DEFAULT now(),
        by_user TEXT NOT NULL DEFAULT '', action TEXT NOT NULL, detail TEXT NOT NULL DEFAULT '')`;
      // Nạp sẵn danh sách chuẩn 408 em + ĐTB lớp 10/11 vào Neon lần đầu.
      const rows = await sql`SELECT id FROM cbs_state WHERE id = 1`;
      if (!rows.length) {
        await sql`INSERT INTO cbs_state (id, data, version, updated_by)
          VALUES (1, ${JSON.stringify(seedState())}::jsonb, 1, 'seed-408')`;
      }
    })().catch((e) => { schemaReady = null; throw e; });
  }
  return schemaReady;
}

export function hashPin(pin: string) {
  const salt = crypto.randomBytes(16).toString("hex");
  return salt + ":" + crypto.scryptSync(pin, salt, 64).toString("hex");
}
export function verifyPin(pin: string, stored: string) {
  const [salt, hash] = String(stored || "").split(":");
  if (!salt || !hash) return false;
  const cand = crypto.scryptSync(pin, salt, 64);
  const exp = Buffer.from(hash, "hex");
  return cand.length === exp.length && crypto.timingSafeEqual(cand, exp);
}

function secret() {
  return process.env.SESSION_SECRET || process.env.DATABASE_URL || "canh-bao-som";
}
function sign(payload: string) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}
export async function setSession(s: Session) {
  const payload = Buffer.from(JSON.stringify({ ...s, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 })).toString("base64url");
  const jar = await cookies();
  jar.set("cbs_session", payload + "." + sign(payload), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production",
    path: "/", maxAge: 60 * 60 * 24 * 7,
  });
}
export async function clearSession() {
  const jar = await cookies();
  jar.set("cbs_session", "", { httpOnly: true, path: "/", maxAge: 0 });
}
export async function getSession(): Promise<Session | null> {
  const jar = await cookies();
  const raw = jar.get("cbs_session")?.value || "";
  const [payload, sig] = raw.split(".");
  if (!payload || !sig || sign(payload) !== sig) return null;
  try {
    const s = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (!s.exp || s.exp < Date.now()) return null;
    return { uid: s.uid, username: s.username, name: s.name, role: s.role, cls: s.cls || "" };
  } catch { return null; }
}

export async function audit(by: string, action: string, detail = "") {
  try {
    const sql = db();
    await sql`INSERT INTO cbs_audit (by_user, action, detail) VALUES (${by}, ${action}, ${detail.slice(0, 500)})`;
  } catch { /* nhật ký không chặn việc chính */ }
}

export async function readState(): Promise<{ data: AnyState; version: number }> {
  await ensureSchema();
  const sql = db();
  const rows = await sql`SELECT data, version FROM cbs_state WHERE id = 1`;
  return { data: rows[0].data, version: Number(rows[0].version) };
}
export async function writeState(data: AnyState, by: string): Promise<number> {
  const sql = db();
  const rows = await sql`UPDATE cbs_state SET data = ${JSON.stringify(data)}::jsonb,
    version = version + 1, updated_at = now(), updated_by = ${by} WHERE id = 1 RETURNING version`;
  return Number(rows[0].version);
}

const ATT_TYPES = ["Vắng không phép", "Vắng có phép", "Đi trễ", "Vi phạm"];

/** Lọc dữ liệu theo vai trò NGAY Ở MÁY CHỦ trước khi gửi xuống trình duyệt. */
export function filterForRole(data: AnyState, s: Session): AnyState {
  const students = Array.isArray(data?.students) ? data.students : [];
  const tracks = Array.isArray(data?.tracks) ? data.tracks : [];
  const base = { examChoiceV2: true, gvcnByClass: data?.gvcnByClass || {} };
  if (s.role === "admin") return { ...base, students, tracks };
  if (s.role === "gvcn") {
    return { ...base,
      students: students.filter((x: AnyState) => x.cls === s.cls),
      tracks: tracks.filter((t: AnyState) => t.cls === s.cls) };
  }
  // Ban cán sự: chỉ tên/lớp + điểm danh/vi phạm lớp mình, KHÔNG trường điểm nào.
  return { ...base,
    students: students.filter((x: AnyState) => x.cls === s.cls)
      .map((x: AnyState) => ({ id: x.id, name: x.name, cls: x.cls, subjects: x.subjects || [] })),
    tracks: tracks.filter((t: AnyState) => t.cls === s.cls && ATT_TYPES.includes(t.type)) };
}

/** Gộp phần client gửi lên theo quyền; phần ngoài quyền bị bỏ, không ghi đè lớp khác. */
export function mergeForRole(current: AnyState, incoming: AnyState, s: Session): AnyState {
  const curStudents = Array.isArray(current?.students) ? current.students : [];
  const curTracks = Array.isArray(current?.tracks) ? current.tracks : [];
  const inStudents = Array.isArray(incoming?.students) ? incoming.students : [];
  const inTracks = Array.isArray(incoming?.tracks) ? incoming.tracks : [];
  if (s.role === "admin") {
    return { students: inStudents, tracks: inTracks, examChoiceV2: true,
      gvcnByClass: incoming?.gvcnByClass || current?.gvcnByClass || {} };
  }
  if (s.role === "gvcn") {
    const mine = inStudents.filter((x: AnyState) => x.cls === s.cls);
    const others = curStudents.filter((x: AnyState) => x.cls !== s.cls);
    return { students: [...others, ...mine],
      tracks: [...curTracks.filter((t: AnyState) => t.cls !== s.cls),
               ...inTracks.filter((t: AnyState) => t.cls === s.cls)],
      examChoiceV2: true, gvcnByClass: current?.gvcnByClass || {} };
  }
  // Ban cán sự: chỉ thay phần điểm danh/vi phạm lớp mình, giữ nguyên mọi điểm.
  const keepTracks = curTracks.filter((t: AnyState) => !(t.cls === s.cls && ATT_TYPES.includes(t.type)));
  const newAtt = inTracks.filter((t: AnyState) => t.cls === s.cls && ATT_TYPES.includes(t.type));
  return { students: curStudents, tracks: [...keepTracks, ...newAtt],
    examChoiceV2: true, gvcnByClass: current?.gvcnByClass || {} };
}
