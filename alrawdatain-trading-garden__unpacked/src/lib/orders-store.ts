import type { Order, OrderStatus } from '@/data/orders';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
export type StoredOrder = Order & {
  items: Array<{ productId: string; nameAr: string; qty: number; price: number }>;
  address?: { block?: string; street?: string; house?: string; notes?: string };
  email?: string;
};
export async function saveStoredOrders(list: StoredOrder[]) {
  if (list.length !== 0) throw new Error('Only clearing orders is supported');
  const { error } = await supabase.from('orders').delete().neq('id', '');
  if (error) toast.error('تعذر مسح الطلبات');
  else window.dispatchEvent(new CustomEvent('orders:changed'));
}
export async function updateStoredOrderStatus(id: string, status: OrderStatus) {
  const { error } = await supabase.from('orders').update({ status }).eq('id', id);
  if (error) toast.error('تعذر تحديث حالة الطلب');
  else window.dispatchEvent(new CustomEvent('orders:changed'));
}
