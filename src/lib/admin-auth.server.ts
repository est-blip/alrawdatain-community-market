import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type AdminSignInResult =
  | { ok: true; accessToken: string; refreshToken: string }
  | { ok: false; error: string };

const INVALID = "اسم المستخدم أو كلمة المرور غير صحيحة";

// Constant-time comparison so response timing does not reveal matching characters.
function safeEqual(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const left = encoder.encode(a);
  const right = encoder.encode(b);
  let diff = left.length ^ right.length;
  const length = Math.max(left.length, right.length);
  for (let i = 0; i < length; i += 1) diff |= (left[i] ?? 0) ^ (right[i] ?? 0);
  return diff === 0;
}

// The administrator signs in with a username, so map it to a stable, never-mailed account address.
async function adminEmailFor(username: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(username.trim().toLowerCase()));
  const hex = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("").slice(0, 16);
  return `dashboard-admin-${hex}@example.com`;
}

function publicClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Backend is not configured");
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export async function signInAdmin(username: string, password: string): Promise<AdminSignInResult> {
  const expectedUser = process.env["ADMIN_USERNAME"]?.trim();
  const expectedPassword = process.env["ADMIN_PASSWORD"];
  if (!expectedUser || !expectedPassword) {
    return { ok: false, error: "لم يتم إعداد بيانات دخول المدير بعد" };
  }
  const userMatches = safeEqual(username.trim(), expectedUser);
  const passwordMatches = safeEqual(password, expectedPassword);
  if (!userMatches || !passwordMatches) return { ok: false, error: INVALID };

  const email = await adminEmailFor(expectedUser);
  const auth = publicClient().auth;
  let signIn = await auth.signInWithPassword({ email, password: expectedPassword });

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  if (signIn.error || !signIn.data.session) {
    // First sign-in, or the password secret changed: create or resync the administrator account.
    const created = await supabaseAdmin.auth.admin.createUser({
      email,
      password: expectedPassword,
      email_confirm: true,
      user_metadata: { display_name: expectedUser },
    });
    if (!created.data.user) {
      const { data: list, error: listError } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 });
      const existing = list?.users.find((user) => user.email === email);
      if (listError || !existing) {
        console.error("Admin account setup failed", created.error?.message ?? listError?.message);
        return { ok: false, error: "تعذر إعداد حساب المدير. تأكد أن كلمة المرور قوية (8 أحرف على الأقل) وغير منتشرة." };
      }
      const updated = await supabaseAdmin.auth.admin.updateUserById(existing.id, { password: expectedPassword, email_confirm: true });
      if (updated.error) {
        console.error("Admin password sync failed", updated.error.message);
        return { ok: false, error: "تعذر تحديث كلمة مرور المدير. اختر كلمة مرور أقوى." };
      }
    }
    signIn = await auth.signInWithPassword({ email, password: expectedPassword });
  }

  const session = signIn.data.session;
  if (signIn.error || !session) {
    console.error("Admin sign-in failed", signIn.error?.message);
    return { ok: false, error: "تعذر تسجيل الدخول. حاول مرة أخرى." };
  }

  const { error: roleError } = await supabaseAdmin
    .from("user_roles")
    .upsert({ user_id: session.user.id, role: "admin" }, { onConflict: "user_id,role", ignoreDuplicates: true });
  if (roleError) {
    console.error("Admin role grant failed", roleError.message);
    return { ok: false, error: "تعذر منح صلاحية الإدارة. حاول مرة أخرى." };
  }

  return { ok: true, accessToken: session.access_token, refreshToken: session.refresh_token };
}
