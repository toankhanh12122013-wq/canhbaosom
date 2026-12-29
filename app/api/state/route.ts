import { NextResponse } from "next/server";
import { audit, db, filterForRole, getSession, mergeForRole, readState, writeState } from "@/lib/server";
import { seedState } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
  if (s.mustChange) return NextResponse.json(
    { error: "PIN tạm: đổi thành PIN của mình trước khi xem dữ liệu.", mustChange: true, user: s }, { status: 403 });
  try {
    const { data, version } = await readState();
    const out: Record<string, unknown> = { user: s, version, data: filterForRole(data, s) };
    if (s.role === "admin") {
      const sql = db();
      const accs = await sql`SELECT id, username, name, role, cls, active, (pin_hash <> '') AS has_pin,
        must_change_pin, (recovery_hash <> '') AS has_recovery
        FROM cbs_accounts ORDER BY role, cls, username`;
      out.accounts = accs.map((a) => ({ id: Number(a.id), username: a.username, name: a.name,
        role: a.role, cls: a.cls, active: a.active, hasPin: a.has_pin,
        mustChange: a.must_change_pin, hasRecovery: a.has_recovery }));
      const logs = await sql`SELECT at, by_user, action, detail FROM cbs_audit ORDER BY id DESC LIMIT 100`;
      out.audit = logs.map((l) => ({ at: new Date(l.at as string).toLocaleString("vi-VN"),
        by: l.by_user, action: l.action, detail: l.detail }));
    }
    return NextResponse.json(out);
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Lỗi máy chủ." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
  if (s.mustChange) return NextResponse.json(
    { error: "PIN tạm: đổi thành PIN của mình trước khi ghi dữ liệu.", mustChange: true, user: s }, { status: 403 });
  try {
    const body = await req.json();
    if (body.action === "reset") {
      if (s.role !== "admin") return NextResponse.json({ error: "Chỉ Ban giám đốc/Admin được khôi phục dữ liệu toàn trường." }, { status: 403 });
      const version = await writeState(seedState(), s.username);
      await audit(s.username, "Khôi phục danh sách chuẩn 408 em", "");
      return NextResponse.json({ ok: true, version });
    }
    const { data: current, version } = await readState();
    // Admin ghi toàn trường: chặn ghi đè khi dữ liệu đã đổi từ máy khác.
    if (s.role === "admin" && body.version != null && Number(body.version) !== version) {
      return NextResponse.json({ error: "Dữ liệu trên máy chủ đã thay đổi (có người vừa lưu). Tải lại trang rồi nhập tiếp để không ghi đè mất phần mới.", version }, { status: 409 });
    }
    const merged = mergeForRole(current, body.data || {}, s);
    const newVersion = await writeState(merged, s.username);
    await audit(s.username, "Lưu dữ liệu", s.role + " " + (s.cls || "toàn trường"));
    return NextResponse.json({ ok: true, version: newVersion });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Lỗi máy chủ." }, { status: 500 });
  }
}
