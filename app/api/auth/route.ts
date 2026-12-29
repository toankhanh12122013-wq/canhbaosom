import { NextResponse } from "next/server";
import { audit, clearSession, db, ensureSchema, getSession, hashPin, makeRecoveryCode,
  normalizeRecovery, secretEquals, setSession, verifyPin } from "@/lib/server";

export const dynamic = "force-dynamic";

const GENERIC_RESET = "Tên đăng nhập hoặc mã khôi phục chưa đúng, hoặc tài khoản đang bị khóa. GVCN/ban cán sự không có mã khôi phục thì liên hệ Ban giám đốc/Admin để đặt PIN tạm.";

export async function GET() {
  try {
    await ensureSchema();
    const sql = db();
    const rows = await sql`SELECT COUNT(*)::int AS n FROM cbs_accounts WHERE role = 'admin'`;
    const user = await getSession();
    return NextResponse.json({ user, hasAdmin: Number(rows[0].n) > 0, configured: Boolean(process.env.DATABASE_URL) });
  } catch (e) {
    return NextResponse.json({ user: null, hasAdmin: null, configured: false,
      error: e instanceof Error ? e.message : "Lỗi máy chủ." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await ensureSchema();
    const sql = db();
    const body = await req.json();
    const action = String(body.action || "login");

    if (action === "setup") {
      const admins = await sql`SELECT id FROM cbs_accounts WHERE role = 'admin' LIMIT 1`;
      if (admins.length) return NextResponse.json({ error: "Đã có tài khoản Admin/Ban giám đốc." }, { status: 409 });
      const name = String(body.name || "").trim();
      const username = String(body.username || "").trim().toLowerCase();
      const pin = String(body.pin || "");
      if (!name || !username || pin.length < 6)
        return NextResponse.json({ error: "Nhập họ tên, tên đăng nhập và PIN ít nhất 6 ký tự." }, { status: 400 });
      const rows = await sql`INSERT INTO cbs_accounts (username, name, role, cls, pin_hash, active)
        VALUES (${username}, ${name}, 'admin', '', ${hashPin(pin)}, true) RETURNING id, auth_version`;
      await setSession({ uid: Number(rows[0].id), username, name, role: "admin", cls: "",
        av: Number(rows[0].auth_version || 1), mustChange: false });
      await audit(username, "Tạo Admin/Ban giám đốc", name);
      return NextResponse.json({ ok: true });
    }

    // Quên PIN: chỉ đặt lại khi có mã khôi phục dùng 1 lần của chính tài khoản,
    // hoặc (riêng Admin) khóa khẩn cấp CBS_ADMIN_RECOVERY_SECRET do chủ Vercel tự đặt.
    // Không bao giờ đặt lại chỉ bằng tên đăng nhập.
    if (action === "forgotReset") {
      const username = String(body.username || "").trim().toLowerCase();
      const code = normalizeRecovery(String(body.recoveryCode || ""));
      const newPin = String(body.newPin || "");
      if (!username || code.length < 12 || newPin.length < 6)
        return NextResponse.json({ error: "Nhập tên đăng nhập, mã khôi phục và PIN mới ít nhất 6 ký tự." }, { status: 400 });
      const rows = await sql`SELECT id, role, active, recovery_hash, reset_fails, reset_locked_until
        FROM cbs_accounts WHERE username = ${username}`;
      const u = rows[0];
      if (u?.reset_locked_until && new Date(u.reset_locked_until as string).getTime() > Date.now())
        return NextResponse.json({ error: "Đã thử mã khôi phục sai nhiều lần. Chờ 15 phút rồi thử lại, hoặc liên hệ Ban giám đốc/Admin." }, { status: 429 });
      const envSecret = String(process.env.CBS_ADMIN_RECOVERY_SECRET || "");
      const viaEnv = Boolean(u && u.role === "admin" && envSecret.length >= 16 &&
        secretEquals(code, normalizeRecovery(envSecret)));
      const viaCode = Boolean(u && u.recovery_hash && verifyPin(code, String(u.recovery_hash)));
      if (!u || !u.active || (!viaCode && !viaEnv)) {
        if (u) {
          const fails = Number(u.reset_fails || 0) + 1;
          if (fails >= 5)
            await sql`UPDATE cbs_accounts SET reset_fails = 0,
              reset_locked_until = now() + interval '15 minutes' WHERE id = ${Number(u.id)}`;
          else
            await sql`UPDATE cbs_accounts SET reset_fails = ${fails} WHERE id = ${Number(u.id)}`;
        }
        await audit(username || "(trống)", "Quên PIN: mã khôi phục sai", "");
        return NextResponse.json({ error: GENERIC_RESET }, { status: 401 });
      }
      await sql`UPDATE cbs_accounts SET pin_hash = ${hashPin(newPin)}, must_change_pin = false,
        recovery_hash = '', reset_fails = 0, reset_locked_until = NULL,
        login_fails = 0, login_locked_until = NULL, auth_version = auth_version + 1
        WHERE id = ${Number(u.id)}`;
      await clearSession();
      await audit(username, "Đặt lại PIN bằng mã khôi phục", viaEnv ? "khóa khẩn cấp Vercel" : "mã khôi phục 1 lần");
      return NextResponse.json({ ok: true, viaEnv });
    }

    // Các thao tác dưới đây phải đang đăng nhập.
    if (action === "changePin" || action === "changeAccount" || action === "createRecovery") {
      const s = await getSession();
      if (!s) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
      const currentPin = String(body.currentPin || "");
      const rows = await sql`SELECT pin_hash, must_change_pin FROM cbs_accounts WHERE id = ${s.uid}`;
      if (!rows.length || !verifyPin(currentPin, String(rows[0].pin_hash || "")))
        return NextResponse.json({ error: "PIN hiện tại chưa đúng." }, { status: 401 });
      if (action === "createRecovery") {
        if (rows[0].must_change_pin)
          return NextResponse.json({ error: "Đổi PIN tạm thành PIN của mình trước, rồi mới tạo mã khôi phục." }, { status: 400 });
        const code = makeRecoveryCode();
        await sql`UPDATE cbs_accounts SET recovery_hash = ${hashPin(normalizeRecovery(code))},
          reset_fails = 0, reset_locked_until = NULL WHERE id = ${s.uid}`;
        await audit(s.username, "Tạo mã khôi phục mới", "mã cũ hết hiệu lực");
        return NextResponse.json({ ok: true, recoveryCode: code });
      }
      const newPin = String(body.newPin || "");
      const newUsername = String(body.newUsername || s.username).trim().toLowerCase();
      if (!/^[a-z0-9._-]{3,32}$/.test(newUsername))
        return NextResponse.json({ error: "Tên đăng nhập mới 3–32 ký tự, chỉ chữ thường không dấu, số, dấu chấm, gạch dưới hoặc gạch ngang." }, { status: 400 });
      const usernameChanged = newUsername !== s.username;
      if (!usernameChanged && !newPin)
        return NextResponse.json({ error: "Nhập tên đăng nhập mới hoặc PIN/mật khẩu mới." }, { status: 400 });
      if (rows[0].must_change_pin && !newPin)
        return NextResponse.json({ error: "Đang dùng PIN tạm: phải đặt PIN/mật khẩu mới của mình." }, { status: 400 });
      if (newPin && newPin.length < 6)
        return NextResponse.json({ error: "PIN/mật khẩu mới ít nhất 6 ký tự (nên dài hơn, có chữ và số)." }, { status: 400 });
      if (newPin && newPin === currentPin)
        return NextResponse.json({ error: "PIN/mật khẩu mới phải khác PIN hiện tại/PIN tạm." }, { status: 400 });
      if (usernameChanged) {
        const dup = await sql`SELECT id FROM cbs_accounts WHERE username = ${newUsername} AND id <> ${s.uid}`;
        if (dup.length) return NextResponse.json({ error: "Tên đăng nhập này đã có người dùng, chọn tên khác." }, { status: 409 });
      }
      const upd = newPin
        ? await sql`UPDATE cbs_accounts SET username = ${newUsername}, pin_hash = ${hashPin(newPin)},
            must_change_pin = false, recovery_hash = '', login_fails = 0, login_locked_until = NULL,
            auth_version = auth_version + 1 WHERE id = ${s.uid} RETURNING auth_version`
        : await sql`UPDATE cbs_accounts SET username = ${newUsername},
            login_fails = 0, login_locked_until = NULL,
            auth_version = auth_version + 1 WHERE id = ${s.uid} RETURNING auth_version`;
      await setSession({ ...s, username: newUsername, av: Number(upd[0].auth_version), mustChange: false });
      await audit(newUsername, usernameChanged && newPin ? "Đổi tên đăng nhập và PIN của mình" : usernameChanged ? "Đổi tên đăng nhập của mình" : "Đổi PIN của mình",
        (usernameChanged ? s.username + " → " + newUsername : "") + (rows[0].must_change_pin ? " sau PIN tạm" : ""));
      return NextResponse.json({ ok: true, username: newUsername, usernameChanged, pinChanged: Boolean(newPin) });
    }

    // Đăng nhập thường, khóa tạm 10 phút sau 8 lần sai liên tiếp.
    const username = String(body.username || "").trim().toLowerCase();
    const pin = String(body.pin || "");
    const rows = await sql`SELECT id, name, role, cls, pin_hash, active, auth_version,
      must_change_pin, login_fails, login_locked_until FROM cbs_accounts WHERE username = ${username}`;
    const u = rows[0];
    if (u?.login_locked_until && new Date(u.login_locked_until as string).getTime() > Date.now())
      return NextResponse.json({ error: "Đăng nhập sai nhiều lần, tài khoản tạm khóa 10 phút. Quên PIN thì bấm “Quên PIN?” hoặc liên hệ Ban giám đốc/Admin." }, { status: 429 });
    if (!u || !u.pin_hash || !verifyPin(pin, String(u.pin_hash))) {
      if (u && u.pin_hash) {
        const fails = Number(u.login_fails || 0) + 1;
        if (fails >= 8)
          await sql`UPDATE cbs_accounts SET login_fails = 0,
            login_locked_until = now() + interval '10 minutes' WHERE id = ${Number(u.id)}`;
        else
          await sql`UPDATE cbs_accounts SET login_fails = ${fails} WHERE id = ${Number(u.id)}`;
      }
      return NextResponse.json({ error: "Sai tên đăng nhập/PIN hoặc tài khoản chưa đặt PIN." }, { status: 401 });
    }
    if (!u.active)
      return NextResponse.json({ error: "Tài khoản đang bị khóa, liên hệ Ban giám đốc/Admin." }, { status: 403 });
    await sql`UPDATE cbs_accounts SET login_fails = 0, login_locked_until = NULL WHERE id = ${Number(u.id)}`;
    await setSession({ uid: Number(u.id), username, name: String(u.name),
      role: u.role as "admin" | "gvcn" | "bcs", cls: String(u.cls || ""),
      av: Number(u.auth_version || 1), mustChange: Boolean(u.must_change_pin) });
    await audit(username, "Đăng nhập", String(u.role) + " " + (u.cls || "toàn trường"));
    return NextResponse.json({ ok: true, mustChange: Boolean(u.must_change_pin) });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Lỗi máy chủ." }, { status: 500 });
  }
}

export async function DELETE() {
  await clearSession();
  return NextResponse.json({ ok: true });
}
