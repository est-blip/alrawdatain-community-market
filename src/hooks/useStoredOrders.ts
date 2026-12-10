import { useServerFn } from '@tanstack/react-start';
import { useQuery } from '@tanstack/react-query';
import { fetchOrders } from '@/lib/orders.functions';

export function useStoredOrders() {
  const fetch = useServerFn(fetchOrders);
  const query = useQuery({ queryKey: ['orders'], queryFn: () => fetch() });
  return { orders: query.data ?? [], hydrated: !query.isPending };
}
