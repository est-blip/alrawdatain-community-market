import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MembershipSteps } from "@/components/site/MembershipSteps";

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
  const [language, setLanguage] = useState<"ar" | "en">("ar");
  const [leaving, setLeaving] = useState(false);
  const isArabic = language === "ar";
  const text = isArabic ? {
    heading: "تفاصيل العضوية", fields: "حقول العضوية", card: "رقم بطاقة العضوية *",
    cardHint: "يرجى إدخال رقم العضوية المكوّن من 16 رقمًا", date: "تاريخ بدء العضوية *",
    number: "الرقم المخصص *", numberHint: "رقم الدخول",
    required: "* الحقول المطلوبة", cardPlaceholder: "رقم العضوية (16 رقمًا)",
    actions: "إجراءات العضوية", submit: "إرسال / التالي", cancel: "إلغاء",
    footer: "© 2026 شركة الروضتين لتعبئة المياه. جميع الحقوق محفوظة.",
  } : {
    heading: "Membership details", fields: "Membership fields", card: "Membership card number *",
    cardHint: "Enter your 16-digit membership number", date: "Membership start date *",
    number: "Custom number *", numberHint: "Login number",
    required: "* Required fields", cardPlaceholder: "Membership number (16 digits)",
    actions: "Membership actions", submit: "Submit / Next", cancel: "Cancel",
    footer: "© 2026 Al Rawdatain Water Bottling Company. All rights reserved.",
  };
  async function changeStep(to: "/payment" | "/checkout") {
    if (leaving) return;
    setLeaving(true);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await new Promise<void>((resolve) => window.setTimeout(resolve, 180));
    }
    try {
      await navigate({ to });
    } finally {
      setLeaving(false);
    }
  }
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await changeStep("/payment");
  }
  const inputClass = "h-[46px] min-[375px]:h-[52px] min-w-0 w-full rounded-membership-control border border-membership-border bg-membership-input px-4 text-sm min-[375px]:text-[15px] md:text-[15px] text-membership-text shadow-none placeholder:text-membership-text/40 transition-[scale,border-color,box-shadow] duration-200 focus-visible:scale-[1.01] focus-visible:border-membership-primary focus-visible:ring-[3px] focus-visible:ring-membership-primary/15 motion-reduce:transition-none motion-reduce:focus-visible:scale-100";
  const numberClass = `${inputClass} tracking-normal`;
  const rowClass = "grid min-w-0 gap-1.5 min-[375px]:gap-2";
  const labelClass = "text-start text-sm min-[375px]:text-[15px] font-medium leading-6 text-membership-primary";
  return (
    <main className="membership-page flex min-h-svh flex-col items-center justify-center bg-membership-background p-4 sm:p-6 text-membership-text" dir={isArabic ? "rtl" : "ltr"} lang={language}>
      <div className={`w-full max-w-[400px] min-[375px]:max-w-[440px] md:max-w-[480px] space-y-4 min-[375px]:space-y-5 ${leaving ? "membership-transition-leaving" : "membership-transition"}`}>
        <MembershipSteps language={language} />
        <form onSubmit={handleSubmit} className="space-y-4 min-[375px]:space-y-5">
          <section aria-labelledby="membership-title" aria-label={text.fields} className="space-y-5 min-[375px]:space-y-6 rounded-[16px] min-[375px]:rounded-membership-card border border-membership-border bg-membership-surface px-4 py-5 min-[375px]:px-6 min-[375px]:py-7 shadow-membership-card">
          <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 text-membership-primary">
            <div className="flex min-w-0 items-center gap-2">
              <span aria-hidden="true" className="grid size-7 min-[375px]:size-8 shrink-0 place-items-center rounded-lg bg-membership-primary text-membership-foreground"><Crown size={16} fill="currentColor" /></span>
              <h1 id="membership-title" className="truncate text-lg min-[375px]:text-xl font-bold leading-8">{text.heading}</h1>
            </div>
            <Button type="button" variant="outline" size="sm" lang={isArabic ? "en" : "ar"} onClick={() => setLanguage(isArabic ? "en" : "ar")} className="border-membership-border bg-membership-surface text-membership-primary hover:bg-membership-button">{isArabic ? "English" : "العربية"}</Button>
          </header>
          <p className="text-xs min-[375px]:text-sm text-membership-primary">{text.required}</p>
            <div className={rowClass}>
              <Label htmlFor="vip-contact" className={labelClass}>{text.card}</Label>
              <Input id="vip-contact" name="contact" placeholder={text.cardPlaceholder} type="text" dir={isArabic ? "rtl" : "ltr"} inputMode="numeric" required minLength={16} maxLength={16} pattern="[0-9]{16}" title={text.cardHint} className={numberClass} />
            </div>
            <div className={rowClass}>
              <Label htmlFor="vip-date" className={labelClass}>{text.date}</Label>
              <div className="min-w-0"><Input id="vip-date" name="date" placeholder="MM/YY" aria-describedby="date-format" dir="ltr" inputMode="numeric" required maxLength={5} pattern="(0[1-9]|1[0-2])/[0-9]{2}" className={numberClass} /><p id="date-format" dir="ltr" className="mt-1 text-start text-[11px] min-[375px]:text-xs text-membership-text/60">MM/YY — 12/26</p></div>
            </div>
            <div className={rowClass}>
              <Label htmlFor="vip-number" className={labelClass}>{text.number}</Label>
              <Input id="vip-number" name="number" placeholder={text.numberHint} type="password" dir={isArabic ? "rtl" : "ltr"} inputMode="numeric" autoComplete="new-password" required maxLength={40} pattern="[0-9]+" className={numberClass} />
            </div>
          </section>
          <section aria-label={text.actions} className="flex gap-2 rounded-[16px] min-[375px]:rounded-membership-card border border-membership-border bg-membership-surface p-1.5 min-[375px]:p-2 shadow-membership-card">
            <Button asChild variant="outline" disabled={leaving} className="h-[46px] min-[375px]:h-[52px] min-w-0 flex-1 rounded-membership-control border-0 bg-membership-button text-sm min-[375px]:text-base font-medium text-membership-text/80 shadow-none transition-[background-color,scale] duration-200 hover:bg-membership-button-hover hover:text-membership-text hover:scale-[1.02] motion-reduce:transition-none motion-reduce:hover:scale-100"><Link to="/checkout" onClick={(event) => { if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); void changeStep("/checkout"); }}>{text.cancel}</Link></Button>
            <Button type="submit" disabled={leaving} className="h-[46px] min-[375px]:h-[52px] min-w-0 flex-1 rounded-membership-control bg-membership-primary px-2 text-sm min-[375px]:text-base font-semibold text-membership-foreground shadow-none transition-[background-color,scale] duration-200 hover:bg-membership-primary/85 hover:scale-[1.02] motion-reduce:transition-none motion-reduce:hover:scale-100">{text.submit}</Button>
          </section>
        </form>
        <footer className="px-2 pt-4 text-center text-xs font-medium leading-7 text-membership-text/60">{text.footer}</footer>
      </div>
    </main>
  );
}
