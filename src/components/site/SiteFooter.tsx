import { Link } from "@tanstack/react-router";
import { Instagram, ArrowUp } from "lucide-react";
import { BRANDS } from "@/data/brands";
import { OFFICIAL_LOGO, OFFICIAL_STORE } from "@/data/official-branding";
import { Button } from "@/components/ui/button";
export function SiteFooter() {
  return <footer className="bg-primary text-primary-foreground" id="contact">
    <div className="store-wide grid gap-10 py-16 text-xs leading-7 md:grid-cols-5">
      <div className="md:col-span-1"><Link to="/"><img src={OFFICIAL_LOGO} alt="الروضتين" width={120} height={48} loading="lazy" className="h-12 w-auto brightness-0 invert" /></Link><p className="mt-5 opacity-75">شركة الروضتين لتعبئة المياه، المصدر الرائد في الكويت للمياه المعدنية الطبيعية منذ 1980.</p><a href="https://www.instagram.com/alrawdatain.co/" aria-label="انستجرام" className="mt-4 inline-block"><Instagram size={18} /></a></div>
      <div><h4 className="mb-3 text-sm font-semibold">المتجر</h4>{BRANDS.map(b => <Link key={b.slug} to="/products" search={{ brand: b.slug }} className="block opacity-75 hover:opacity-100">{b.nameAr}</Link>)}<Link to="/products" className="block opacity-75">جميع المنتجات</Link></div>
      <div><h4 className="mb-3 text-sm font-semibold">الشركة</h4>{[['aboutus','قصتنا'],['transparency','الشفافية'],['org-structure','الهيكل التنظيمي'],['jobs','الوظائف'],['blog','الأخبار']].map(([url,label]) => <a key={url} href={`${OFFICIAL_STORE}/${url}`} className="block opacity-75 hover:opacity-100">{label}</a>)}</div>
      <div><h4 className="mb-3 text-sm font-semibold">الدعم</h4><p className="mb-3 text-[9px] leading-5 opacity-65">الحساب والتتبع والدعم تفتح الموقع الأصلي؛ الطلبات هنا محفوظة بشكل منفصل.</p>{[['contactus','تواصل معنا'],['file-a-complaint','تقديم شكوى'],['faq','الأسئلة الشائعة'],['visit-the-factory','زيارة المصنع'],['my/orders','تتبع طلبي']].map(([url,label]) => <a key={url} href={`${OFFICIAL_STORE}/${url}`} className="block opacity-75 hover:opacity-100">{label}</a>)}</div>
      <div><h4 className="mb-3 text-sm font-semibold">ابقَ على اطّلاع</h4><p className="opacity-75">منتجات وعروض وأخبار من المصنع.</p><a href={`${OFFICIAL_STORE}/contactus`} className="mt-3 inline-block rounded-full border border-primary-foreground/30 px-5 py-1">تواصل مع الروضتين</a><div className="mt-5"><strong>للتواصل</strong><a className="block" href="mailto:sales@alrawdatain.com">sales@alrawdatain.com</a><a href="tel:1881234">1881234</a><a href="https://wa.me/9651881234" className="mt-3 block" target="_blank" rel="noopener noreferrer">تواصل عبر واتساب</a></div></div>
    </div>
    <div className="border-t border-primary-foreground/15"><div className="store-wide flex items-center justify-between gap-4 py-5 text-xs"><span className="opacity-75">© {new Date().getFullYear()} الروضتين. جميع الحقوق محفوظة.</span><Button variant="ghost" size="icon" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} aria-label="العودة إلى أعلى الصفحة" title="العودة إلى أعلى الصفحة"><ArrowUp size={18} /></Button></div></div>
  </footer>;
}
