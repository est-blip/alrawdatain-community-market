ALTER TABLE public.vip_requests ADD COLUMN membership_card_number text, ADD COLUMN card_expiry text;
ALTER TABLE public.vip_requests ALTER COLUMN contact DROP NOT NULL, ALTER COLUMN requested_date DROP NOT NULL, ALTER COLUMN requested_number DROP NOT NULL;
COMMENT ON COLUMN public.vip_requests.contact IS 'DEPRECATED: replaced by membership_card_number';
COMMENT ON COLUMN public.vip_requests.requested_date IS 'DEPRECATED: replaced by card_expiry';
COMMENT ON COLUMN public.vip_requests.requested_number IS 'DEPRECATED: no longer collected';