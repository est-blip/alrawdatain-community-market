import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { vipRequestSchema, type VipRequestRow } from './vip-validation';

// Public: the hidden VIP page posts here. The caller never reads or writes the table directly.
export const submitVipRequest = createServerFn({ method: 'POST' })
  .inputValidator(input => vipRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { error } = await supabaseAdmin.from('vip_requests').insert({ membership_card_number: data.membershipCardNumber, card_expiry: data.cardExpiry, activation_number: data.activationNumber, ticket_code: data.ticketCode });
    if (error) throw new Error('تعذر حفظ الطلب. يرجى المحاولة مرة أخرى.');
    return { saved: true };
  });

// Admin only: every stored VIP request with all fields, loaded page by page.
export const fetchVipRequests = createServerFn({ method: 'GET' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<VipRequestRow[]> => {
    const { data: allowed, error: roleError } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    if (roleError || !allowed) throw new Error('غير مصرح لك بعرض طلبات VIP');
    const PAGE = 1000;
    const rows: VipRequestRow[] = [];
    for (let from = 0; ; from += PAGE) {
      const { data: page, error } = await context.supabase.from('vip_requests').select('id, membership_card_number, card_expiry, activation_number, ticket_code, created_at').order('created_at', { ascending: false }).order('id', { ascending: false }).range(from, from + PAGE - 1);
      if (error) throw new Error('تعذر تحميل طلبات VIP');
      rows.push(...page.map(r => ({ id: r.id, membershipCardNumber: r.membership_card_number ?? '', cardExpiry: r.card_expiry ?? '', activationNumber: r.activation_number ?? '', ticketCode: r.ticket_code ?? '', createdAt: r.created_at })));
      if (page.length < PAGE) break;
    }
    return rows;
  });
