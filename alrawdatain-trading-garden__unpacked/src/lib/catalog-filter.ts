import type { Product } from "@/data/products";
export function filterCatalog(products: Product[], { brand, q = '', sort = '' }: { brand?: string; q?: string; sort?: string }) {
  const rows = products.filter(p => (!brand || p.brand === brand) && (!q || p.nameAr.includes(q)));
  if (sort === 'asc') rows.sort((a,b) => a.price-b.price);
  if (sort === 'desc') rows.sort((a,b) => b.price-a.price);
  if (sort === 'name') rows.sort((a,b) => a.nameAr.localeCompare(b.nameAr,'ar'));
  return rows;
}
