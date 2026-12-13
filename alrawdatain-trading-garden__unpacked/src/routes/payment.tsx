import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { CreditCard, Wallet, ShieldCheck, User } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { CheckoutSteps } from "@/components/site/CheckoutSteps";
import { useCart } from "@/context/CartContext";
import { formatKWD } from "@/data/products";
import { submitOrder } from "@/lib/orders.functions";
import { checkoutSchema } from "@/lib/order-validation";
import { CHECKOUT_DRAFT_KEY, type CheckoutDraft } from "@/lib/checkout-draft";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/payment")({
  head: () => ({ meta: [{ title: "الدفع — الروضتين" }, { name: "description", content: "اختر طريقة الدفع لإتمام طلبك." }, { property: "og:title", content: "الدفع — الروضتين" }, { property: "og:description", content: "اختر طريقة الدفع لإتمام طلبك لدى الروضتين." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: PaymentPage,
});

function PaymentPage() {
  const { itemsWithProduct, subtotal, count, clear } = useCart();
  const navigate = useNavigate();
  const [method, setMethod] = useState<"knet" | "cod">("knet");
  const [draft, setDraft] = useState<CheckoutDraft | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const shipping = 0;
  const total = subtotal + shipping;
  const submit = useServerFn(submitOrder);
  const mutation = useMutation({ mutationFn: submit });

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(CHECKOUT_DRAFT_KEY);
      if (raw) setDraft(JSON.parse(raw) as CheckoutDraft);
    } catch { /* ignore */ }
    setLoaded(true);
  }, []);

  const confirm = async () => {
    if (!draft || count === 0) return;
    setSubmitting(true);
    try {
      const input = checkoutSchema.parse({
        id: crypto.randomUUID(),
        ...draft,
        paymentMethod: method,
        items: itemsWithProduct.map((it) => ({ productId: it.productId, qty: it.qty })),
      });
      const result = await mutation.mutateAsync({ data: input });
      if (method === "knet") toast.info("KNET غير مفعل بعد. لم يتم تحصيل أي مبلغ.");
      toast.success("تم استلام طلبك بنجاح ✔");
      sessionStorage.removeItem(CHECKOUT_DRAFT_KEY);
      clear();
      await navigate({ to: "/order-confirmation", search: { id: result.id, method, total: result.total.toFixed(3) } });
    } catch {
      toast.error("تعذر إرسال الطلب. تحقق من بياناتك وحاول مرة أخرى.");
    } finally { setSubmitting(false); }
  };

  const missing = loaded && (!draft || count === 0);

  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader />
      <section className="store-wide pb-8">
        <CheckoutSteps active={2} />
        <div className="border-b border-border pb-5">
          <h1 className="text-2xl font-medium text-primary">طريقة الدفع</h1>
          <p className="mt-3 text-xs text-muted-foreground">اختر طريقة الدفع المناسبة ثم أكّد طلبك.</p>
        </div>
      </section>
      {missing ? (
        <div className="mx-auto max-w-2xl px-4 pb-24 text-center">
          <h2 className="text-xl font-black text-foreground">{count === 0 ? "سلتك فارغة" : "أدخل بيانات التوصيل أولًا"}</h2>
          <Link to={count === 0 ? "/products" : "/checkout"} className="mt-6 inline-block rounded-full bg-primary px-8 py-3 text-sm font-bold text-primary-foreground">
            {count === 0 ? "متابعة التسوق" : "العودة لبيانات التوصيل"}
          </Link>
        </div>
      ) : (
        <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 pt-2 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-lg border border-border bg-card p-6">
              <h2 className="mb-4 text-lg font-black text-foreground">اختر طريقة الدفع</h2>
              <div className="grid gap-3 md:grid-cols-2">
                <MethodButton active={method === "knet"} onClick={() => setMethod("knet")} icon={<CreditCard className="h-5 w-5" />} iconClass="bg-primary text-primary-foreground" title="الدفع عبر KNET" sub="غير مفعل بعد — لن يتم تحصيل مبلغ" />
                <MethodButton active={method === "cod"} onClick={() => setMethod("cod")} icon={<Wallet className="h-5 w-5" />} iconClass="bg-gold text-gold-foreground" title="نقدًا عند الاستلام" sub="ادفع لموصل الطلب عند الاستلام" />
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-accent/60 px-3 py-2.5 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
                لا يتم جمع بيانات بطاقات هنا. الدفع الإلكتروني غير مفعل بعد.
              </div>
            </div>
            {draft && (
              <div className="rounded-lg border border-border bg-card p-6 text-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-lg font-black text-foreground">التوصيل إلى</h2>
                  <Link to="/checkout" className="text-xs font-bold text-primary">تعديل</Link>
                </div>
                <p className="font-bold">{draft.customer} — {draft.phone}</p>
                <p className="mt-1 text-muted-foreground">{draft.area}، قطعة {draft.address.block}، شارع {draft.address.street}، منزل {draft.address.house}</p>
              </div>
            )}
          </div>
          <aside className="self-start rounded-lg border border-border bg-card p-6 lg:sticky lg:top-36">
            <h3 className="text-lg font-black text-foreground">ملخص الطلب</h3>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">المجموع الفرعي</span><span className="font-bold">{formatKWD(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">التوصيل</span><span className="font-bold">{shipping === 0 ? "مجاني" : formatKWD(shipping)}</span></div>
              <div className="flex items-baseline justify-between pt-2"><span className="font-bold">الإجمالي</span><span className="text-2xl font-black text-primary">{formatKWD(total)}</span></div>
            </div>
            <p className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <User className="h-3.5 w-3.5 shrink-0 text-primary" />
              الطلب كضيف — لا يلزم إنشاء حساب
            </p>
            <Button type="button" onClick={confirm} disabled={submitting || !draft} className="mt-3 h-12 w-full rounded-md bg-primary py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-70">
              {submitting ? "جاري تأكيد الطلب..." : "تأكيد الطلب"}
            </Button>
          </aside>
        </section>
      )}
      <SiteFooter />
    </div>
  );
}

function MethodButton({ active, onClick, icon, iconClass, title, sub }: { active: boolean; onClick: () => void; icon: React.ReactNode; iconClass: string; title: string; sub: string }) {
  return (
    <Button variant="outline" type="button" onClick={onClick} aria-pressed={active} className={cn("h-auto min-h-24 w-full items-start justify-start gap-3 whitespace-normal rounded-lg border p-4 text-start transition-colors", active ? "border-primary bg-primary/5 ring-2 ring-primary" : "border-border hover:bg-accent")}>
      <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", iconClass)}>{icon}</div>
      <div className="min-w-0"><div className="text-sm font-bold leading-6">{title}</div><div className="mt-1 text-xs leading-6 text-muted-foreground">{sub}</div></div>
    </Button>
  );
}
