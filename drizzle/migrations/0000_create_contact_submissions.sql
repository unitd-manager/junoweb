CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  kind text NOT NULL DEFAULT 'enquiry' CHECK (kind IN ('enquiry','waitlist')),
  name text NOT NULL CHECK (char_length(name) <= 100),
  business_name text CHECK (char_length(business_name) <= 150),
  phone text NOT NULL CHECK (char_length(phone) <= 25),
  business_type text NOT NULL CHECK (char_length(business_type) <= 60),
  product text NOT NULL CHECK (char_length(product) <= 80),
  message text CHECK (char_length(message) <= 1500)
);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_submissions_created_at_idx ON public.contact_submissions (created_at DESC);