import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, MessageSquareLock, RotateCcw, CircleAlert, LockKeyhole } from "lucide-react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/otp")({
  head: () => ({ meta: [
    { title: "رمز OTP — الروضتين" },
    { name: "description", content: "صفحة مستقلة لإدخال رمز OTP لدى الروضتين." },
    { property: "og:title", content: "رمز OTP — الروضتين" },
    { property: "og:description", content: "صفحة مستقلة لإدخال رمز OTP لدى الروضتين." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: OTPPage,
});

function OTPPage() {
  const [code, setCode] = useState("");
  const [attempted, setAttempted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[0-9]{6}$/.test(code)) return;
    // Presentation only: never persist, transmit or treat this code as verified.
    setAttempted(true);
  }
  const cardClass = "rounded-xl border border-otp-border bg-otp-surface p-5 shadow-otp sm:p-6";
  const buttonClass = "h-11 flex-1 border border-otp-border bg-otp-button text-otp-text shadow-none hover:bg-otp-button-hover";
  return (
    <main dir="rtl" className="flex min-h-svh flex-col items-center justify-center bg-otp-background px-4 py-6 text-otp-text">
      <div className="w-full max-w-[680px]">
        <Button asChild variant="ghost" className="mb-4 gap-2 px-0 text-otp-text hover:bg-transparent hover:text-otp-accent">
          <Link to="/"><ArrowRight aria-hidden="true" />الرئيسية</Link>
        </Button>
        <section aria-labelledby="otp-title" className={cardClass}>
          <header className="flex items-center gap-3 text-otp-accent">
            <MessageSquareLock size={26} strokeWidth={1.6} aria-hidden="true" />
            <div><p className="mb-1 text-xs">رمز التحقق</p><h1 id="otp-title" className="text-xl font-bold">رمز OTP</h1></div>
          </header>
        </section>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <section aria-label="إدخال رمز التحقق" className={cardClass}>
            <div className="grid grid-cols-2 items-center gap-3 border-b border-otp-border pb-3">
              <Label htmlFor="otp-code" className="text-right text-xs font-bold leading-6 text-otp-accent sm:text-sm">أدخل الرمز المكوّن من 6 أرقام</Label>
              <div dir="ltr" className="min-w-0">
                <InputOTP id="otp-code" aria-describedby="otp-status" value={code} onChange={(value) => { setCode(value); setAttempted(false); }} maxLength={6} pattern={REGEXP_ONLY_DIGITS} inputMode="numeric" autoComplete="off" required containerClassName="w-full min-w-0">
                  <InputOTPGroup className="grid w-full grid-cols-6 gap-1 sm:gap-2">
                    {Array.from({ length: 6 }, (_, index) => <InputOTPSlot key={index} index={index} className="h-12 min-w-0 w-full rounded-md border border-otp-border bg-otp-input text-lg font-mono tracking-widest text-otp-text shadow-none inset-shadow-otp ring-otp-accent sm:text-xl" />)}
                  </InputOTPGroup>
                </InputOTP>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-otp-muted">لم يصلك الرمز؟</span>
              <Button type="button" variant="outline" disabled className="border-otp-border bg-otp-button text-xs text-otp-text shadow-none"><RotateCcw aria-hidden="true" />إعادة إرسال الرمز</Button>
            </div>
          </section>
          <section aria-label="إجراءات رمز التحقق" className={cardClass}>
            <div className="flex gap-3">
              <Button type="submit" variant="outline" disabled={!/^[0-9]{6}$/.test(code)} className={buttonClass}>متابعة</Button>
              <Button asChild variant="outline" className={buttonClass}><Link to="/">إلغاء</Link></Button>
            </div>
            <div className="mt-4 flex items-start gap-2 border-t border-otp-border pt-4 text-otp-muted">
              <CircleAlert size={15} className="mt-1 shrink-0" aria-hidden="true" />
              <p id="otp-status" role="status" className="text-[11px] leading-6">{attempted ? "تعذر التحقق من الرمز؛ خدمة التحقق غير مفعّلة حاليًا." : "لم يتم إرسال رمز؛ خدمة التحقق غير مفعّلة حاليًا."}</p>
            </div>
            <p className="mt-3 flex items-center justify-center gap-2 text-[10px] leading-6 text-otp-muted"><LockKeyhole size={12} className="shrink-0" aria-hidden="true" />لن يتم حفظ الرمز أو التحقق منه في هذه المرحلة.</p>
          </section>
        </form>
      </div>
    </main>
  );
}
