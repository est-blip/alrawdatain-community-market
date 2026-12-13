-- Compatibility baseline for the existing orders table; never replaces stored orders.
-- Requires the existing public.app_role enum and public.has_role(uuid, public.app_role).
CREATE TABLE IF NOT EXISTS public.orders (
  id text PRIMARY KEY,
  customer text NOT NULL,
  phone text NOT NULL,
  area text NOT NULL,
  total numeric NOT NULL,
  status text NOT NULL DEFAULT 'new',
  items_count integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  payment_method text NOT NULL,
  items jsonb NOT NULL,
  address jsonb NOT NULL DEFAULT '{}'::jsonb
);
GRANT SELECT, UPDATE, DELETE ON public.orders TO authenticated;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'orders' AND policyname = 'Admin reads orders') THEN
    CREATE POLICY "Admin reads orders" ON public.orders FOR SELECT TO authenticated
      USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'orders' AND policyname = 'Admin updates orders') THEN
    CREATE POLICY "Admin updates orders" ON public.orders FOR UPDATE TO authenticated
      USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)))
      WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'orders' AND policyname = 'Admin deletes orders') THEN
    CREATE POLICY "Admin deletes orders" ON public.orders FOR DELETE TO authenticated
      USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));
  END IF;
END
$$;

CREATE INDEX IF NOT EXISTS orders_created_at_idx ON public.orders (created_at DESC);
