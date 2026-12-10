export type Brand = {
  slug: "rawdatain" | "abyar" | "watani" | "bloom" | "bared";
  nameAr: string;
  nameEn: string;
  tagline: string;
};

export const BRANDS: Brand[] = [
  { slug: "rawdatain", nameAr: "الروضتين", nameEn: "AlRawdatain", tagline: "المياه المعدنية الطبيعية" },
  { slug: "abyar", nameAr: "أبيار", nameEn: "Abyar", tagline: "مياه شرب نقية للاستخدام اليومي" },
  { slug: "watani", nameAr: "وطني", nameEn: "Watani", tagline: "مياه وطنية للعائلة" },
  { slug: "bloom", nameAr: "بلوم", nameEn: "Bloom", tagline: "مياه فاخرة للضيافة" },
  { slug: "bared", nameAr: "مشروب بارد", nameEn: "Bared", tagline: "قهوة باردة معلبة" },
];
