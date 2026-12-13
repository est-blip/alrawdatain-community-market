import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { z } from "zod";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ProductCard } from "@/components/site/ProductCard";
import { PRODUCTS } from "@/data/products";
import { filterCatalog } from "@/lib/catalog-filter";
import { BRANDS } from "@/data/brands";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
const searchSchema = z.object({ brand: z.string().optional(), q: z.string().optional(), sort: z.string().optional() });
export const Route = createFileRoute("/products")({
  validateSearch: searchSchema,
  head: () => ({ meta: [{ title: "جميع المنتجات — الروضتين" }, { name: "description", content: "تصفّح تشكيلة الروضتين من المياه المعدنية الطبيعية ومياه الشرب والمشروبات." }, { property: "og:title", content: "جميع المنتجات — الروضتين" }, { property: "og:description", content: "36 منتجًا من الكتالوج الرسمي للروضتين." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: ProductsPage,
});
function ProductsPage() {
  const { brand, q = '', sort = '' } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [filters, setFilters] = useState(false);
  const filtered = useMemo(() => filterCatalog(PRODUCTS, { ...(brand ? { brand } : {}), q, sort }), [brand,q,sort]);
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="store-wide py-8 md:py-10">
      <div className="border-t border-border pt-6"><p className="text-[10px] text-muted-foreground"><Link to="/">الرئيسية</Link> ‹ المتجر ‹ جميع المنتجات</p><h1 className="mt-3 text-3xl font-medium text-primary md:text-4xl">جميع المنتجات</h1><p className="mt-3 max-w-2xl text-xs leading-6">تصفّح تشكيلتنا الكاملة من المياه المعدنية الطبيعية ومياه الشرب النقية والغازية والمنكّهة، من حقل الروضتين شمال الكويت منذ عام 1980.</p></div>
      <div className="relative mt-6 max-w-xl"><Search className="pointer-events-none absolute start-3 top-3 text-muted-foreground" size={18} /><Input type="search" aria-label="ابحث عن منتج" placeholder="ابحث عن اسم المنتج أو حجم العبوة..." value={q} onChange={e => void navigate({ search: prev => ({ ...prev, q: e.target.value }), replace: true })} className="h-12 bg-card ps-10 text-base" /></div>
      <div className="my-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5 text-sm text-muted-foreground"><span aria-live="polite">{filtered.length} منتج</span><div className="flex min-w-0 flex-wrap items-center gap-3"><Button variant="outline" className="md:hidden" aria-expanded={filters} aria-controls="catalog-filters" onClick={() => setFilters(!filters)}><SlidersHorizontal />الفلاتر</Button><label className="flex min-w-0 items-center gap-2">الترتيب: <select aria-label="ترتيب المنتجات" value={sort} onChange={e => void navigate({ search: prev => ({ ...prev, sort: e.target.value }) })} className="h-11 max-w-full rounded-md border border-border bg-card px-2 text-xs text-primary sm:text-sm"><option value="">المميّز</option><option value="name">الاسم: أ → ي</option><option value="asc">السعر: من الأقل إلى الأعلى</option><option value="desc">السعر: من الأعلى إلى الأقل</option></select></label></div></div>
      {(brand || q || sort) && <div className="mb-6 flex flex-wrap items-center gap-2"><span className="text-xs text-muted-foreground">التصفية الحالية:</span>{brand && <Button variant="secondary" size="sm" className="h-auto min-h-10 whitespace-normal" onClick={() => void navigate({ search: prev => ({ ...prev, brand: undefined }) })}>{BRANDS.find(item => item.slug === brand)?.nameAr ?? brand}<X /></Button>}{q && <Button variant="secondary" size="sm" className="h-auto min-h-10 max-w-full whitespace-normal break-all" onClick={() => void navigate({ search: prev => ({ ...prev, q: undefined }) })}>«{q}»<X /></Button>}<Button variant="link" size="sm" onClick={() => void navigate({ search: {} })}>مسح الكل</Button></div>}
      <div className="grid items-start gap-6 md:grid-cols-[200px_minmax(0,1fr)]">
        <aside id="catalog-filters" className={`${filters ? 'block' : 'hidden'} border-b border-border pb-5 md:block md:border-b-0 md:border-e md:pe-5`}>
          <h2 className="text-sm font-semibold text-primary">العلامة التجارية</h2><Button variant={brand ? "ghost" : "secondary"} className="mt-3 w-full justify-start" onClick={() => void navigate({ search: prev => ({ ...prev, brand: undefined }) })}>كافة المنتجات ({PRODUCTS.length})</Button>
          {BRANDS.map(b => <label key={b.slug} className="mt-1 flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-md px-3 text-sm text-primary hover:bg-accent"><span>{b.nameAr} <small className="text-muted-foreground">{PRODUCTS.filter(p => p.brand === b.slug).length}</small></span><input type="checkbox" checked={brand === b.slug} onChange={() => void navigate({ search: prev => ({ ...prev, brand: brand === b.slug ? undefined : b.slug }) })} className="size-4 accent-primary" /></label>)}
          <p className="mt-6 border-t pt-4 text-[10px] leading-6 text-muted-foreground">منتجات وأسعار الكتالوج الرسمي للروضتين.</p>
        </aside>
        <div className="min-w-0"><div className="grid grid-cols-2 gap-3 lg:grid-cols-3">{filtered.map(p => <ProductCard key={p.id} product={p} />)}</div>{filtered.length === 0 && <div className="py-16 text-center"><Search className="mx-auto mb-4 text-muted-foreground" size={32} /><p className="text-primary">لا توجد منتجات مطابقة لبحثك.</p><Button variant="outline" className="mt-5" onClick={() => void navigate({ search: {} })}>عرض جميع المنتجات</Button></div>}</div>
      </div>
    </main><SiteFooter /></div>;
}
