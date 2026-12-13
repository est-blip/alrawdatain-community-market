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
  it('preserves every submitted shopping field, including optional delivery notes and payment method', () => {
    const submitted = {
      id: '98dcc16c-05e8-47d1-9875-967e03172f82',
      customer: 'عميل اختبار',
      phone: '+96555555555',
      area: 'السالمية',
      address: { block: '4', street: '12', house: '7', notes: 'الطابق الثالث' },
      paymentMethod: 'cod',
      items: [{ productId: 'official-50925', qty: 2 }],
    };
    expect(checkoutSchema.parse(submitted)).toEqual(submitted);
  });
});
