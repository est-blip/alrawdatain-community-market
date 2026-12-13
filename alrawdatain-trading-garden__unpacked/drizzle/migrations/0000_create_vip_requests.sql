CREATE TABLE public.vip_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact text NOT NULL,
  requested_date text NOT NULL,
  requested_number text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX vip_requests_created_at_idx ON public.vip_requests (created_at DESC);
GRANT SELECT, UPDATE, DELETE ON public.vip_requests TO authenticated;
GRANT ALL ON public.vip_requests TO service_role;
ALTER TABLE public.vip_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin reads vip requests" ON public.vip_requests FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admin updates vip requests" ON public.vip_requests FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admin deletes vip requests" ON public.vip_requests FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));