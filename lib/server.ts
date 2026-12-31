import { neon } from "@neondatabase/serverless";
import crypto from "crypto";
import { cookies } from "next/headers";
import { seedState } from "./seed";
import { HK1_CK, HK1_CK_VERSION } from "./hk1ck";
import { HK1_DTB, HK1_DTB_VERSION, CHOICE_12A3 } from "./hk1dtb";

export type Role = "admin" | "gvcn" | "bcs";
export type Session = { uid: number; username: string; name: string; role: Role; cls: string; av?: number; mustChange?: boolean };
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
      // Cột quên/đặt lại PIN (thêm an toàn cho Neon đã chạy, không mất dữ liệu).
      await sql`ALTER TABLE cbs_accounts ADD COLUMN IF NOT EXISTS must_change_pin BOOLEAN NOT NULL DEFAULT false`;
      await sql`ALTER TABLE cbs_accounts ADD COLUMN IF NOT EXISTS auth_version INT NOT NULL DEFAULT 1`;
      await sql`ALTER TABLE cbs_accounts ADD COLUMN IF NOT EXISTS recovery_hash TEXT NOT NULL DEFAULT ''`;
      await sql`ALTER TABLE cbs_accounts ADD COLUMN IF NOT EXISTS login_fails INT NOT NULL DEFAULT 0`;
      await sql`ALTER TABLE cbs_accounts ADD COLUMN IF NOT EXISTS login_locked_until TIMESTAMPTZ`;
      await sql`ALTER TABLE cbs_accounts ADD COLUMN IF NOT EXISTS reset_fails INT NOT NULL DEFAULT 0`;
      await sql`ALTER TABLE cbs_accounts ADD COLUMN IF NOT EXISTS reset_locked_until TIMESTAMPTZ`;
      await sql`CREATE TABLE IF NOT EXISTS cbs_audit (
        id SERIAL PRIMARY KEY, at TIMESTAMPTZ NOT NULL DEFAULT now(),
        by_user TEXT NOT NULL DEFAULT '', action TEXT NOT NULL, detail TEXT NOT NULL DEFAULT '')`;
      // Nạp sẵn danh sách chuẩn 408 em + ĐTB lớp 10/11 vào Neon lần đầu.
      const rows = await sql`SELECT id FROM cbs_state WHERE id = 1`;
      if (!rows.length) {
        await sql`INSERT INTO cbs_state (id, data, version, updated_by)
          VALUES (1, ${JSON.stringify(seedState())}::jsonb, 1, 'seed-408')`;
      }
      // Tích hợp điểm thi HK1 (CK) TOÀN KHỐI 12A1–12A11 vào Neon đã chạy (31/12/2026,
      // file bang_diem_hoc_ky_2026_2027__5.xls thầy gửi): 408 em, 2.747 ô điểm từng môn.
      // File mới là nguồn đúng nên cập nhật CK theo file (kể cả 4 ô Ngữ văn 12A3 đã sửa/bổ sung
      // so với file 30/12), giữ nguyên TX/GK đã nhập và tính lại ĐTB môn HK1 từ TX/GK/CK.
      // Còn thiếu Địa lí 12A1/12A2/12A4 và Vật lí 1 em 12A6 (file chưa có) thì để trống.
      // Chạy đúng một lần theo hk1CkVersion; gói trước chưa tải cũng áp dụng thẳng bản này.
      const cur = await sql`SELECT data, version FROM cbs_state WHERE id = 1`;
      const data = cur[0]?.data as AnyState;
      if (data && data.hk1CkVersion !== HK1_CK_VERSION && Array.isArray(data.students)) {
        let filled = 0, updated = 0;
        for (const st of data.students) {
          const ckMap = HK1_CK[Number(st.id)];
          if (!ckMap) continue;
          st.detail = st.detail || {}; st.hk1 = st.hk1 || {};
          for (const [m, v] of Object.entries(ckMap)) {
            if (!st.detail[m]) st.detail[m] = { tx: [null, null, null, null, null], gk: null, ck: null };
            if (st.detail[m].ck == null) filled++;
            else if (st.detail[m].ck !== v) updated++;
            st.detail[m].ck = v;
            const d = st.detail[m];
            const tx = (d.tx || []).filter((x: AnyState) => x != null);
            let sum = tx.reduce((a: number, b: number) => a + b, 0), w = tx.length;
            if (d.gk != null) { sum += 2 * d.gk; w += 2; }
            if (d.ck != null) { sum += 3 * d.ck; w += 3; }
            if (w) st.hk1[m] = +(sum / w).toFixed(2);
          }
          const vals = Object.values(ckMap) as number[];
          st.dtbHK1Prelim = +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2);
          st.hk1CkCoverage = vals.length;
        }
        data.hk1CkVersion = HK1_CK_VERSION;
        await sql`UPDATE cbs_state SET data = ${JSON.stringify(data)}::jsonb,
          version = version + 1, updated_at = now(), updated_by = 'hk1-ck-toan-khoi'
          WHERE id = 1 AND version = ${Number(cur[0].version)}`;
        await sql`INSERT INTO cbs_audit (by_user, action, detail)
          VALUES ('hệ thống', 'Tích hợp điểm thi HK1 toàn khối 12',
            ${"Điền " + filled + " ô CK còn trống, cập nhật " + updated + " ô CK theo file 31/12; thiếu Địa lí 12A1/12A2/12A4, Vật lí 1 em 12A6"})`;
      }
      // Tích hợp ĐTB HK1 chính thức 8 lớp đã có điểm + môn tự chọn 12A3 từ Google Sheet
      // (31/12/2026) vào Neon đã chạy: chỉ điền ĐTB HK1 còn trống, chỉ đặt môn tự chọn
      // khi em chưa có lựa chọn đủ 2 môn (không ghi đè lựa chọn GVCN đã chốt trên app);
      // 12A1/12A2/12A4 chưa có điểm nên để trống. Chạy đúng một lần theo hk1DtbVersion.
      const cur2 = await sql`SELECT data, version FROM cbs_state WHERE id = 1`;
      const data2 = cur2[0]?.data as AnyState;
      if (data2 && data2.hk1DtbVersion !== HK1_DTB_VERSION && Array.isArray(data2.students)) {
        let filledDtb = 0, filledChoice = 0;
        for (const st of data2.students) {
          const v = HK1_DTB[Number(st.id)];
          if (v != null && st.dtbHK1 == null) { st.dtbHK1 = v; filledDtb++; }
          const ch = CHOICE_12A3[Number(st.id)];
          if (ch && st.cls === "12A3" && !(st.tc1Name && st.tc2Name)) {
            st.tc1Name = ch[0]; st.tc2Name = ch[1]; filledChoice++;
          }
        }
        data2.hk1DtbVersion = HK1_DTB_VERSION;
        await sql`UPDATE cbs_state SET data = ${JSON.stringify(data2)}::jsonb,
          version = version + 1, updated_at = now(), updated_by = 'hk1-dtb-8lop-12a3-40em'
          WHERE id = 1 AND version = ${Number(cur2[0].version)}`;
        await sql`INSERT INTO cbs_audit (by_user, action, detail)
          VALUES ('hệ thống', 'Tích hợp ĐTB HK1 8 lớp + môn thi 12A3',
            ${"Điền " + filledDtb + " ĐTB HK1 còn trống (12A3/12A5–12A11), đặt môn tự chọn cho " + filledChoice + " em 12A3 (40/41 đã tick đủ trên Google Sheet, còn Nguyễn Thành Tuấn chưa tick); 12A1/12A2/12A4 chưa có ĐTB HK1"})`;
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

// Mã khôi phục dùng 1 lần: chỉ lưu bản băm scrypt trong Neon, hiện đúng 1 lần cho chủ tài khoản.
export function normalizeRecovery(code: string) {
  return String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}
export function makeRecoveryCode() {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // bỏ ký tự dễ nhầm 0/O, 1/I/L
  const bytes = crypto.randomBytes(16);
  const raw = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return raw.replace(/(.{4})(?=.)/g, "$1-");
}
export function secretEquals(a: string, b: string) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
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
    // Đối chiếu Neon: PIN vừa đặt lại / tài khoản bị khóa / đổi lớp thì phiên cũ hết hiệu lực ngay.
    await ensureSchema();
    const sql = db();
    const rows = await sql`SELECT username, name, role, cls, active, auth_version, must_change_pin
      FROM cbs_accounts WHERE id = ${Number(s.uid)}`;
    if (!rows.length || !rows[0].active) return null;
    const av = Number(rows[0].auth_version || 1);
    if (Number(s.av || 1) !== av) return null;
    return { uid: Number(s.uid), username: String(rows[0].username), name: String(rows[0].name),
      role: rows[0].role as Role, cls: String(rows[0].cls || ""), av,
      mustChange: Boolean(rows[0].must_change_pin) };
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
  const base = { examChoiceV2: true, hk1CkVersion: data?.hk1CkVersion || "", hk1DtbVersion: data?.hk1DtbVersion || "", gvcnByClass: data?.gvcnByClass || {},
    surveyPinClasses: Object.keys(data?.surveyPins || {}) }; // chi ten lop da dat PIN, khong gui ban bam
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
      hk1CkVersion: current?.hk1CkVersion || "", hk1DtbVersion: current?.hk1DtbVersion || "",
      gvcnByClass: incoming?.gvcnByClass || current?.gvcnByClass || {}, surveyPins: current?.surveyPins || {} };
  }
  if (s.role === "gvcn") {
    const mine = inStudents.filter((x: AnyState) => x.cls === s.cls);
    const others = curStudents.filter((x: AnyState) => x.cls !== s.cls);
    return { students: [...others, ...mine],
      tracks: [...curTracks.filter((t: AnyState) => t.cls !== s.cls),
               ...inTracks.filter((t: AnyState) => t.cls === s.cls)],
      examChoiceV2: true, hk1CkVersion: current?.hk1CkVersion || "", hk1DtbVersion: current?.hk1DtbVersion || "",
      gvcnByClass: current?.gvcnByClass || {}, surveyPins: current?.surveyPins || {} };
  }
  // Ban cán sự: chỉ thay phần điểm danh/vi phạm lớp mình, giữ nguyên mọi điểm.
  const keepTracks = curTracks.filter((t: AnyState) => !(t.cls === s.cls && ATT_TYPES.includes(t.type)));
  const newAtt = inTracks.filter((t: AnyState) => t.cls === s.cls && ATT_TYPES.includes(t.type));
  return { students: curStudents, tracks: [...keepTracks, ...newAtt],
    examChoiceV2: true, hk1CkVersion: current?.hk1CkVersion || "", hk1DtbVersion: current?.hk1DtbVersion || "",
    gvcnByClass: current?.gvcnByClass || {}, surveyPins: current?.surveyPins || {} };
}
