export type Customer = {
  id: string;
  name: string;
  phone: string;
  area: string;
  ordersCount: number;
  totalSpent: number;
  since: string;
};

export const CUSTOMERS: Customer[] = [
  { id: "C-001", name: "أحمد الفهد", phone: "+965 9876 5432", area: "السالمية", ordersCount: 12, totalSpent: 148.5, since: "2024-03" },
  { id: "C-002", name: "منى العتيبي", phone: "+965 6655 2211", area: "الجابرية", ordersCount: 8, totalSpent: 72.4, since: "2024-06" },
  { id: "C-003", name: "سعود المطيري", phone: "+965 9911 3344", area: "حولي", ordersCount: 22, totalSpent: 315.75, since: "2023-11" },
  { id: "C-004", name: "فاطمة الرشيد", phone: "+965 5544 1122", area: "الفروانية", ordersCount: 4, totalSpent: 21.3, since: "2025-01" },
  { id: "C-005", name: "خالد الشمري", phone: "+965 6600 7788", area: "الأحمدي", ordersCount: 15, totalSpent: 210.0, since: "2024-01" },
  { id: "C-006", name: "ريم القلاف", phone: "+965 9800 1122", area: "بيان", ordersCount: 6, totalSpent: 48.0, since: "2024-09" },
  { id: "C-007", name: "عبدالله السالم", phone: "+965 5533 9988", area: "الجهراء", ordersCount: 3, totalSpent: 18.75, since: "2025-05" },
  { id: "C-008", name: "نورة الصالح", phone: "+965 6677 4433", area: "المنقف", ordersCount: 9, totalSpent: 96.6, since: "2024-04" },
];
