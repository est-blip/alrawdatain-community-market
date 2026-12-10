import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Menu, X, UserRound, Truck, ChevronDown, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { OFFICIAL_LOGO, OFFICIAL_STORE } from "@/data/official-branding";

export function SiteHeader() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return <header className="store-header sticky top-0 z-40 bg-card text-primary">
    <div className="bg-primary text-primary-foreground">
      <div className="store-wide flex items-center justify-between gap-3 py-1.5 text-xs">
        <span className="flex items-center gap-2 leading-6"><Truck size={14} className="shrink-0" />التوصيل مجاني لجميع أنحاء الكويت</span>
        <div className="hidden items-center gap-5 sm:flex"><a href={`${OFFICIAL_STORE}/my/orders`}>تتبع الطلب</a><a href={`${OFFICIAL_STORE}/file-a-complaint`}>المساعدة</a><span className="rounded-full border border-primary-foreground/20 px-2"><span className="rounded-full bg-teal px-2 text-teal-foreground">ع</span> <a href="https://store.alrawdatain.com/">EN</a></span></div>
      </div>
    </div>
    <div className="border-b border-border">
      <div className="store-wide flex items-center gap-4 py-3 lg:gap-8 lg:py-4">
        <Link to="/" aria-label="الروضتين — الرئيسية" className="shrink-0"><img src={OFFICIAL_LOGO} alt="الروضتين، Al Rawdatain" width={114} height={44} className="h-9 w-auto md:h-11" /></Link>
        <nav className="hidden items-center gap-7 text-sm lg:flex">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "text-teal border-b-2 border-teal" }} className="py-2">الرئيسية</Link>
          <Link to="/products" activeProps={{ className: "text-teal border-b-2 border-teal" }} className="py-2">المتجر</Link>
          <details className="relative"><summary className="flex cursor-pointer list-none items-center gap-1">الشركة <ChevronDown size={12} /></summary><div className="absolute top-7 w-40 rounded-lg border bg-card p-4 shadow-lg"><a href={`${OFFICIAL_STORE}/aboutus`} className="block py-2">قصتنا</a><a href={`${OFFICIAL_STORE}/transparency`} className="block py-2">الشفافية</a><a href={`${OFFICIAL_STORE}/jobs`} className="block py-2">الوظائف</a></div></details>
          <details className="relative"><summary className="flex cursor-pointer list-none items-center gap-1">الدعم <ChevronDown size={12} /></summary><div className="absolute top-7 w-44 rounded-lg border bg-card p-4 shadow-lg"><a href={`${OFFICIAL_STORE}/contactus`} className="block py-2">تواصل معنا</a><a href={`${OFFICIAL_STORE}/file-a-complaint`} className="block py-2">تقديم شكوى</a><a href={`${OFFICIAL_STORE}/faq`} className="block py-2">الأسئلة الشائعة</a><a href={`${OFFICIAL_STORE}/my/orders`} className="block py-2">تتبع الطلب</a></div></details>
        </nav>
        <div className="ms-auto flex items-center gap-1 lg:gap-2">
          <Button asChild variant="ghost" size="icon"><Link to="/products" aria-label="البحث عن المنتجات" title="البحث عن المنتجات"><Search size={18} /></Link></Button>
          <Button asChild variant="ghost" size="icon"><a href={`${OFFICIAL_STORE}/shop/wishlist`} aria-label="المفضلة" title="المفضلة في المتجر الأصلي"><Heart size={18} /></a></Button>
          <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex"><a href="https://store.alrawdatain.com/web/login" aria-label="حسابي" title="حسابي في المتجر الأصلي"><UserRound size={18} /></a></Button>
          <Button asChild variant="ghost" size="icon" className="relative"><Link to="/cart" aria-label="السلة" title="سلة التسوق"><ShoppingBag size={18} />{count > 0 && <span className="absolute -top-3 -end-2 rounded-full bg-teal px-1 text-[9px] text-teal-foreground">{count}</span>}</Link></Button>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="القائمة" aria-controls="mobile-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</Button>
        </div>
      </div>
    </div>
    {open && <nav id="mobile-navigation" className="store-wide flex flex-col gap-1 border-b py-3 text-sm lg:hidden"><Link to="/" className="rounded-md px-3 py-3 hover:bg-accent" onClick={() => setOpen(false)}>الرئيسية</Link><Link to="/products" className="rounded-md px-3 py-3 hover:bg-accent" onClick={() => setOpen(false)}>المتجر</Link><a className="rounded-md px-3 py-3 hover:bg-accent" href={`${OFFICIAL_STORE}/aboutus`}>قصتنا</a><a className="rounded-md px-3 py-3 hover:bg-accent" href={`${OFFICIAL_STORE}/my/orders`}>تتبع الطلب</a><a className="rounded-md px-3 py-3 hover:bg-accent" href={`${OFFICIAL_STORE}/file-a-complaint`}>المساعدة</a></nav>}
  </header>;
}
