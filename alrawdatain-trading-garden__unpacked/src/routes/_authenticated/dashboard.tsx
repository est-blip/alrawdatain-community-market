import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { queryOptions, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { BellOff, BellRing, CircleDollarSign, Clock3, LogOut, PackageCheck, ReceiptText, RefreshCw, ShieldAlert, Store, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { checkAdmin } from "@/lib/orders.functions";
import { breakdown, summarize, topProducts } from "@/lib/dashboard-stats";
import { updateStoredOrderStatus } from "@/lib/orders-store";
import { formatKWD } from "@/data/products";
import { OFFICIAL_LOGO } from "@/data/official-branding";
import type { OrderStatus } from "@/data/orders";
import { DASHBOARD_ORDERS_KEY, useLiveOrders, type IncomingOrder } from "@/hooks/useLiveOrders";
import { BarList, KpiCard, LiveBadge, Panel } from "@/components/dashboard/DashboardWidgets";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { OrdersFeed } from "@/components/dashboard/OrdersFeed";
import { DASHBOARD_VIP_KEY, VipRequestsPanel } from "@/components/dashboard/VipRequestsPanel";
import { ORDER_STATUSES, PAYMENT_LABELS, STATUS_LABELS } from "@/components/dashboard/labels";

const adminQuery = queryOptions({ queryKey: ["is-admin"], queryFn: () => checkAdmin(), staleTime: 60_000 });

export const Route = createFileRoute("/_authenticated/dashboard")({
  validateSearch: z.object({ status: z.string().optional() }),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminQuery),
  head: () => ({
    meta: [
      { title: "لوحة التحكم اللحظية — الروضتين" },
      { name: "description", content: "متابعة طلبات ومبيعات متجر الروضتين مباشرة." },
      { property: "og:title", content: "لوحة التحكم اللحظية — الروضتين" },
      { property: "og:description", content: "متابعة طلبات ومبيعات متجر الروضتين مباشرة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  errorComponent: ({ error }) => (
    <main className="grid min-h-screen place-items-center bg-dashboard-canvas p-6 text-center">
      <div><p className="font-semibold text-foreground">تعذر تحميل لوحة التحكم</p><p className="mt-1 text-sm text-muted-foreground">{error instanceof Error ? error.message : "حاول مرة أخرى."}</p></div>
    </main>
  ),
  notFoundComponent: () => <main className="grid min-h-screen place-items-center">الصفحة غير موجودة</main>,
  component: DashboardPage,
});

function useSignOut() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  };
}

function DashboardPage() {
  const { data: isAdmin } = useSuspenseQuery(adminQuery);
  const signOut = useSignOut();
  if (!isAdmin) {
    return (
      <main className="grid min-h-screen place-items-center bg-dashboard-canvas p-6">
        <div className="max-w-sm rounded-3xl border border-border bg-card p-8 text-center shadow-xs">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-destructive/10 text-destructive"><ShieldAlert /></span>
          <h1 className="mt-4 text-lg font-semibold text-card-foreground">لا تملك صلاحية الإدارة</h1>
          <p className="mt-2 text-sm text-muted-foreground">هذا الحساب غير مصرح له بفتح لوحة التحكم.</p>
          <Button className="mt-6 w-full" onClick={() => void signOut()}><LogOut />تسجيل الخروج</Button>
        </div>
      </main>
    );
  }
  return <LiveDashboard onSignOut={signOut} />;
}

function playChime() {
  try {
    const ctx = new AudioContext();
    const tone = (freq: number, start: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + 0.35);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + 0.4);
    };
    tone(880, 0);
    tone(1320, 0.15);
    setTimeout(() => void ctx.close(), 800);
  } catch {
    // Sound is optional; some browsers block audio until the page is clicked.
  }
}

function useNow(intervalMs: number) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

function LiveDashboard({ onSignOut }: { onSignOut: () => Promise<void> }) {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const queryClient = useQueryClient();
  const now = useNow(30_000);
  const clock = useNow(1_000);
  const [sound, setSound] = useState(true);
  const soundRef = useRef(sound);
  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  const onNewOrder = useCallback((order: IncomingOrder) => {
    toast.success(`طلب جديد من ${order.customer || "عميل"}`, { description: `${order.area} · ${formatKWD(order.total)}` });
    if (soundRef.current) playChime();
  }, []);
  const { orders, isPending, isError, isFetching, refetch, status, freshIds } = useLiveOrders(onNewOrder);

  const filter: OrderStatus | "all" = ORDER_STATUSES.find((s) => s === search.status) ?? "all";
  const summary = useMemo(() => summarize(orders, now), [orders, now]);
  const statusRows = useMemo(() => breakdown(orders, (o) => o.status).map((r) => ({ key: r.key, label: STATUS_LABELS[r.key as OrderStatus] ?? r.key, value: r.count })), [orders]);
  const paymentRows = useMemo(() => breakdown(orders.filter((o) => o.status !== "cancelled"), (o) => o.paymentMethod).map((r) => ({ key: r.key, label: PAYMENT_LABELS[r.key as "knet" | "cod"] ?? r.key, value: r.revenue })), [orders]);
  const areaRows = useMemo(() => breakdown(orders, (o) => o.area).slice(0, 6).map((r) => ({ key: r.key, label: r.key, value: r.count })), [orders]);
  const productRows = useMemo(() => topProducts(orders).map((p) => ({ key: p.productId, label: p.nameAr, value: p.qty, sub: "قطعة" })), [orders]);

  async function changeStatus(id: string, next: OrderStatus) {
    await updateStoredOrderStatus(id, next);
    await queryClient.invalidateQueries({ queryKey: DASHBOARD_ORDERS_KEY });
  }

  const time = new Intl.DateTimeFormat("ar-KW", { timeZone: "Asia/Kuwait", hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(clock);
  const date = new Intl.DateTimeFormat("ar-KW", { timeZone: "Asia/Kuwait", weekday: "long", day: "numeric", month: "long" }).format(clock);

  return (
    <div className="min-h-screen bg-dashboard-canvas">
      <header className="relative overflow-hidden bg-dashboard-ink text-primary-foreground">
        <div aria-hidden className="pointer-events-none absolute -top-32 end-0 size-96 rounded-full bg-teal/25 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-5 sm:px-6">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-card"><img src={OFFICIAL_LOGO} alt="الروضتين" className="h-5 w-auto" /></span>
              <div className="min-w-0">
                <h1 className="truncate text-lg font-bold sm:text-xl">لوحة التحكم اللحظية</h1>
                <p className="truncate text-xs text-primary-foreground/60">{date}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" aria-label={sound ? "إيقاف صوت التنبيه" : "تشغيل صوت التنبيه"} aria-pressed={sound} onClick={() => setSound((v) => !v)}>{sound ? <BellRing /> : <BellOff />}</Button>
              <Button asChild variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/" aria-label="فتح المتجر"><Store /></Link></Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" aria-label="تسجيل الخروج" onClick={() => void onSignOut()}><LogOut /></Button>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <LiveBadge status={status} />
            <span className="inline-flex items-center gap-1.5 text-xs tabular-nums text-primary-foreground/70"><Clock3 size={13} />توقيت الكويت {time}</span>
            <button type="button" onClick={() => { void refetch(); void queryClient.invalidateQueries({ queryKey: DASHBOARD_VIP_KEY }); }} className="ms-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs text-primary-foreground/80 ring-1 ring-primary-foreground/20 hover:bg-primary-foreground/10">
              <RefreshCw size={13} className={isFetching ? "animate-spin motion-reduce:animate-none" : ""} />تحديث
            </button>
          </div>
        </div>
      </header>

      <main className="relative mx-auto -mt-16 max-w-7xl space-y-4 px-4 pb-12 sm:px-6">
        {isError && <p role="alert" className="rounded-2xl bg-destructive/10 p-4 text-sm text-destructive">تعذر تحميل الطلبات. <button type="button" className="underline" onClick={() => void refetch()}>أعد المحاولة</button></p>}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {isPending ? Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-[132px] rounded-2xl" />) : (
            <>
              <KpiCard accent label="مبيعات اليوم" value={formatKWD(summary.todayRevenue)} delta={summary.revenueDelta} hint="مقارنة بالأمس" icon={<CircleDollarSign size={18} />} />
              <KpiCard label="طلبات اليوم" value={String(summary.todayOrders)} delta={summary.ordersDelta} hint={`أمس ${summary.yesterdayOrders}`} icon={<ReceiptText size={18} />} />
              <KpiCard label="بانتظار المعالجة" value={String(summary.pending)} hint={`${summary.processing} قيد التجهيز`} icon={<PackageCheck size={18} />} />
              <KpiCard label="متوسط قيمة الطلب" value={formatKWD(summary.averageOrder)} hint="طلبات اليوم غير الملغاة" icon={<Wallet size={18} />} />
            </>
          )}
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          <div className="min-w-0 xl:col-span-2">{isPending ? <Skeleton className="h-[340px] rounded-2xl" /> : <ActivityChart orders={orders} now={now} />}</div>
          <Panel title="حالات الطلبات (كل الطلبات)"><BarList rows={statusRows} format={(n) => String(n)} empty="لا توجد طلبات بعد" /></Panel>
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          {isPending ? <Skeleton className="h-[420px] rounded-2xl xl:col-span-2" /> : (
            <OrdersFeed orders={orders} freshIds={freshIds} filter={filter} now={now} onStatusChange={changeStatus} onFilterChange={(next) => void navigate({ search: (prev) => ({ ...prev, status: next === "all" ? undefined : next }), replace: true })} />
          )}
          <div className="grid min-w-0 content-start gap-4">
            <Panel title="أكثر المنتجات مبيعًا"><BarList rows={productRows} format={(n) => String(n)} empty="لا توجد مبيعات بعد" /></Panel>
            <Panel title="أكثر المناطق طلبًا"><BarList rows={areaRows} format={(n) => `${n} طلب`} empty="لا توجد طلبات بعد" /></Panel>
            <Panel title="المبيعات حسب طريقة الدفع"><BarList rows={paymentRows} format={formatKWD} empty="لا توجد مبيعات بعد" /></Panel>
          </div>
        </div>
        <VipRequestsPanel />
      </main>
    </div>
  );
}
