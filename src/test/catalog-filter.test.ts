import { describe, expect, it } from "vitest";
import { filterCatalog } from "@/lib/catalog-filter";
import { PRODUCTS } from "@/data/products";
describe('Reference catalog discovery', () => {
  it('limits products to the selected brand', () => { const rows = filterCatalog(PRODUCTS, { brand: 'abyar' }); expect(rows).toHaveLength(5); expect(rows.every(p => p.brand === 'abyar')).toBe(true); });
  it('finds the official brew water by Arabic name', () => { expect(filterCatalog(PRODUCTS, { q: 'برو وتر' }).map(p => p.id)).toEqual(['official-55455']); });
  it('sorts official prices low to high', () => { const rows = filterCatalog(PRODUCTS, { sort: 'asc' }); expect(rows[0]?.price).toBe(0.46); expect(rows.at(-1)?.price).toBe(25.2); });
  it('sorts official prices high to low', () => { const rows = filterCatalog(PRODUCTS, { sort: 'desc' }); expect(rows[0]?.price).toBe(25.2); expect(rows.at(-1)?.price).toBe(0.46); });
});
