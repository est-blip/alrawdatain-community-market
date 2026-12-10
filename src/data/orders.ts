export type OrderStatus = "new" | "processing" | "delivered" | "cancelled";

export type Order = {
  id: string;
  customer: string;
  phone: string;
  area: string;
  total: number;
  status: OrderStatus;
  itemsCount: number;
  createdAt: string; // ISO
  paymentMethod: "knet" | "cod";
  address?: { block?: string; street?: string; house?: string; notes?: string };
  items?: Array<{ productId: string; nameAr: string; qty: number; price: number }>;
};

export const ORDERS: Order[] = [
  { id: "ORD-10231", customer: "أحمد الفهد", phone: "+965 9876 5432", area: "السالمية", total: 12.6, status: "new", itemsCount: 3, createdAt: "2026-07-20T08:12:00Z", paymentMethod: "knet" },
  { id: "ORD-10230", customer: "منى العتيبي", phone: "+965 6655 2211", area: "الجابرية", total: 7.75, status: "processing", itemsCount: 2, createdAt: "2026-07-20T07:03:00Z", paymentMethod: "cod" },
  { id: "ORD-10229", customer: "سعود المطيري", phone: "+965 9911 3344", area: "حولي", total: 25.2, status: "processing", itemsCount: 5, createdAt: "2026-07-19T19:45:00Z", paymentMethod: "knet" },
  { id: "ORD-10228", customer: "فاطمة الرشيد", phone: "+965 5544 1122", area: "الفروانية", total: 3.15, status: "delivered", itemsCount: 1, createdAt: "2026-07-19T14:20:00Z", paymentMethod: "cod" },
  { id: "ORD-10227", customer: "خالد الشمري", phone: "+965 6600 7788", area: "الأحمدي", total: 18.75, status: "delivered", itemsCount: 4, createdAt: "2026-07-19T11:10:00Z", paymentMethod: "knet" },
  { id: "ORD-10226", customer: "ريم القلاف", phone: "+965 9800 1122", area: "بيان", total: 6.0, status: "delivered", itemsCount: 2, createdAt: "2026-07-18T18:00:00Z", paymentMethod: "knet" },
  { id: "ORD-10225", customer: "عبدالله السالم", phone: "+965 5533 9988", area: "الجهراء", total: 9.375, status: "cancelled", itemsCount: 2, createdAt: "2026-07-18T09:30:00Z", paymentMethod: "cod" },
  { id: "ORD-10224", customer: "نورة الصالح", phone: "+965 6677 4433", area: "المنقف", total: 14.4, status: "delivered", itemsCount: 3, createdAt: "2026-07-17T20:15:00Z", paymentMethod: "knet" },
];

// Last 7 days sales for chart
export const SALES_LAST_7_DAYS = [
  { day: "الأحد", total: 210 },
  { day: "الاثنين", total: 340 },
  { day: "الثلاثاء", total: 285 },
  { day: "الأربعاء", total: 420 },
  { day: "الخميس", total: 510 },
  { day: "الجمعة", total: 380 },
  { day: "السبت", total: 465 },
];
