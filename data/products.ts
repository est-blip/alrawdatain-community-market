export type Product = {
  id: string;
  nameAr: string;
  brand: string;
  price: number;
  compareAt?: number;
  image?: string;
  featured?: boolean;
  size?: string;
  sourceUrl?: string;
};

export const PRODUCTS: Product[] = [
  { id: "official-55403", nameAr: "مياه معدنية طبيعية غازية نكهة المستكة 250 مل", brand: "rawdatain", price: 4.0, size: "24 عبوة · 250 مل" },
  { id: "official-55405", nameAr: "مياه معدنية طبيعية غازية نكهة الباشن فروت 250 مل", brand: "rawdatain", price: 4.0, size: "24 عبوة · 250 مل" },
  { id: "official-55256", nameAr: "روضتين قهوة باردة 250 مل (باكيت × 6 عبوة)", brand: "rawdatain", price: 6.3 },
  { id: "official-55255", nameAr: "روضتين قهوة باردة 250 مل (كرتون × 24 عبوة)", brand: "rawdatain", price: 25.2 },
  { id: "official-54457", nameAr: "بلوم تفاح - عصير غازي 250 مل شد 24", brand: "bloom", price: 6.0, size: "24 عبوة · 250 مل" },
  { id: "official-50978", nameAr: "مياه أبيار 500 مل كرتون شد 24", brand: "abyar", price: 0.7, size: "24 عبوة · 500 مل" },
  { id: "official-50977", nameAr: "مياه أبيار حجم 5 جالون", brand: "abyar", price: 0.95, size: "عبوة واحدة · 5 جالون" },
  { id: "official-50975", nameAr: "أبيار مياه شرب نقية 4 جالون", brand: "abyar", price: 0.9, size: "عبوة واحدة · 4 جالون" },
  { id: "official-50968", nameAr: "مياه الروضتين بنكهة اللقاح 200 مل شد 12", brand: "rawdatain", price: 1.1, size: "200 مل" },
  { id: "official-50960", nameAr: "وطني مياه شرب قلوية 19 لتر", brand: "watani", price: 0.95, size: "عبوة واحدة · 19 لتر" },
  { id: "official-50916", nameAr: "مياه معدنية علامة الروضتين 1.5 لتر شد 12", brand: "rawdatain", price: 0.85, size: "12 عبوة · 1.5 لتر" },
  { id: "official-55455", nameAr: "روضتين برو وتر - مياه تحضير القهوة 1.5 لتر × 12", brand: "rawdatain", price: 3.0, featured: true, size: "12 عبوة · 1.5 لتر" },
];

export const TOTAL_PRODUCTS = PRODUCTS.length;
export function formatKWD(n: number) { return n.toFixed(3) + " د.ك"; }