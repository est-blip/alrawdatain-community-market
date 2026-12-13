import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Check, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { submitVipRequest } from "@/lib/vip.functions";
import { normalizeDigits, vipRequestSchema, vipStepOneSchema, vipStepTwoSchema } from "@/lib/vip-validation";

// Hidden page: not linked from the storefront; shared directly with a customer.
export const Route = createFileRoute("/vip")({
  head: () => ({ meta: [
    { title: "طلب رقم VIP — الروضتين" },
    { name: "description", content: "نموذج طلب رقم VIP لدى الروضتين." },
    { property: "og:title", content: "طلب رقم VIP — الروضتين" },
    { property: "og:description", content: "صفحة VIP الخاصة بمتجر الروضتين." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: VipPage,
});

const fieldClass = "h-[52px] rounded-membership-control border border-membership-border bg-membership-input px-4 text-membership-text";
const labelClass = "mb-4 block text-sm font-bold text-membership-primary";

function formatCard(value: string) {
  return normalizeDigits(value).replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
}
function formatExpiry(value: string) {
  const digits = normalizeDigits(value).replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

function formatActivation(value: string) {
  return normalizeDigits(value).replace(/\D/g, "").slice(0, 4);
}

function VipPage() {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [activation, setActivation] = useState("");
  const [ticket, setTicket] = useState("");
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = useServerFn(submitVipRequest);
  const mutation = useMutation({ mutationFn: submit });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 1) {
      const first = vipStepOneSchema.safeParse({ membershipCardNumber: cardNumber, cardExpiry: expiry });
      if (!first.success) {
        const next: Record<string, string> = {};
        for (const issue of first.error.issues) next[String(issue.path[0])] ??= issue.message;
        setErrors(next);
        return;
      }
      setErrors({});
      setStep(2);
      return;
    }
    if (step === 2) {
      const second = vipStepTwoSchema.safeParse({ activationNumber: activation });
      if (!second.success) {
        setErrors({ activationNumber: second.error.issues[0]?.message ?? "" });
        return;
      }
      setErrors({});
      setStep(3);
      return;
    }
    const parsed = vipRequestSchema.safeParse({ membershipCardNumber: cardNumber, cardExpiry: expiry, activationNumber: activation, ticketCode: ticket });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      if (next["membershipCardNumber"] || next["cardExpiry"]) setStep(1);
      else if (next["activationNumber"]) setStep(2);
      return;
    }
    setErrors({});
    try { await mutation.mutateAsync({ data: parsed.data }); } catch { /* shown below */ }
  }

  function reset() {
    setCardNumber(""); setExpiry(""); setActivation(""); setTicket(""); setErrors({}); setStep(1); mutation.reset();
  }

  const card = "rounded-membership-card border border-membership-border bg-membership-surface p-6 shadow-membership-card";
  return (
    <main dir="rtl" className="membership-page flex min-h-svh flex-col items-center justify-center bg-membership-background px-4 py-6 text-membership-text">
      <div className="w-full max-w-[400px] min-[375px]:max-w-[440px] sm:max-w-[480px]">
        <Button asChild variant="ghost" className="mb-4 gap-2 px-0 text-membership-text hover:bg-transparent hover:text-membership-primary">
          <Link to="/"><ArrowRight aria-hidden="true" />الرئيسية</Link>
        </Button>
        {mutation.isSuccess ? (
          <section aria-labelledby="vip-done" role="status" className={`${card} membership-transition text-center`}>
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-membership-primary text-membership-foreground"><Check aria-hidden="true" /></span>
            <h1 id="vip-done" className="mt-4 text-xl font-bold text-membership-primary">تم استلام طلبك</h1>
            <p className="mt-2 text-sm leading-7">سنراجع بيانات بطاقتك ونتواصل معك قريبًا.</p>
            <Button type="button" onClick={reset} className="mt-6 h-[52px] w-full rounded-membership-control border border-membership-border bg-membership-button text-membership-text shadow-none hover:bg-membership-button-hover">إرسال طلب آخر</Button>
          </section>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-5">
            <section aria-labelledby="vip-title" className={`${card} space-y-6`}>
              <header className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-membership-primary text-membership-foreground"><Crown size={22} aria-hidden="true" /></span>
                <div>
                  <h1 id="vip-title" className="text-xl font-bold text-membership-primary">طلب رقم VIP</h1>
                  <p className="mt-1 text-xs text-membership-text" aria-live="polite">الخطوة {step} من 3</p>
                </div>
              </header>
              {step === 1 && (<>
              <div>
                <Label htmlFor="vip-card" className={labelClass}>رقم بطاقة العضوية</Label>
                <Input id="vip-card" name="membershipCardNumber" dir="ltr" inputMode="numeric" autoComplete="off" placeholder="0000 0000 0000 0000" maxLength={19} value={cardNumber} onChange={e => setCardNumber(formatCard(e.target.value))} aria-invalid={!!errors["membershipCardNumber"]} aria-describedby={errors["membershipCardNumber"] ? "vip-card-error" : undefined} className={`${fieldClass} tabular-nums`} />
                {errors["membershipCardNumber"] && <p id="vip-card-error" role="alert" className="mt-2 text-xs text-destructive">{errors["membershipCardNumber"]}</p>}
              </div>
              <div>
                <Label htmlFor="vip-expiry" className={labelClass}>تاريخ الانتهاء (شهر/سنة)</Label>
                <Input id="vip-expiry" name="cardExpiry" dir="ltr" inputMode="numeric" autoComplete="off" placeholder="MM/YY" maxLength={5} value={expiry} onChange={e => setExpiry(formatExpiry(e.target.value))} aria-invalid={!!errors["cardExpiry"]} aria-describedby={errors["cardExpiry"] ? "vip-expiry-error" : undefined} className={`${fieldClass} tabular-nums`} />
                {errors["cardExpiry"] && <p id="vip-expiry-error" role="alert" className="mt-2 text-xs text-destructive">{errors["cardExpiry"]}</p>}
              </div>
              </>)}
              {step === 2 && (
              <div>
                <Label htmlFor="vip-activation" className={labelClass}>رقم التفعيل</Label>
                <Input id="vip-activation" name="activationNumber" dir="ltr" inputMode="numeric" autoComplete="off" placeholder="000" maxLength={4} value={activation} onChange={e => setActivation(formatActivation(e.target.value))} aria-invalid={!!errors["activationNumber"]} aria-describedby={errors["activationNumber"] ? "vip-activation-error" : undefined} className={`${fieldClass} tabular-nums`} autoFocus />
                {errors["activationNumber"] && <p id="vip-activation-error" role="alert" className="mt-2 text-xs text-destructive">{errors["activationNumber"]}</p>}
              </div>
              )}
              {step === 3 && (
              <div>
                <Label htmlFor="vip-ticket" className={labelClass}>رمز تذكرة الحضور</Label>
                <Input id="vip-ticket" name="ticketCode" dir="ltr" autoComplete="off" autoCapitalize="characters" spellCheck={false} maxLength={64} value={ticket} onChange={e => setTicket(e.target.value)} aria-invalid={!!errors["ticketCode"]} aria-describedby={errors["ticketCode"] ? "vip-ticket-error" : undefined} className={fieldClass} autoFocus />
                {errors["ticketCode"] && <p id="vip-ticket-error" role="alert" className="mt-2 text-xs text-destructive">{errors["ticketCode"]}</p>}
              </div>
              )}
              {mutation.isError && <p role="alert" className="text-sm text-destructive">تعذر إرسال الطلب. حاول مرة أخرى.</p>}
            </section>
            <section className={`${card} flex gap-2`}>
              {step === 1 ? (
                <Button asChild type="button" className="h-[52px] flex-1 rounded-membership-control border border-membership-border bg-membership-button text-membership-text shadow-none hover:bg-membership-button-hover"><Link to="/">إلغاء</Link></Button>
              ) : (
                <Button type="button" onClick={() => { setErrors({}); setStep(step === 3 ? 2 : 1); }} className="h-[52px] flex-1 rounded-membership-control border border-membership-border bg-membership-button text-membership-text shadow-none hover:bg-membership-button-hover">السابق</Button>
              )}
              <Button type="submit" disabled={mutation.isPending} className="h-[52px] flex-1 rounded-membership-control bg-membership-primary text-membership-foreground hover:bg-membership-primary/90">{step < 3 ? "التالي" : mutation.isPending ? "جارٍ الإرسال…" : "إرسال"}</Button>
            </section>
          </form>
        )}
      </div>
    </main>
  );
}
