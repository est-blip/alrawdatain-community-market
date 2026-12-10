import { z } from 'zod';
import { PRODUCTS } from '@/data/products';

export const checkoutSchema = z.object({
  id: z.string().uuid(),
  customer: z.string().trim().min(1).max(120),
  phone: z.string().trim().min(8).max(25).regex(/^[+\d\s()-]+$/),
  area: z.string().trim().min(1).max(100),
  paymentMethod: z.enum(['knet', 'cod']),
  address: z.object({ block: z.string().trim().min(1).max(100), street: z.string().trim().min(1).max(150), house: z.string().trim().min(1).max(100), notes: z.string().trim().max(1000) }),
  items: z.array(z.object({ productId: z.string().max(80), qty: z.number().int().min(1).max(100) })).min(1).max(100),
});

export function calculateOrder(items: Array<{productId: string; qty: number}>) {
  const lines = items.map(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (!product || !Number.isInteger(item.qty) || item.qty < 1 || item.qty > 100) throw new Error('منتج أو كمية غير صالحة');
    return { productId: product.id, nameAr: product.nameAr, qty: item.qty, price: product.price };
  });
  const subtotal = lines.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 20 ? 0 : 1.5;
  return { lines, total: Math.round((subtotal + shipping) * 1000) / 1000, itemsCount: lines.reduce((sum, item) => sum + item.qty, 0) };
}
