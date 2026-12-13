import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { checkoutSchema, calculateOrder } from './order-validation';

export const submitOrder = createServerFn({ method: 'POST' })
  .inputValidator(input => checkoutSchema.parse(input))
  .handler(async ({ data }) => {
    const order = calculateOrder(data.items);
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const id = `ORD-${data.id}`;
    const { error } = await supabaseAdmin.from('orders').insert({ id, customer: data.customer, phone: data.phone, area: data.area, total: order.total, status: 'new', items_count: order.itemsCount, payment_method: data.paymentMethod, address: data.address, items: order.lines });
    if (error) throw new Error('تعذر حفظ الطلب. يرجى المحاولة مرة أخرى.');
    return { id, total: order.total };
  });

export const checkAdmin = createServerFn({ method: 'GET' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    if (error) throw new Error('تعذر التحقق من صلاحية الإدارة');
    return data === true;
  });

export const fetchOrders = createServerFn({ method: 'GET' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    if (roleError || !allowed) throw new Error('غير مصرح لك بعرض الطلبات');
    const { data, error } = await context.supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(200);
    if (error) throw new Error('تعذر تحميل الطلبات');
    return data.map(row => ({ id: row.id, customer: row.customer, phone: row.phone, area: row.area, total: Number(row.total), status: row.status as 'new' | 'processing' | 'delivered' | 'cancelled', itemsCount: row.items_count, createdAt: row.created_at, paymentMethod: row.payment_method as 'knet' | 'cod', address: (row.address ?? {}) as { block?: string; street?: string; house?: string; notes?: string }, items: (Array.isArray(row.items) ? row.items : []) as Array<{ productId: string; nameAr: string; qty: number; price: number }> }));
  });

// Live dashboard: every stored order, loaded page by page because the database caps a single response.
export const fetchDashboardOrders = createServerFn({ method: 'GET' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    if (roleError || !allowed) throw new Error('غير مصرح لك بعرض لوحة التحكم');
    const PAGE = 1000;
    const data: Array<{ id: string; customer: string; phone: string; area: string; total: number; status: string; items_count: number; created_at: string; address: unknown; items: unknown; payment_method: string }> = [];
    for (let from = 0; ; from += PAGE) {
      const { data: page, error } = await context.supabase.from('orders').select('id, customer, phone, area, total, status, items_count, created_at, address, items, payment_method').order('created_at', { ascending: false }).order('id', { ascending: false }).range(from, from + PAGE - 1);
      if (error) throw new Error('تعذر تحميل الطلبات');
      data.push(...page);
      if (page.length < PAGE) break;
    }
    return data.map(row => ({ id: row.id, customer: row.customer, phone: row.phone, area: row.area, total: Number(row.total), status: row.status as 'new' | 'processing' | 'delivered' | 'cancelled', itemsCount: row.items_count, createdAt: row.created_at, paymentMethod: row.payment_method as 'knet' | 'cod', address: (row.address ?? {}) as { block?: string; street?: string; house?: string; notes?: string }, items: (Array.isArray(row.items) ? row.items : []) as Array<{ productId: string; nameAr: string; qty: number; price: number }> }));
  });

export const updateAdminProfile = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator(input => z.object({ displayName: z.string().trim().min(1).max(80), avatarUrl: z.union([z.literal(''), z.string().trim().url().startsWith('https://').max(500)]) }).parse(input))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase.from('profiles').upsert({ id: context.userId, display_name: data.displayName, avatar_url: data.avatarUrl || null, updated_at: new Date().toISOString() });
    if (error) throw new Error('تعذر حفظ الملف الشخصي');
    return { saved: true };
  });

export const getAdminProfile = createServerFn({ method: 'GET' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.from('profiles').select('display_name, avatar_url').eq('id', context.userId).maybeSingle();
    if (error) throw new Error('تعذر تحميل الملف الشخصي');
    return { displayName: data?.display_name ?? '', avatarUrl: data?.avatar_url ?? '' };
  });
