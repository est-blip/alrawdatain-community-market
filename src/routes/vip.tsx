import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckoutSteps } from "@/components/site/CheckoutSteps";

export const Route = createFileRoute("/vip")({
  head: () => ({ meta: [
    { title: "عضوية VIP — الروضتين" },
    { name: "description", content: "تفاصيل عضوية VIP: رقم العضوية كاملًا وتاريخ بدء العضوية ورقم الدخول المخصص." },
    { property: "og:title", content: "عضوية VIP — الروضتين" },
    { property: "og:description", content: "واجهة تفاصيل عضوية VIP لدى الروضتين." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: MembershipPage,
});

function MembershipPage() {
  const navigate = useNavigate();
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await navigate({ to: "/payment" });
  }
  const inputClass = "h-11 min-w-0 w-full rounded-lg border-membership-border bg-membership-input px-4 text-lg text-membership-text shadow-none placeholder:text-membership-text/40 focus-visible:border-membership-primary focus-visible:bg-membership-surface focus-visible:ring-[3px] focus-visible:ring-membership-primary/15";
  const numberClass = `${inputClass} text-left font-mono tracking-normal`;
  const rowClass = "grid min-w-0 gap-2";
  const labelClass = "text-right text-sm font-bold leading-6 text-membership-primary";
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-membership-background px-4 py-8 text-membership-text" dir="rtl">
      <div className="w-full max-w-[480px] space-y-4">
        <Button asChild variant="ghost" className="h-auto gap-2 px-0 py-1 text-xs text-membership-text/70 hover:bg-transparent hover:text-membership-primary">
          <Link to="/checkout"><ArrowRight aria-hidden="true" />العودة إلى بيانات التوصيل</Link>
        </Button>
        <section aria-labelledby="membership-title" className="rounded-2xl border border-membership-border bg-membership-surface px-6 pt-6 shadow-membership">
          <header className="flex flex-wrap items-center justify-between gap-2 border-b border-membership-border/50 pb-4 text-membership-primary">
            <h1 id="membership-title" className="text-xl font-bold leading-8">تفاصيل العضوية</h1>
            <p className="text-xs font-semibold text-membership-text/70">عضوية VIP</p>
          </header>
          <CheckoutSteps active={2} />
        </section>
        <form onSubmit={handleSubmit} className="space-y-4">
          <section aria-label="حقول العضوية" className="space-y-5 rounded-2xl border border-membership-border bg-membership-surface p-6 shadow-membership">
            <div className={rowClass}>
              <Label htmlFor="vip-contact" className={labelClass}>رقم بطاقة العضوية *</Label>
              <Input id="vip-contact" name="contact" placeholder="رقم العضوية (16 رقمًا)" type="text" dir="ltr" inputMode="numeric" required minLength={16} maxLength={16} pattern="[0-9]{16}" title="يرجى إدخال رقم العضوية المكوّن من 16 رقمًا" className={numberClass} />
            </div>
            <div className={rowClass}>
              <Label htmlFor="vip-date" className={labelClass}>تاريخ بدء العضوية *</Label>
              <div className="min-w-0"><Input id="vip-date" name="date" placeholder="MM/YY" aria-describedby="date-format" dir="ltr" inputMode="numeric" required maxLength={5} pattern="(0[1-9]|1[0-2])/[0-9]{2}" className={`${numberClass} max-w-36 text-center`} /><p id="date-format" className="mt-2 text-xs text-membership-text/60">الشهر / السنة — 12/26</p></div>
            </div>
            <div className={rowClass}>
              <Label htmlFor="vip-number" className={labelClass}>الرقم المخصص *</Label>
              <Input id="vip-number" name="number" placeholder="رقم الدخول" type="password" dir="ltr" inputMode="numeric" autoComplete="new-password" required maxLength={40} pattern="[0-9]+" className={numberClass} />
            </div>
          </section>
          <section aria-label="إجراءات العضوية" className="rounded-2xl border border-membership-border bg-membership-surface p-5 shadow-membership">
            <div className="flex gap-3">
              <Button type="submit" className="h-12 min-w-0 flex-1 rounded-lg bg-membership-primary px-2 text-sm font-bold text-membership-foreground shadow-none hover:bg-membership-primary/90">إرسال / متابعة</Button>
              <Button asChild variant="outline" className="h-12 min-w-0 flex-1 rounded-lg border-membership-border bg-membership-surface text-sm font-bold text-membership-text/70 shadow-none hover:bg-membership-button"><Link to="/checkout">إلغاء</Link></Button>
            </div>
            </section>
        <p className="px-2 text-center text-xs leading-6 text-membership-text/70">لا يتم حفظ بيانات العضوية أو تفعيل رقم الدخول في هذه المرحلة.</p>
        </form>
        <footer className="px-2 pt-4 text-center text-xs font-medium leading-7 text-membership-text/60">© 2026 شركة الروضتين لتعبئة المياه. جميع الحقوق محفوظة.</footer>
      </div>
    </main>
  );
}
