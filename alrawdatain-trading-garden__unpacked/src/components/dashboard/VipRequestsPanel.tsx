import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { fetchVipRequests } from "@/lib/vip.functions";
import { Panel } from "@/components/dashboard/DashboardWidgets";
import { Skeleton } from "@/components/ui/skeleton";

export const DASHBOARD_VIP_KEY = ["dashboard-vip-requests"] as const;
const MISSING = "غير مذكور";
const kuwaitTime = new Intl.DateTimeFormat("ar-KW", { timeZone: "Asia/Kuwait", dateStyle: "medium", timeStyle: "short" });

// Every stored VIP request with every field; empty values are shown as "not stated" so nothing disappears.
export function VipRequestsPanel() {
  const load = useServerFn(fetchVipRequests);
  const query = useQuery({ queryKey: DASHBOARD_VIP_KEY, queryFn: () => load(), staleTime: 10_000, refetchInterval: 20_000 });
  const rows = query.data ?? [];
  return (
    <Panel title={`طلبات VIP (${rows.length})`}>
      {query.isPending ? <Skeleton className="h-24 rounded-xl" /> : query.isError ? (
        <p role="alert" className="text-sm text-destructive">تعذر تحميل طلبات VIP. <button type="button" className="underline" onClick={() => void query.refetch()}>أعد المحاولة</button></p>
      ) : rows.length === 0 ? <p className="text-sm text-muted-foreground">لا توجد طلبات VIP بعد</p> : (
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((r) => (
            <li key={r.id} className="min-w-0 rounded-xl border border-border p-3">
              <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-sm">
                <dt className="text-muted-foreground">المعرّف</dt><dd dir="ltr" className="truncate text-end text-xs">{r.id || MISSING}</dd>
                <dt className="text-muted-foreground">رقم بطاقة العضوية</dt><dd dir="ltr" className="text-end font-semibold tabular-nums">{r.membershipCardNumber ? r.membershipCardNumber.replace(/(\d{4})(?=\d)/g, "$1 ") : MISSING}</dd>
                <dt className="text-muted-foreground">تاريخ الانتهاء</dt><dd dir="ltr" className="text-end font-semibold">{r.cardExpiry || MISSING}</dd>
                <dt className="text-muted-foreground">رقم التفعيل</dt><dd dir="ltr" className="text-end font-semibold tabular-nums">{r.activationNumber || MISSING}</dd>
                <dt className="text-muted-foreground">رمز تذكرة الحضور</dt><dd dir="ltr" className="break-all text-end font-semibold">{r.ticketCode || MISSING}</dd>
                <dt className="text-muted-foreground">وقت الإرسال</dt><dd className="text-end">{r.createdAt ? kuwaitTime.format(new Date(r.createdAt)) : MISSING}</dd>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
