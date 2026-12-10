import type { OrderStatus } from "@/data/orders";

export const STATUS_LABELS: Record<OrderStatus, string> = {
  new: "جديد",
  processing: "قيد التجهيز",
  delivered: "تم التوصيل",
  cancelled: "ملغي",
};

export const STATUS_TONES: Record<OrderStatus, string> = {
  new: "bg-live/15 text-dashboard-ink ring-live/40",
  processing: "bg-gold/20 text-gold-foreground ring-gold/40",
  delivered: "bg-teal/15 text-teal ring-teal/30",
  cancelled: "bg-destructive/10 text-destructive ring-destructive/30",
};

export const ORDER_STATUSES: OrderStatus[] = ["new", "processing", "delivered", "cancelled"];
