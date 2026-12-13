import { useState } from "react";
import { formatDistanceToNowStrict } from "date-fns";
import { ar } from "date-fns/locale";
import { Inbox } from "lucide-react";
import type { OrderStatus } from "@/data/orders";
import { formatKWD } from "@/data/products";
import { cn } from "@/lib/utils";
import type { DashboardOrder } from "@/lib/dashboard-stats";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ORDER_STATUSES, PAYMENT_LABELS, STATUS_LABELS, STATUS_TONES } from "./labels";
import { Panel } from "./DashboardWidgets";
import { Button } from "@/components/ui/button";
import { detailValue, storedDetailFields } from "@/lib/order-detail-fields";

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
  const shown = (filter === "all" ? orders : orders.filter((o) => o.status === filter));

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
            <Button key={key} type="button" variant="ghost" aria-pressed={filter === key} onClick={() => onFilterChange(key)} className={cn("h-auto shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors", filter === key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground")}>
              {key === "all" ? "الكل" : STATUS_LABELS[key]} <span className="tabular-nums opacity-70">{count}</span>
            </Button>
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
                  <span className="min-w-0 break-words">{order.customer}</span>
                  {freshIds.includes(order.id) && <span className="shrink-0 rounded-full bg-live px-1.5 py-0.5 text-[10px] font-bold text-dashboard-ink">جديد</span>}
                </p>
                <p className="break-words text-xs text-muted-foreground"><span dir="ltr">{order.id}</span> · {order.area} · {formatDistanceToNowStrict(new Date(order.createdAt), { locale: ar, addSuffix: true })}</p>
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
  const fields = [
    { key: "id", label: "رقم الطلب", value: order.id },
    { key: "customer", label: "اسم العميل", value: order.customer },
    { key: "phone", label: "رقم الهاتف", value: order.phone },
    { key: "area", label: "المنطقة", value: order.area },
    { key: "createdAt", label: "تاريخ ووقت الطلب (الكويت)", value: ORDER_TIME.format(new Date(order.createdAt)) },
    { key: "status", label: "حالة الطلب", value: STATUS_LABELS[order.status] ?? order.status },
    { key: "paymentMethod", label: "طريقة الدفع", value: PAYMENT_LABELS[order.paymentMethod] ?? order.paymentMethod },
    { key: "itemsCount", label: "عدد المنتجات", value: order.itemsCount },
    { key: "total", label: "الإجمالي", value: formatKWD(order.total) },
  ];
  const addressLabels: Record<string, string> = { block: "القطعة", street: "الشارع", house: "المنزل", notes: "ملاحظات التوصيل" };
  const itemLabels: Record<string, string> = { productId: "معرّف المنتج", nameAr: "اسم المنتج", qty: "الكمية", price: "سعر الوحدة" };
  return (
    <div data-testid="order-details" className="col-span-full min-w-0 space-y-4 border-t border-border py-3 text-xs text-card-foreground">
      <dl className="grid min-w-0 gap-x-5 gap-y-3 sm:grid-cols-2">
        {fields.map((field) => <DetailField key={field.key} label={field.label} value={field.value} />)}
      </dl>
      <section className="space-y-3 border-t border-border pt-3" aria-label="العنوان الكامل">
        <h3 className="font-semibold">العنوان الكامل</h3>
        <dl className="grid min-w-0 gap-x-5 gap-y-3 sm:grid-cols-2">
          {storedDetailFields(order.address, ["block", "street", "house", "notes"]).map((field) => <DetailField key={field.key} label={addressLabels[field.key] ?? field.key} value={field.value} />)}
        </dl>
      </section>
      <section className="space-y-3 border-t border-border pt-3" aria-label="المنتجات المطلوبة">
        <h3 className="font-semibold">المنتجات المطلوبة</h3>
        {order.items.length === 0 ? <p className="text-muted-foreground">لا توجد تفاصيل منتجات محفوظة</p> : (
          <ul className="divide-y divide-border">
            {order.items.map((item, index) => (
              <li key={`${item.productId}-${index}`} className="py-3 first:pt-0">
                <dl className="grid min-w-0 gap-x-5 gap-y-3 sm:grid-cols-2">
                  {storedDetailFields(item, ["productId", "nameAr", "qty", "price"]).map((field) => <DetailField key={field.key} label={itemLabels[field.key] ?? field.key} value={field.key === "price" && typeof field.value === "number" ? formatKWD(field.value) : field.value} />)}
                  <DetailField label="إجمالي المنتج" value={formatKWD(item.price * item.qty)} />
                </dl>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function DetailField({ label, value }: { label: string; value: unknown }) {
  return <div className="min-w-0 space-y-1"><dt className="text-muted-foreground">{label}</dt><dd className="whitespace-pre-wrap break-words font-medium [overflow-wrap:anywhere]"><bdi>{detailValue(value)}</bdi></dd></div>;
}
