import { NextResponse } from "next/server";
import { audit, clearSession, db, ensureSchema, getSession, hashPin, setSession, verifyPin } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureSchema();
    const sql = db();
    const rows = await sql`SELECT COUNT(*)::int AS n FROM cbs_accounts WHERE role = 'admin'`;
    const user = await getSession();
    return NextResponse.json({ user, hasAdmin: Number(rows[0].n) > 0, configured: Boolean(process.env.DATABASE_URL) });
  } catch (e) {
    return NextResponse.json({ user: null, hasAdmin: false, configured: false,
      error: e instanceof Error ? e.message : "Lỗi máy chủ." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await ensureSchema();
    const sql = db();
    const body = await req.json();
    if (body.action === "setup") {
      const admins = await sql`SELECT id FROM cbs_accounts WHERE role = 'admin' LIMIT 1`;
      if (admins.length) return NextResponse.json({ error: "Đã có tài khoản Admin/Ban giám đốc." }, { status: 409 });
      const name = String(body.name || "").trim();
      const username = String(body.username || "").trim().toLowerCase();
      const pin = String(body.pin || "");
      if (!name || !username || pin.length < 6)
        return NextResponse.json({ error: "Nhập họ tên, tên đăng nhập và PIN ít nhất 6 ký tự." }, { status: 400 });
      const rows = await sql`INSERT INTO cbs_accounts (username, name, role, cls, pin_hash, active)
        VALUES (${username}, ${name}, 'admin', '', ${hashPin(pin)}, true) RETURNING id`;
      await setSession({ uid: Number(rows[0].id), username, name, role: "admin", cls: "" });
      await audit(username, "Tạo Admin/Ban giám đốc", name);
      return NextResponse.json({ ok: true });
    }
    const username = String(body.username || "").trim().toLowerCase();
    const pin = String(body.pin || "");
    const rows = await sql`SELECT id, name, role, cls, pin_hash, active FROM cbs_accounts WHERE username = ${username}`;
    if (!rows.length || !rows[0].pin_hash || !verifyPin(pin, String(rows[0].pin_hash)))
      return NextResponse.json({ error: "Sai tên đăng nhập/PIN hoặc tài khoản chưa đặt PIN." }, { status: 401 });
    if (!rows[0].active)
      return NextResponse.json({ error: "Tài khoản đang bị khóa, liên hệ Ban giám đốc/Admin." }, { status: 403 });
    const u = rows[0];
    await setSession({ uid: Number(u.id), username, name: String(u.name),
      role: u.role as "admin" | "gvcn" | "bcs", cls: String(u.cls || "") });
    await audit(username, "Đăng nhập", String(u.role) + " " + (u.cls || "toàn trường"));
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Lỗi máy chủ." }, { status: 500 });
  }
}

export async function DELETE() {
  await clearSession();
  return NextResponse.json({ ok: true });
}
