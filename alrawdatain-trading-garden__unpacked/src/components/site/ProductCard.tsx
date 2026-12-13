import { Heart, Plus, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { formatKWD, type Product } from "@/data/products";
import { BRANDS } from "@/data/brands";
import { OFFICIAL_STORE } from "@/data/official-branding";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
export function ProductCard({ product }: { product: Product }) {
  const { add, items } = useCart();
  const quantity = items.find(item => item.productId === product.id)?.qty ?? 0;
  const brand = BRANDS.find(b => b.slug === product.brand);
  return <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card text-primary transition-all motion-reduce:transition-none hover:border-teal/50 hover:shadow-product">
    <div className="relative aspect-square bg-muted/50">
      {product.featured && <span className="absolute start-2 top-2 z-10 rounded-md bg-primary px-2 py-1 text-[10px] text-primary-foreground">الأكثر مبيعًا</span>}
      <Button asChild variant="ghost" size="icon" className="absolute end-2 top-2 z-10 h-10 w-10 bg-card text-muted-foreground"><a href={`${OFFICIAL_STORE}/shop/wishlist`} aria-label={`إضافة ${product.nameAr} للمفضلة`} title="المفضلة في المتجر الأصلي"><Heart size={16} /></a></Button>
      <img src={product.image} alt={product.nameAr} loading="lazy" width={512} height={512} className="h-full w-full object-contain p-4 transition-transform duration-300 motion-safe:group-hover:scale-105 md:p-6" />
    </div>
    <div className="flex flex-1 flex-col p-3 md:p-4"><span className="text-xs text-muted-foreground">{brand?.nameAr}</span><h3 className="mt-2 min-h-12 break-words text-sm font-semibold leading-6">{product.nameAr}</h3><p className="mt-2 pb-4 text-xs leading-5 text-muted-foreground">{product.size}</p><div className="mt-auto flex flex-col items-stretch justify-between gap-3 border-t border-border pt-3 sm:flex-row sm:items-center"><strong className="self-start text-sm text-teal" dir="ltr">{formatKWD(product.price)}</strong><Button size="sm" onClick={() => { add(product.id); toast.success(`تمت إضافة ${product.nameAr} للسلة`); }} aria-label={`إضافة ${product.nameAr} للسلة`} className="h-11 px-3"><Plus />إضافة</Button></div><div className="mt-2 h-8">{quantity > 0 && <Link to="/cart" className="flex h-full items-center gap-1.5 text-[11px] font-medium text-teal"><Check size={13} />في السلة: {quantity}</Link>}</div></div>
  </article>;
}
