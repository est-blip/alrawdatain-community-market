import { describe, expect, it } from 'vitest';
import { calculateOrder, checkoutSchema } from '@/lib/order-validation';
describe('Imported checkout rules', () => {
  it('offers free delivery throughout Kuwait without a minimum order value', () => {
    expect(calculateOrder([{productId: 'official-50925', qty: 1}]).total).toBe(0.75);
  });
  it('offers free shipping for orders of at least 20 KWD', () => {
    expect(calculateOrder([{productId: 'official-55403', qty: 5}]).total).toBe(20);
  });
  it('rejects unknown products and nonpositive quantities', () => {
    expect(() => calculateOrder([{productId: 'missing', qty: 1}])).toThrow();
    expect(() => calculateOrder([{productId: 'official-50925', qty: 0}])).toThrow();
  });
  it('requires valid contact, address, and basket information', () => {
    expect(checkoutSchema.safeParse({ customer: '', phone: 'bad', items: [] }).success).toBe(false);
  });
});
