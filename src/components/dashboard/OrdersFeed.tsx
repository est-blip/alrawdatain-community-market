import { useState } from "react";
import { formatDistanceToNowStrict } from "date-fns";
import { ar } from "date-fns/locale";
import { CalendarClock, CreditCard, Inbox, MapPin, Phone, StickyNote } from "lucide-react";
import type { OrderStatus } from "@/data/orders";
import { formatKWD } from "@/data/products";
import { cn } from "@/lib/utils";
import type { DashboardOrder } from "@/lib/dashboard-stats";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ORDER_STATUSES, PAYMENT_LABELS, STATUS_LABELS, STATUS_TONES } from "./labels";
import { Panel } from "./DashboardWidgets";

// Orders are shown in Kuwait time, like the dashboard's daily figures.
const ORDER_TIME = new Intl.DateTimeFormat("ar-KW", { timeZone: "Asia/Kuwait", dateStyle: "medium", timeStyle: "short" });

type Props = {
  orders: DashboardOrder[];
  freshIds: string[];
  filter: OrderStatus | "all";
  onFilterChange: (filter: OrderStatus | "all") => void;
  onStatusChange: (id: string, status: OrderStatus) => Promise<void>;
  now: Date;
};

export function OrdersFeed({ orders, freshIds, filter, onFilterChange, onStatusChange, now }: Props) {
  const [savingId, setSavingId] = useState<string | null>(null);
  const shown = (filter === "all" ? orders : orders.filter((o) => o.status === filter)).slice(0, 50);

  async function change(id: string, status: OrderStatus) {
    setSavingId(id);
    try {
      await onStatusChange(id, status);
    } finally {
      setSavingId(null);
    }
  }

  const filters: Array<OrderStatus | "all"> = ["all", ...ORDER_STATUSES];
  return (
    <Panel title="الطلبات المباشرة" className="xl:col-span-2">
      <div className="-mx-1 mb-4 flex gap-1.5 overflow-x-auto px-1 pb-1" role="group" aria-label="تصفية حسب الحالة">
        {filters.map((key) => {
          const count = key === "all" ? orders.length : orders.filter((o) => o.status === key).length;
          return (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => onFilterChange(key)} className={cn("shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors", filter === key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground")}>
              {key === "all" ? "الكل" : STATUS_LABELS[key]} <span className="tabular-nums opacity-70">{count}</span>
            </button>
          );
        })}
      </div>
      {shown.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-12 text-center">
          <span className="grid size-12 place-items-center rounded-2xl bg-muted text-muted-foreground"><Inbox size={22} /></span>
          <p className="text-sm font-medium text-card-foreground">لا توجد طلبات {filter === "all" ? "بعد" : "بهذه الحالة"}</p>
          <p className="text-xs text-muted-foreground">ستظهر الطلبات الجديدة هنا فور وصولها دون تحديث الصفحة.</p>
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {shown.map((order) => (
            <li key={order.id} data-testid="live-order" className={cn("grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-2 py-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto_auto]", freshIds.includes(order.id) && "animate-row-flash")}>
              <div className="min-w-0">
                <p className="flex min-w-0 items-center gap-2 text-sm font-semibold text-card-foreground">
                  <span className="truncate">{order.customer}</span>
                  {freshIds.includes(order.id) && <span className="shrink-0 rounded-full bg-live px-1.5 py-0.5 text-[10px] font-bold text-dashboard-ink">جديد</span>}
                </p>
                <p className="truncate text-xs text-muted-foreground"><span dir="ltr">{order.id}</span> · {order.area} · {formatDistanceToNowStrict(new Date(order.createdAt), { locale: ar, addSuffix: true })}</p>
              </div>
              <div className="hidden min-w-0 text-xs text-muted-foreground sm:block">
                <p className="truncate">{order.itemsCount} منتج · {PAYMENT_LABELS[order.paymentMethod]}</p>
                <p className="truncate" dir="ltr" style={{ textAlign: "end" }}>{order.phone}</p>
              </div>
              <p className="text-sm font-bold tabular-nums text-card-foreground sm:order-none">{formatKWD(order.total)}</p>
              <div className="col-span-2 sm:col-span-1">
                <Select value={order.status} disabled={savingId === order.id} onValueChange={(v) => void change(order.id, v as OrderStatus)}>
                  <SelectTrigger aria-label={`حالة الطلب ${order.id}`} className={cn("h-8 w-full rounded-full border-0 px-3 text-xs font-medium ring-1 sm:w-[132px]", STATUS_TONES[order.status])}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ORDER_STATUSES.map((s) => <SelectItem key={s} value={s}>{STATUS_LABELS[s]}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <OrderDetails order={order} />
            </li>
          ))}
        </ul>
      )}
      {orders.length > 0 && <p className="mt-3 text-xs text-muted-foreground">آخر تحديث للقائمة {formatDistanceToNowStrict(now, { locale: ar, addSuffix: true })}</p>}
    </Panel>
  );
}

function OrderDetails({ order }: { order: DashboardOrder }) {
  const { block, street, house, notes } = order.address;
  const addressParts = [
    order.area,
    block && `قطعة ${block}`,
    street && `شارع ${street}`,
    house && `منزل ${house}`,
  ].filter(Boolean);
  return (
    <div className="col-span-full">
        <div data-testid="order-details" className="grid gap-3 rounded-xl bg-muted/50 p-3 text-xs sm:grid-cols-2">
          <div className="grid content-start gap-1.5 text-card-foreground">
            <p className="flex items-center gap-1.5"><CalendarClock size={13} className="shrink-0 text-muted-foreground" /><span>{ORDER_TIME.format(new Date(order.createdAt))}</span></p>
            <p className="flex items-center gap-1.5"><Phone size={13} className="shrink-0 text-muted-foreground" /><span dir="ltr">{order.phone}</span></p>
            <p className="flex items-center gap-1.5"><CreditCard size={13} className="shrink-0 text-muted-foreground" /><span>{PAYMENT_LABELS[order.paymentMethod]}</span></p>
            <p className="flex items-start gap-1.5"><MapPin size={13} className="mt-0.5 shrink-0 text-muted-foreground" /><span>{addressParts.join("، ")}</span></p>
            {notes && <p className="flex items-start gap-1.5"><StickyNote size={13} className="mt-0.5 shrink-0 text-muted-foreground" /><span>{notes}</span></p>}
          </div>
          <ul className="grid gap-1">
            {order.items.map((item) => (
              <li key={item.productId} className="flex items-baseline justify-between gap-2">
                <span className="min-w-0 truncate">{item.nameAr} × {item.qty}</span>
                <span className="shrink-0 tabular-nums text-muted-foreground">{formatKWD(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <p className="flex items-baseline justify-between gap-2 border-t border-border pt-2 font-semibold text-card-foreground sm:col-span-2">
            <span>الإجمالي ({order.itemsCount} منتج)</span>
            <span className="tabular-nums">{formatKWD(order.total)}</span>
          </p>
        </div>
    </div>
  );
}
