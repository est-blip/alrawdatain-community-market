import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBasket, Trash2, Minus, Plus, ArrowLeft, User } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CheckoutSteps } from "@/components/site/CheckoutSteps";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useCart } from "@/context/CartContext";
import { formatKWD } from "@/data/products";
import cartHeroAsset from "@/assets/cart-hero.jpg.asset.json";
const cartHero = cartHeroAsset.url;

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { property: "og:title", content: "سلة التسوق — الروضتين" },
      { property: "og:description", content: "راجع اختياراتك من مياه الروضتين وأكمل طلبك بكل سهولة وأمان." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: cartHero },
      { name: "twitter:image", content: cartHero },
      { title: "سلة التسوق — الروضتين" },
      { name: "description", content: "راجع اختياراتك من مياه الروضتين وأكمل طلبك بكل سهولة وأمان." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { itemsWithProduct, subtotal, count, setQty, remove } = useCart();
  const shippingFree = subtotal >= 20;
  const shipping = shippingFree || subtotal === 0 ? 0 : 1.5;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader />

      <div className="store-wide"><CheckoutSteps active={0} /><div className="flex items-center justify-between border-b border-border pb-5"><h1 className="text-2xl font-medium text-primary">سلة التسوّق</h1><span className="text-xs text-muted-foreground">{count} منتجات</span></div></div>

      <section className="mx-auto max-w-6xl px-4 py-10">
        {count === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-accent">
              <ShoppingBasket className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="mt-6 text-2xl font-black text-foreground">سلتك فارغة</h2>
            <p className="mt-2 text-sm text-muted-foreground">لم تضف أي منتجات بعد، تصفح تشكيلة مياه الروضتين!</p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              متابعة التسوق
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Items */}
            <div className="space-y-3 lg:col-span-2">
              {itemsWithProduct.map((it) => (
                <div key={it.productId} className="flex gap-4 rounded-2xl border border-border bg-card p-4">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-accent/40">
                    <img src={it.product.image} alt={it.product.nameAr} width={96} height={96} className="h-full w-full object-contain p-2" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-foreground">{it.product.nameAr}</h3>
                        {it.product.size && (
                          <div className="mt-1 text-xs text-muted-foreground">{it.product.size}</div>
                        )}
                      </div>
                      <button
                        onClick={() => remove(it.productId)}
                        className="rounded-full p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        aria-label="حذف"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-end justify-between pt-3">
                      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background">
                        <button
                          onClick={() => setQty(it.productId, it.qty - 1)}
                          className="rounded-full p-2 hover:bg-accent"
                          aria-label="نقصان"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-sm font-bold">{it.qty}</span>
                        <button
                          onClick={() => setQty(it.productId, it.qty + 1)}
                          className="rounded-full p-2 hover:bg-accent"
                          aria-label="زيادة"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="text-base font-black text-primary">{formatKWD(it.qty * it.product.price)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <aside className="lg:sticky lg:top-28 self-start rounded-2xl border border-border bg-card p-6">
              <h3 className="text-lg font-black text-foreground">ملخص الطلب</h3>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">المجموع الفرعي</span>
                  <span className="font-bold">{formatKWD(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">التوصيل</span>
                  <span className={shippingFree ? "font-bold text-primary" : "font-bold"}>
                    {shippingFree ? "مجاني" : formatKWD(shipping)}
                  </span>
                </div>
                {!shippingFree && (
                  <div className="rounded-lg bg-accent/60 px-3 py-2 text-xs text-muted-foreground">
                    أضف {formatKWD(20 - subtotal)} للحصول على توصيل مجاني.
                  </div>
                )}
                <div className="my-3 h-px bg-border" />
                <div className="flex items-baseline justify-between">
                  <span className="font-bold">الإجمالي</span>
                  <span className="text-2xl font-black text-primary">{formatKWD(total)}</span>
                </div>
              </div>
              <Link
                to="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                إتمام الطلب <ArrowLeft className="h-4 w-4" />
              </Link>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-muted-foreground">
                <User className="h-3.5 w-3.5 shrink-0 text-primary" />
                الطلب كضيف — لا يلزم إنشاء حساب
              </p>
              <Link
                to="/products"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-border py-3 text-sm font-bold text-foreground transition-colors hover:bg-accent"
              >
                متابعة التسوق
              </Link>
            </aside>
          </div>
        )}
      </section>

      <SiteFooter />
    </div>
  );
}
