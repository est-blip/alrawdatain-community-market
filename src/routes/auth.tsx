import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { Activity, Eye, EyeOff, LoaderCircle, LockKeyhole, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { adminSignIn } from "@/lib/admin-auth.functions";
import { OFFICIAL_LOGO } from "@/data/official-branding";

export const Route = createFileRoute("/auth")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session) throw redirect({ to: "/dashboard" });
  },
  head: () => ({
    meta: [
      { title: "دخول المدير — الروضتين" },
      { name: "description", content: "تسجيل دخول مدير متجر الروضتين إلى لوحة التحكم اللحظية." },
      { property: "og:title", content: "دخول المدير — الروضتين" },
      { property: "og:description", content: "تسجيل دخول مدير متجر الروضتين إلى لوحة التحكم اللحظية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminSignInPage,
});

function AdminSignInPage() {
  const navigate = useNavigate();
  const signIn = useServerFn(adminSignIn);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const mutation = useMutation({
    mutationFn: async () => {
      const result = await signIn({ data: { username, password } });
      if (!result.ok) throw new Error(result.error);
      const { error } = await supabase.auth.setSession({ access_token: result.accessToken, refresh_token: result.refreshToken });
      if (error) throw new Error("تعذر بدء الجلسة. حاول مرة أخرى.");
    },
    onSuccess: () => navigate({ to: "/dashboard", replace: true }),
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    mutation.mutate();
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-dashboard-ink px-4 py-10">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-40 mx-auto size-[520px] rounded-full bg-teal/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -start-24 size-[420px] rounded-full bg-primary/60 blur-3xl" />
      <div className="relative w-full max-w-[420px]">
        <div className="mb-6 flex flex-col items-center gap-3 text-center text-primary-foreground">
          <span className="grid size-14 place-items-center rounded-2xl bg-card shadow-lg"><img src={OFFICIAL_LOGO} alt="الروضتين" className="h-7 w-auto" /></span>
          <h1 className="text-2xl font-bold">لوحة التحكم اللحظية</h1>
          <p className="flex items-center gap-2 text-sm text-primary-foreground/70"><Activity size={14} className="text-live" />متابعة الطلبات والمبيعات مباشرة</p>
        </div>
        <form onSubmit={submit} className="rounded-3xl border border-primary-foreground/10 bg-card p-6 shadow-2xl sm:p-8">
          <h2 className="text-lg font-semibold text-card-foreground">دخول المدير</h2>
          <p className="mt-1 text-sm text-muted-foreground">أدخل اسم المستخدم وكلمة المرور الخاصة بالمدير.</p>
          <div className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-username">اسم المستخدم</Label>
              <div className="relative">
                <UserRound size={16} aria-hidden className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input id="admin-username" autoComplete="username" required value={username} onChange={(e) => setUsername(e.target.value)} className="h-12 rounded-xl ps-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-password">كلمة المرور</Label>
              <div className="relative">
                <LockKeyhole size={16} aria-hidden className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input id="admin-password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 rounded-xl px-10" />
                <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"} className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>
          {mutation.isError && <p role="alert" className="mt-4 rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">{mutation.error.message}</p>}
          <Button type="submit" disabled={mutation.isPending} className="mt-6 h-12 w-full rounded-xl text-base">
            {mutation.isPending && <LoaderCircle className="animate-spin" />}تسجيل الدخول
          </Button>
        </form>
        <p className="mt-6 text-center text-sm"><Link to="/" className="text-primary-foreground/70 hover:text-primary-foreground">العودة إلى المتجر</Link></p>
      </div>
    </main>
  );
}
