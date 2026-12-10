import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Package, ArrowLeft } from "lucide-react";
import { z } from "zod";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { formatKWD } from "@/data/products";

const searchSchema = z.object({
  id: z.string().optional(),
  method: z.enum(["knet", "cod"]).optional(),
  total: z.union([z.string(), z.number()]).optional(),
});

export const Route = createFileRoute("/order-confirmation")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { name: "description", content: "تفاصيل طلبك من مياه الروضتين الطبيعية في الكويت." },
      { property: "og:title", content: "تم تأكيد طلبك — الروضتين" },
      { property: "og:description", content: "تفاصيل طلبك من مياه الروضتين الطبيعية في الكويت." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "تم تأكيد طلبك — الروضتين" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrderConfirmationPage,
});

function OrderConfirmationPage() {
  const { id, method, total } = Route.useSearch();
  const totalNumber = Number(total);
  const totalText = total === undefined || !Number.isFinite(totalNumber) ? "—" : formatKWD(totalNumber);

  if (!id) {
    return (
      <div className="min-h-screen bg-cream">
        <SiteHeader />
        <section className="mx-auto max-w-2xl px-4 py-20">
          <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent text-muted-foreground">
              <Package className="h-10 w-10" />
            </div>
            <h1 className="mt-6 text-2xl font-black text-foreground">لا يوجد طلب لعرضه</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              هذه الصفحة تُفتح بعد إرسال الطلب. تصفّح المنتجات وأرسل طلبك ليظهر رقم الطلب وتفاصيله هنا.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90">
                تصفّح المنتجات <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-bold hover:bg-accent">
                الرئيسية
              </Link>
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader />
      <section className="mx-auto max-w-2xl px-4 py-20">
        <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h1 className="mt-6 text-3xl font-black text-primary">تم استلام طلبك!</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            شكرًا لك. سنقوم بتجهيز طلبك والتواصل معك قريبًا لتأكيد موعد التوصيل.
          </p>
          <div className="mt-8 grid gap-3 rounded-2xl bg-accent/40 p-5 text-start text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">رقم الطلب</span><span className="font-bold">{id}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">طريقة الدفع</span><span className="font-bold">{method === "knet" ? "KNET" : "نقدًا عند الاستلام"}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">الإجمالي</span><span className="font-bold text-primary">{totalText}</span></div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90">
              متابعة التسوق <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-bold hover:bg-accent">
              <Package className="h-4 w-4" /> الرئيسية
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
