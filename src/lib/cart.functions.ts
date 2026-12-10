import { createServerFn } from '@tanstack/react-start';
import { getCookie, setCookie } from '@tanstack/react-start/server';
import { z } from 'zod';

const cartSchema = z.array(z.object({ productId: z.string().min(1).max(80), qty: z.number().int().min(1).max(100) })).max(100);

export const readCart = createServerFn({ method: 'GET' }).handler(async () => {
  const id = getCookie('rawdatain-cart');
  if (!id || !z.string().uuid().safeParse(id).success) return [];
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data, error } = await supabaseAdmin.from('guest_carts').select('items').eq('id', id).maybeSingle();
  if (error) throw new Error('تعذر تحميل السلة');
  const result = cartSchema.safeParse(data?.items ?? []);
  return result.success ? result.data : [];
});

export const writeCart = createServerFn({ method: 'POST' })
  .inputValidator(input => cartSchema.parse(input))
  .handler(async ({ data }) => {
    let id = getCookie('rawdatain-cart');
    if (!id || !z.string().uuid().safeParse(id).success) {
      id = crypto.randomUUID();
      setCookie('rawdatain-cart', id, { httpOnly: true, secure: true, sameSite: 'none', maxAge: 60 * 60 * 24 * 30, path: '/' });
    }
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { error } = await supabaseAdmin.from('guest_carts').upsert({ id, items: data, updated_at: new Date().toISOString() });
    if (error) throw new Error('تعذر حفظ السلة');
    return { saved: true };
  });
