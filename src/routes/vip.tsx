import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { type FormEvent } from "react";
import { ArrowRight, CalendarDays, Crown, KeyRound, IdCard, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckoutSteps } from "@/components/site/CheckoutSteps";

export const Route = createFileRoute("/vip")({
  head: () => ({ meta: [
    { title: "عضوية VIP — الروضتين" },
    { name: "description", content: "تفاصيل عضوية VIP: الاسم ورقم العضوية كاملًا وتاريخ بدء العضوية ورقم الدخول المخصص." },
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
  const inputClass = "h-12 min-w-0 w-full border-membership-border bg-membership-input px-3 text-membership-text shadow-none inset-shadow-membership placeholder:text-membership-text/50 focus-visible:ring-membership-primary";
  const numberClass = `${inputClass} text-left font-mono tracking-widest`;
  const cardClass = "rounded-xl border border-membership-border bg-membership-surface p-5 shadow-membership sm:p-6";
  const rowClass = "grid grid-cols-2 items-center gap-3 border-b border-membership-border pb-3";
  const labelClass = "text-right text-xs font-bold leading-6 text-membership-primary sm:text-sm";
  const buttonClass = "h-11 flex-1 border border-membership-border bg-membership-button text-membership-text shadow-none hover:bg-membership-button-hover";
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-membership-background px-4 py-6 text-membership-text" dir="rtl">
      <div className="w-full max-w-[680px]">
        <Button asChild variant="ghost" className="mb-4 gap-2 px-0 text-membership-text hover:bg-transparent hover:text-membership-primary">
          <Link to="/checkout"><ArrowRight aria-hidden="true" />العودة إلى بيانات التوصيل</Link>
        </Button>
        <section aria-labelledby="membership-title" className={cardClass}>
          <header className="flex items-center gap-3 text-membership-primary">
            <Crown size={26} strokeWidth={1.6} aria-hidden="true" />
            <div><p className="mb-1 text-xs">عضوية VIP</p><h1 id="membership-title" className="text-xl font-bold">تفاصيل العضوية</h1></div>
          </header>
          <div className="mt-4"><CheckoutSteps active={2} /></div>
        </section>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <section aria-label="حقول العضوية" className={`${cardClass} space-y-4`}>
            <p className="text-xs text-membership-text">الحقول المطلوبة <span className="text-membership-primary">*</span></p>
            <div className={rowClass}>
              <Label htmlFor="vip-name" className={labelClass}><UserRound size={15} className="shrink-0" aria-hidden="true" />الاسم *</Label>
              <Input id="vip-name" name="name" placeholder="الاسم الكامل" autoComplete="name" required maxLength={120} pattern=".*\S.*" className={inputClass} />
            </div>
            <div className={rowClass}>
              <Label htmlFor="vip-contact" className={labelClass}><IdCard size={15} className="shrink-0" aria-hidden="true" /><span>رقم العضوية كاملًا *</span></Label>
              <Input id="vip-contact" name="contact" placeholder="رقم العضوية (16 رقمًا)" type="text" dir="ltr" inputMode="numeric" required minLength={16} maxLength={16} pattern="[0-9]{16}" title="يرجى إدخال رقم العضوية المكوّن من 16 رقمًا" className={numberClass} />
            </div>
            <div className={rowClass}>
              <Label htmlFor="vip-date" className={labelClass}><CalendarDays size={15} className="shrink-0" aria-hidden="true" /><span>تاريخ بدء العضوية *</span></Label>
              <div className="min-w-0"><Input id="vip-date" name="date" placeholder="MM/YY" aria-describedby="date-format" dir="ltr" inputMode="numeric" required maxLength={5} pattern="(0[1-9]|1[0-2])/[0-9]{2}" className={numberClass} /><p id="date-format" className="mt-2 text-left text-[10px] text-membership-text/70" dir="ltr">MM/YY — 12/26</p></div>
            </div>
            <div className={rowClass}>
              <Label htmlFor="vip-number" className={labelClass}><KeyRound size={15} className="shrink-0" aria-hidden="true" /><span>إنشاء رقم مخصص لتسجيل الدخول للعضوية *</span></Label>
              <Input id="vip-number" name="number" placeholder="رقم الدخول" type="password" dir="ltr" inputMode="numeric" autoComplete="new-password" required maxLength={40} pattern="[0-9]+" className={numberClass} />
            </div>
          </section>
          <section aria-label="إجراءات العضوية" className={cardClass}>
            <div className="flex gap-3">
              <Button type="submit" variant="outline" className={buttonClass}>إرسال / متابعة</Button>
              <Button asChild variant="outline" className={buttonClass}><Link to="/checkout">إلغاء</Link></Button>
            </div>
            <p className="mt-4 text-center text-[10px] leading-6 text-membership-text/70">لا يتم حفظ بيانات العضوية أو تفعيل رقم الدخول في هذه المرحلة.</p>
          </section>
        </form>
      </div>
    </main>
  );
}
