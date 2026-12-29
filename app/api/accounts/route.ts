import { NextResponse } from "next/server";
import { audit, db, ensureSchema, getSession, hashPin, setSession } from "@/lib/server";
import { CLASS_GVCN } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const s = await getSession();
  if (!s || s.role !== "admin")
    return NextResponse.json({ error: "Chỉ Ban giám đốc/Admin được phân quyền." }, { status: 403 });
  try {
    await ensureSchema();
    const sql = db();
    const body = await req.json();
    const act = String(body.action || "");
    if (act === "seed") {
      let n = 0;
      for (const cls of Object.keys(CLASS_GVCN)) {
        const low = cls.toLowerCase();
        const a = await sql`INSERT INTO cbs_accounts (username, name, role, cls, pin_hash, active)
          VALUES (${"gvcn" + low}, ${CLASS_GVCN[cls]}, 'gvcn', ${cls}, '', false)
          ON CONFLICT (username) DO NOTHING RETURNING id`;
        const b = await sql`INSERT INTO cbs_accounts (username, name, role, cls, pin_hash, active)
          VALUES (${"bcs" + low}, ${"Ban cán sự " + cls}, 'bcs', ${cls}, '', false)
          ON CONFLICT (username) DO NOTHING RETURNING id`;
        n += a.length + b.length;
      }
      await audit(s.username, "Tạo khung tài khoản", n + " tài khoản GVCN/ban cán sự");
      return NextResponse.json({ ok: true, created: n });
    }
    if (act === "create") {
      const name = String(body.name || "").trim();
      const username = String(body.username || "").trim().toLowerCase();
      const role = ["admin", "gvcn", "bcs"].includes(body.role) ? body.role : "";
      const cls = role === "admin" ? "" : String(body.cls || "");
      const pin = String(body.pin || "");
      if (!name || !username || !role || pin.length < 6 || (role !== "admin" && !CLASS_GVCN[cls]))
        return NextResponse.json({ error: "Nhập đủ họ tên, tên đăng nhập, vai trò, lớp và PIN ít nhất 6 ký tự." }, { status: 400 });
      const rows = await sql`INSERT INTO cbs_accounts (username, name, role, cls, pin_hash, active, must_change_pin)
        VALUES (${username}, ${name}, ${role}, ${cls}, ${hashPin(pin)}, true, true)
        ON CONFLICT (username) DO NOTHING RETURNING id`;
      if (!rows.length) return NextResponse.json({ error: "Tên đăng nhập đã tồn tại." }, { status: 409 });
      await audit(s.username, "Cấp tài khoản", username + " · " + role + " · " + (cls || "toàn trường"));
      return NextResponse.json({ ok: true });
    }
    const id = Number(body.id || 0);
    if (!id) return NextResponse.json({ error: "Thiếu tài khoản." }, { status: 400 });
    if (act === "setPin") {
      // Admin đặt PIN TẠM khi GVCN/ban cán sự quên PIN: người nhận đăng nhập là bị
      // bắt đổi ngay; mã khôi phục cũ và mọi phiên đăng nhập cũ hết hiệu lực.
      const pin = String(body.pin || "");
      if (pin.length < 6) return NextResponse.json({ error: "PIN tạm ít nhất 6 ký tự." }, { status: 400 });
      const target = await sql`SELECT username, name, role, cls FROM cbs_accounts WHERE id = ${id}`;
      if (!target.length) return NextResponse.json({ error: "Không thấy tài khoản." }, { status: 404 });
      const upd = await sql`UPDATE cbs_accounts SET pin_hash = ${hashPin(pin)}, active = true,
        must_change_pin = ${id !== s.uid}, recovery_hash = '', login_fails = 0,
        login_locked_until = NULL, reset_fails = 0, reset_locked_until = NULL,
        auth_version = auth_version + 1 WHERE id = ${id} RETURNING auth_version`;
      if (id === s.uid)
        await setSession({ ...s, av: Number(upd[0].auth_version), mustChange: false });
      await audit(s.username, "Đặt PIN tạm (quên PIN)", String(target[0].username));
      return NextResponse.json({ ok: true, username: String(target[0].username) });
    }
    if (act === "toggle") {
      if (id === s.uid) return NextResponse.json({ error: "Không tự khóa tài khoản đang đăng nhập." }, { status: 400 });
      await sql`UPDATE cbs_accounts SET active = NOT active, auth_version = auth_version + 1 WHERE id = ${id}`;
      await audit(s.username, "Khóa/mở tài khoản", "id " + id);
      return NextResponse.json({ ok: true });
    }
    if (act === "changeClass") {
      const cls = String(body.cls || "");
      if (!CLASS_GVCN[cls]) return NextResponse.json({ error: "Lớp không hợp lệ." }, { status: 400 });
      await sql`UPDATE cbs_accounts SET cls = ${cls}, auth_version = auth_version + 1 WHERE id = ${id} AND role <> 'admin'`;
      await audit(s.username, "Đổi lớp phụ trách", "id " + id + " → " + cls);
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ error: "Thao tác không hợp lệ." }, { status: 400 });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Lỗi máy chủ." }, { status: 500 });
  }
}
