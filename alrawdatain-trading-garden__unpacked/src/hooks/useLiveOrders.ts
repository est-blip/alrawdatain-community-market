import { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { fetchDashboardOrders } from "@/lib/orders.functions";

export const DASHBOARD_ORDERS_KEY = ["dashboard-orders"] as const;
export type LiveStatus = "connecting" | "live" | "offline";
export type IncomingOrder = { id: string; customer: string; total: number; area: string };

export function useLiveOrders(onNewOrder?: (order: IncomingOrder) => void) {
  const load = useServerFn(fetchDashboardOrders);
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: DASHBOARD_ORDERS_KEY, queryFn: () => load(), staleTime: 15_000 });
  const [status, setStatus] = useState<LiveStatus>("connecting");
  const [lastEventAt, setLastEventAt] = useState<Date | null>(null);
  const [freshIds, setFreshIds] = useState<string[]>([]);
  const onNewRef = useRef(onNewOrder);

  useEffect(() => {
    onNewRef.current = onNewOrder;
  }, [onNewOrder]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let subscribedBefore = false;
    // One refetch per burst of changes.
    const refresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => void queryClient.invalidateQueries({ queryKey: DASHBOARD_ORDERS_KEY }), 350);
    };
    const channel = supabase
      .channel(`dashboard-orders-${Math.random().toString(36).slice(2)}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "orders" }, (payload) => {
        setLastEventAt(new Date());
        if (payload.eventType === "INSERT") {
          const row = payload.new as { id?: string; customer?: string; total?: number | string; area?: string };
          if (row.id) {
            const id = row.id;
            setFreshIds((ids) => [id, ...ids].slice(0, 20));
            onNewRef.current?.({ id, customer: row.customer ?? "", total: Number(row.total ?? 0), area: row.area ?? "" });
          }
        }
        refresh();
      })
      .subscribe((state) => {
        if (state === "SUBSCRIBED") {
          // Missed events are not replayed after a reconnect, so reload once.
          if (subscribedBefore) refresh();
          subscribedBefore = true;
          setStatus("live");
        } else if (state === "CHANNEL_ERROR" || state === "TIMED_OUT" || state === "CLOSED") {
          setStatus("offline");
        }
      });
    return () => {
      clearTimeout(timer);
      void supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return { orders: query.data ?? [], isPending: query.isPending, isError: query.isError, isFetching: query.isFetching, refetch: query.refetch, status, lastEventAt, freshIds };
}
