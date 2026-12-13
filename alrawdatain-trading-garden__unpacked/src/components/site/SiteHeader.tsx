import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, ShoppingBag, Menu, X, UserRound, Truck, ChevronDown, Search, ArrowLeft } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext";
import { OFFICIAL_LOGO, OFFICIAL_STORE } from "@/data/official-branding";

export function SiteHeader() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOpen(false);
    void navigate({ to: "/products", search: query.trim() ? { q: query.trim() } : {} });
  }
  return <header className="store-header sticky top-0 z-40 bg-card text-primary">
    <div className="bg-teal text-teal-foreground">
      <div className="store-wide flex min-h-8 items-center justify-between gap-3 text-[11px]">
        <span className="flex items-center gap-2"><Truck size={14} aria-hidden="true" />التوصيل مجاني لجميع أنحاء الكويت</span>
        <div className="hidden items-center gap-5 sm:flex"><a href={`${OFFICIAL_STORE}/my/orders`}>تتبع الطلب</a><a href={`${OFFICIAL_STORE}/file-a-complaint`}>المساعدة</a></div>
      </div>
    </div>
    <div className="border-b border-border">
      <div className="store-wide flex items-center gap-3 py-3 lg:gap-6">
        <Link to="/" aria-label="الروضتين — الرئيسية" className="shrink-0"><img src={OFFICIAL_LOGO} alt="الروضتين، Al Rawdatain" width={114} height={44} className="h-9 w-auto md:h-11" /></Link>
        <nav aria-label="التنقل الرئيسي" className="hidden shrink-0 items-center gap-6 text-sm lg:flex">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "text-teal border-b-2 border-teal" }} className="py-2">الرئيسية</Link>
          <Link to="/products" activeProps={{ className: "text-teal border-b-2 border-teal" }} className="py-2">المتجر</Link>
          <details className="relative"><summary className="flex min-h-11 cursor-pointer list-none items-center gap-1">عن الروضتين <ChevronDown size={12} /></summary><div className="absolute top-full w-44 rounded-lg border bg-card p-3 shadow-lg"><a href={`${OFFICIAL_STORE}/aboutus`} className="block rounded-md px-2 py-3 hover:bg-accent">قصتنا</a><a href={`${OFFICIAL_STORE}/contactus`} className="block rounded-md px-2 py-3 hover:bg-accent">تواصل معنا</a><a href={`${OFFICIAL_STORE}/faq`} className="block rounded-md px-2 py-3 hover:bg-accent">الأسئلة الشائعة</a></div></details>
        </nav>
        <form role="search" onSubmit={search} className="relative ms-auto hidden min-w-0 max-w-xs flex-1 md:block"><Input aria-label="البحث في المتجر" placeholder="عن ماذا تبحث؟" value={query} onChange={event => setQuery(event.target.value)} className="h-11 bg-muted/50 pe-11" /><Button type="submit" size="icon" variant="ghost" aria-label="بحث" className="absolute end-1 top-1 h-9 w-9"><Search /></Button></form>
        <div className="ms-auto flex shrink-0 items-center gap-1 md:ms-0">
          <Button asChild variant="ghost" size="icon" className="hidden h-11 w-11 sm:inline-flex"><a href={`${OFFICIAL_STORE}/shop/wishlist`} aria-label="المفضلة" title="المفضلة في المتجر الأصلي"><Heart size={19} /></a></Button>
          <Button asChild variant="ghost" size="icon" className="hidden h-11 w-11 sm:inline-flex"><a href={`${OFFICIAL_STORE}/web/login`} aria-label="حسابي" title="حسابي في المتجر الأصلي"><UserRound size={19} /></a></Button>
          <Button asChild variant="ghost" className="relative h-11 gap-2 px-3"><Link to="/cart" aria-label={`السلة (${count})`} title="سلة التسوق"><ShoppingBag size={19} /><span className="hidden text-xs xl:inline">السلة</span><span aria-live="polite" className="grid size-5 place-items-center rounded-full bg-teal text-[10px] tabular-nums text-teal-foreground">{count}</span></Link></Button>
          <Button variant="ghost" size="icon" className="h-11 w-11 lg:hidden" aria-label={open ? "إغلاق القائمة" : "القائمة"} aria-controls="mobile-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</Button>
        </div>
      </div>
    </div>
    {open && <nav id="mobile-navigation" aria-label="قائمة الهاتف" className="max-h-[70svh] overflow-y-auto border-b bg-card lg:hidden"><div className="store-wide grid gap-1 py-4"><form role="search" onSubmit={search} className="mb-3 flex gap-2 md:hidden"><Input aria-label="البحث في المتجر" placeholder="ابحث عن منتج..." value={query} onChange={event => setQuery(event.target.value)} className="h-11 min-w-0" /><Button type="submit" size="icon" aria-label="بحث" className="h-11 w-11 shrink-0"><Search /></Button></form>{[{ to: "/" as const, label: "الرئيسية" }, { to: "/products" as const, label: "جميع المنتجات" }, { to: "/cart" as const, label: "سلة التسوق" }].map(item => <Link key={item.to} to={item.to} className="flex min-h-12 items-center justify-between rounded-md px-3 text-sm hover:bg-accent" onClick={() => setOpen(false)}>{item.label}<ArrowLeft size={15} /></Link>)}<a className="min-h-12 border-t px-3 py-3 text-sm" href={`${OFFICIAL_STORE}/aboutus`}>قصتنا</a><a className="min-h-12 px-3 py-3 text-sm" href={`${OFFICIAL_STORE}/my/orders`}>تتبع الطلب</a><a className="min-h-12 px-3 py-3 text-sm" href={`${OFFICIAL_STORE}/file-a-complaint`}>المساعدة</a></div></nav>}
  </header>;
}
