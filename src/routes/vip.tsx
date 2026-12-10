import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { type FormEvent } from "react";
import { ArrowRight, CalendarDays, Crown, KeyRound, IdCard } from "lucide-react";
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
  const inputClass = "h-[52px] min-w-0 w-full rounded-xl border-membership-border bg-membership-input px-4 text-base text-membership-text shadow-none placeholder:text-membership-text/50 focus-visible:border-membership-primary focus-visible:ring-membership-primary/20";
  const numberClass = `${inputClass} text-left font-mono tracking-normal`;
  const rowClass = "grid min-w-0 gap-2";
  const labelClass = "gap-2 text-right text-sm font-medium leading-6 text-membership-text";
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-membership-background px-4 py-6 text-membership-text" dir="rtl">
      <div className="w-full max-w-[480px] space-y-5">
        <Button asChild variant="ghost" className="gap-2 px-0 text-membership-text hover:bg-transparent hover:text-membership-primary">
          <Link to="/checkout"><ArrowRight aria-hidden="true" />العودة إلى بيانات التوصيل</Link>
        </Button>
        <form onSubmit={handleSubmit} className="space-y-5">
        <div className="overflow-hidden rounded-[20px] border border-membership-border bg-membership-surface shadow-membership">
        <section aria-labelledby="membership-title" className="border-b border-membership-border px-5 pt-6 sm:px-8">
          <header className="flex items-center justify-between gap-4 text-membership-primary">
            <div className="flex items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-membership-primary text-membership-foreground"><Crown size={18} strokeWidth={1.8} aria-hidden="true" /></span>
            <h1 id="membership-title" className="text-xl font-bold">تفاصيل العضوية</h1></div>
            <p className="text-sm">عضوية VIP</p>
          </header>
          <CheckoutSteps active={2} />
        </section>
          <section aria-label="حقول العضوية" className="space-y-5 px-5 py-6 sm:px-8">
            <p className="text-xs text-membership-text/70">الحقول المطلوبة <span className="text-membership-primary">*</span></p>
            <div className={rowClass}>
              <Label htmlFor="vip-contact" className={labelClass}><IdCard size={15} className="shrink-0" aria-hidden="true" /><span>رقم بطاقة العضوية *</span></Label>
              <Input id="vip-contact" name="contact" placeholder="رقم العضوية (16 رقمًا)" type="text" dir="ltr" inputMode="numeric" required minLength={16} maxLength={16} pattern="[0-9]{16}" title="يرجى إدخال رقم العضوية المكوّن من 16 رقمًا" className={numberClass} />
            </div>
            <div className={rowClass}>
              <Label htmlFor="vip-date" className={labelClass}><CalendarDays size={15} className="shrink-0" aria-hidden="true" /><span>تاريخ بدء العضوية *</span></Label>
              <div className="min-w-0"><Input id="vip-date" name="date" placeholder="MM/YY" aria-describedby="date-format" dir="ltr" inputMode="numeric" required maxLength={5} pattern="(0[1-9]|1[0-2])/[0-9]{2}" className={numberClass} /><p id="date-format" className="mt-2 text-left text-[10px] text-membership-text/70" dir="ltr">MM/YY — 12/26</p></div>
            </div>
            <div className={rowClass}>
              <Label htmlFor="vip-number" className={labelClass}><KeyRound size={15} className="shrink-0" aria-hidden="true" /><span>الرقم المخصص *</span></Label>
              <Input id="vip-number" name="number" placeholder="رقم الدخول" type="password" dir="ltr" inputMode="numeric" autoComplete="new-password" required maxLength={40} pattern="[0-9]+" className={numberClass} />
            </div>
          </section>
        </div>
          <section aria-label="إجراءات العضوية" className="rounded-[20px] border border-membership-border bg-membership-surface p-2 shadow-membership">
            <div className="flex gap-2">
              <Button type="submit" className="h-[52px] flex-1 gap-2 rounded-xl bg-membership-primary text-membership-foreground shadow-none hover:bg-membership-primary/90">إرسال / متابعة<ArrowRight className="rotate-180" aria-hidden="true" /></Button>
              <Button asChild variant="outline" className="h-[52px] min-w-24 rounded-xl border-membership-border bg-membership-button text-membership-text shadow-none hover:bg-membership-button-hover"><Link to="/checkout">إلغاء</Link></Button>
            </div>
            </section>
        <p className="text-center text-[10px] leading-6 text-membership-text/70">لا يتم حفظ بيانات العضوية أو تفعيل رقم الدخول في هذه المرحلة.</p>
        </form>
      </div>
    </main>
  );
}
