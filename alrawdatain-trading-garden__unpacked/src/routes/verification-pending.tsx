import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Hourglass, CircleAlert, ArrowRight, ChevronDown, Shield, Unplug } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OFFICIAL_LOGO } from "@/data/official-branding";

export const Route = createFileRoute("/verification-pending")({
  head: () => ({ meta: [
    { title: "بانتظار التحقق من البيانات — الروضتين" },
    { name: "description", content: "صفحة حالة انتظار التحقق من البيانات لدى الروضتين." },
    { property: "og:title", content: "بانتظار التحقق من البيانات — الروضتين" },
    { property: "og:description", content: "حالة التحقق من البيانات لدى الروضتين." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: VerificationPendingPage,
});

function VerificationPendingPage() {
  const [detailsOpen, setDetailsOpen] = useState(false);
  return (
    <main dir="rtl" className="flex min-h-svh items-center justify-center bg-otp-background px-4 py-6 text-otp-text sm:py-8">
      <div className="w-full max-w-[540px] space-y-5">
        <header className="flex items-center justify-between gap-4 px-1 py-2">
          <img src={OFFICIAL_LOGO} alt="الروضتين" width={114} height={44} className="h-10 w-auto object-contain" />
          <span className="flex items-center gap-2 text-xs text-otp-muted"><Shield size={16} aria-hidden="true" />حالة التحقق</span>
        </header>
        <section aria-labelledby="verification-title" className="overflow-hidden rounded-xl border border-otp-border bg-otp-surface shadow-otp">
          <div className="px-5 py-8 text-center sm:px-8 sm:py-10">
            <div className="relative mx-auto flex size-24 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-otp-accent/10 motion-safe:animate-ping" aria-hidden="true" />
              <div className="relative flex size-full items-center justify-center rounded-full border border-otp-accent/15 bg-otp-input text-otp-accent"><Hourglass size={40} strokeWidth={1.5} aria-hidden="true" /></div>
            </div>
            <h1 id="verification-title" className="mx-auto mt-7 max-w-sm text-2xl font-bold leading-10 text-otp-accent">لم يتم تأكيد الطلب بعد</h1>
            <p role="status" className="mx-auto mt-3 max-w-sm text-sm leading-7 text-otp-muted">خدمة التحقق غير متصلة حاليًا. يمكنك متابعة تأكيد طلب المنتجات دون تفعيل العضوية.</p>
          </div>
          <div className="border-t border-otp-border bg-otp-input px-5 py-4 sm:px-8">
            <Button type="button" variant="ghost" aria-expanded={detailsOpen} aria-controls="verification-details" onClick={() => setDetailsOpen(open => !open)} className="h-10 w-full justify-between px-0 text-sm text-otp-text hover:bg-transparent hover:text-otp-accent">
              {detailsOpen ? "إخفاء تفاصيل الحالة" : "عرض تفاصيل الحالة"}<ChevronDown className={`transition-transform motion-reduce:transition-none ${detailsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </Button>
            <dl id="verification-details" hidden={!detailsOpen} className="mt-3 divide-y divide-otp-border border-t border-otp-border text-xs">
              <div className="flex items-center justify-between gap-3 py-3"><dt className="text-otp-muted">حالة البيانات</dt><dd className="font-semibold">غير مؤكدة</dd></div>
              <div className="flex items-center justify-between gap-3 py-3"><dt className="flex items-center gap-2 text-otp-muted"><Unplug size={14} aria-hidden="true" />خدمة التحقق</dt><dd className="font-semibold text-verification-attention">غير متصلة</dd></div>
              <div className="flex items-center justify-between gap-3 py-3"><dt className="text-otp-muted">نتيجة التحقق</dt><dd className="font-semibold">غير متاحة</dd></div>
            </dl>
          </div>
          <div dir="ltr" className="relative h-1.5 overflow-hidden bg-otp-accent/10" aria-hidden="true">
            <div className="verification-progress-indicator absolute inset-y-0 left-0 w-1/3 rounded-full bg-otp-accent" />
          </div>
        </section>
        <div className="flex items-center justify-center gap-2 rounded-lg border border-gold/30 bg-gold/15 px-4 py-4 text-verification-attention">
          <CircleAlert size={18} className="shrink-0" aria-hidden="true" />
          <p className="text-sm font-semibold">لن يظهر الطلب في لوحة التحكم إلا بعد الضغط على «تأكيد الطلب» في الخطوة التالية.</p>
        </div>
        <Button asChild className="h-auto min-h-12 w-full whitespace-normal px-4 py-3 text-center">
          <Link to="/payment">متابعة لتأكيد الطلب<ArrowRight aria-hidden="true" /></Link>
        </Button>
        <footer className="px-2 text-center">
          <div className="flex items-center justify-center gap-2 text-otp-muted">
            <CircleAlert size={14} className="shrink-0" aria-hidden="true" />
            <p className="text-[11px] leading-6">لا تتم مراجعة بيانات العضوية أو تفعيلها، ولا يوجد تحويل تلقائي.</p>
          </div>
          <Button asChild variant="ghost" className="mt-3 h-10 text-xs text-otp-muted hover:bg-otp-button-hover hover:text-otp-text">
            <Link to="/"><ArrowRight aria-hidden="true" />العودة إلى الرئيسية</Link>
          </Button>
        </footer>
      </div>
    </main>
  );
}