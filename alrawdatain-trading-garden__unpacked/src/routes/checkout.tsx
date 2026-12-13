import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { ShoppingBag, User } from "lucide-react";
import { CheckoutSteps } from "@/components/site/CheckoutSteps";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useCart } from "@/context/CartContext";
import { formatKWD } from "@/data/products";
import { CHECKOUT_DRAFT_KEY } from "@/lib/checkout-draft";
import { Button } from "@/components/ui/button";
import cartHeroAsset from "@/assets/cart-hero.jpg.asset.json";
const cartHero = cartHeroAsset.url;


export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { property: "og:title", content: "إتمام الطلب — الروضتين" },
      { property: "og:description", content: "أكمل طلبك بسهولة وأمان. التوصيل مجاني لجميع أنحاء الكويت." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: cartHero },
      { name: "twitter:image", content: cartHero },
      { title: "إتمام الطلب — الروضتين" },
      { name: "description", content: "أكمل طلبك بسهولة وأمان. التوصيل مجاني لجميع أنحاء الكويت." },
    ],
  }),
  component: CheckoutPage,
});

const AREAS = [
  "السالمية", "الجابرية", "حولي", "الفروانية", "الأحمدي", "الجهراء",
  "بيان", "المنقف", "الفنطاس", "مبارك الكبير", "الفحيحيل", "الشعب", "الرميثية", "السرة",
];

function CheckoutPage() {
  const { itemsWithProduct, subtotal, count } = useCart();
  const navigate = useNavigate();
  const shipping = 0;
  const total = subtotal + shipping;
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (count === 0) return;
    const form = new FormData(e.currentTarget);
    const draft = {
      customer: String(form.get("name") || ""),
      phone: `+965${String(form.get("phone") || "")}`,
      area: String(form.get("area") || ""),
      address: { block: String(form.get("block") || ""), street: String(form.get("street") || ""), house: String(form.get("house") || ""), notes: String(form.get("notes") || "") },
    };
    sessionStorage.setItem(CHECKOUT_DRAFT_KEY, JSON.stringify(draft));
    await navigate({ to: "/payment" });
  };

  if (count === 0) {
    return (
      <div className="min-h-screen bg-cream">
        <SiteHeader />
        <CheckoutHero />
        <div className="mx-auto max-w-2xl px-4 pb-24 pt-4 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
            <ShoppingBag className="h-9 w-9 text-primary" />
          </div>
          <h2 className="mt-6 text-2xl font-black text-foreground">سلتك فارغة</h2>
          <p className="mt-2 text-sm text-muted-foreground">لم تضف أي منتجات بعد، تصفح تشكيلة مياه الروضتين!</p>
          <Link to="/products" className="mt-6 inline-block rounded-full bg-primary px-8 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90">متابعة التسوق</Link>
        </div>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader />
      <CheckoutHero />

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-2">
        <form onSubmit={onSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Contact */}
            <div className="border-b border-border bg-background pb-6">
              <h2 className="mb-4 text-lg font-black text-foreground">معلومات التواصل</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field label="الاسم الكامل" name="name" required />
                <div>
                  <label htmlFor="checkout-phone" className="mb-1.5 block text-xs font-bold text-foreground">رقم الهاتف<span className="text-sale"> *</span></label>
                  <div dir="ltr" className="flex items-center overflow-hidden rounded-lg border border-input bg-background focus-within:border-ring">
                    <span className="shrink-0 border-r border-input px-3 text-sm text-foreground">+965</span>
                    <input
                      id="checkout-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      required
                      minLength={8}
                      maxLength={8}
                      pattern="[0-9]{8}"
                      title="أدخل رقم الهاتف المكوّن من 8 أرقام بعد +965"
                      className="h-12 w-0 min-w-0 flex-1 bg-background px-3 py-2.5 text-left text-base outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="border-b border-border bg-background pb-6">
              <h2 className="mb-4 text-lg font-black text-foreground">عنوان التوصيل</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="checkout-area" className="mb-2 block text-sm font-medium text-foreground">المنطقة</label>
                  <select
                    id="checkout-area"
                    name="area"
                    autoComplete="address-level2"
                    required
                    className="min-h-12 w-full rounded-md border border-input bg-background px-3 py-2.5 text-base outline-none focus:border-ring"
                  >
                    <option value="">اختر المنطقة</option>
                    {AREAS.map((a) => <option key={a}>{a}</option>)}
                  </select>
                </div>
                <Field label="القطعة" name="block" required />
                <Field label="الشارع" name="street" required />
                <Field label="رقم المنزل" name="house" required />
                <Field label="ملاحظات (اختياري)" name="notes" placeholder="علامة مميزة، طابق..." />
              </div>
            </div>

          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-36 self-start rounded-lg border border-border bg-card p-6">
            <h3 className="text-lg font-black text-foreground">ملخص الطلب</h3>
            <div className="mt-4 max-h-64 space-y-2 overflow-auto pr-1 text-sm">
              {itemsWithProduct.map((it) => (
                <div key={it.productId} className="flex justify-between gap-2">
                  <span className="line-clamp-1 text-muted-foreground">{it.product.nameAr} × {it.qty}</span>
                  <span className="whitespace-nowrap font-bold">{formatKWD(it.qty * it.product.price)}</span>
                </div>
              ))}
            </div>
            <div className="my-4 h-px bg-border" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">المجموع الفرعي</span><span className="font-bold">{formatKWD(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">التوصيل</span><span className="font-bold">{shipping === 0 ? "مجاني" : formatKWD(shipping)}</span></div>
              <div className="flex items-baseline justify-between pt-2"><span className="font-bold">الإجمالي</span><span className="text-2xl font-black text-primary">{formatKWD(total)}</span></div>
            </div>
            <p className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <User className="h-3.5 w-3.5 shrink-0 text-primary" />
              الطلب كضيف
            </p>
            <Button
              type="submit"
              className="mt-3 h-12 w-full rounded-md bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-70"
            >
              المتابعة إلى الدفع
            </Button>
          </aside>
        </form>
      </section>

      <SiteFooter />
    </div>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={`checkout-${name}`} className="mb-2 block text-sm font-medium text-foreground">{label}{required && <span className="text-sale"> *</span>}</label>
      <input
        id={`checkout-${name}`}
        name={name}
        autoComplete={name === "name" ? "name" : name === "street" ? "address-line1" : name === "house" ? "address-line2" : "off"}
        type={type}
        required={required}
        placeholder={placeholder}
        className="min-h-12 w-full rounded-md border border-input bg-background px-3 py-2.5 text-base outline-none focus:border-ring"
      />
    </div>
  );
}

function CheckoutHero() {
  return <section className="store-wide pb-8"><CheckoutSteps active={1} /><div className="border-b border-border pb-5"><h1 className="text-2xl font-medium text-primary">إتمام الطلب</h1><p className="mt-3 text-xs text-muted-foreground">أدخل معلومات التواصل وعنوان التوصيل، وبعدها قم باتمام عملية الدفع</p></div></section>;
}
