-- ============================================================
-- Aura Timepiece Studio — Supabase PostgreSQL Schema, RLS & RPC
-- Run this complete script in your Supabase SQL Editor.
-- ============================================================

-- 1. TABLES
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  price NUMERIC NOT NULL CHECK (price >= 0),
  original_price NUMERIC NOT NULL DEFAULT 0 CHECK (original_price >= 0),
  image TEXT NOT NULL,
  case_diameter TEXT NOT NULL DEFAULT '',
  strap_material TEXT NOT NULL DEFAULT '',
  glass TEXT NOT NULL DEFAULT '',
  movement TEXT NOT NULL DEFAULT '',
  water_resistance TEXT NOT NULL DEFAULT '',
  warranty TEXT NOT NULL DEFAULT '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
  stock_status TEXT NOT NULL DEFAULT 'In Stock',
  stock_count INTEGER NOT NULL DEFAULT 0 CHECK (stock_count >= 0),
  rating NUMERIC(2, 1) NOT NULL DEFAULT 5.0,
  review_count INTEGER NOT NULL DEFAULT 0,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  description TEXT NOT NULL DEFAULT '',
  description_bn TEXT NOT NULL DEFAULT '',
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY,
  order_code TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  watch_id TEXT REFERENCES public.products(id) ON DELETE SET NULL,
  watch_model TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity >= 1),
  delivery_area TEXT NOT NULL DEFAULT 'Inside City',
  courier_name TEXT NOT NULL DEFAULT 'অরা এক্সপ্রেস সিটি রাইডার',
  shipping_fee NUMERIC NOT NULL DEFAULT 60 CHECK (shipping_fee >= 0),
  subtotal NUMERIC NOT NULL DEFAULT 0 CHECK (subtotal >= 0),
  discount NUMERIC NOT NULL DEFAULT 0 CHECK (discount >= 0),
  coupon_code TEXT,
  grand_total NUMERIC NOT NULL DEFAULT 0 CHECK (grand_total >= 0),
  payment_method TEXT NOT NULL DEFAULT 'ক্যাশ অন ডেলিভারি (COD)',
  warranty_serial TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Order Placed' CHECK (
    status IN ('Order Placed', 'Verified', 'Packed', 'Out for Delivery', 'Delivered')
  ),
  stock_deducted BOOLEAN NOT NULL DEFAULT false,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS stock_deducted BOOLEAN NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS idx_orders_order_code ON public.orders (order_code);
CREATE INDEX IF NOT EXISTS idx_orders_phone ON public.orders (phone);

CREATE TABLE IF NOT EXISTS public.reviews (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT 'ঢাকা, বাংলাদেশ',
  watch_model TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL,
  review_date TEXT NOT NULL DEFAULT 'এইমাত্র',
  verified BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  store_title TEXT NOT NULL DEFAULT 'Aura Timepiece Studio',
  seo_title TEXT NOT NULL,
  seo_description TEXT NOT NULL,
  seo_keywords TEXT NOT NULL,
  announcement_text TEXT NOT NULL DEFAULT 'সারা দেশে ক্যাশ অন ডেলিভারি ও প্যাকেট খুলে চেক করার সুবিধা · ২ বছরের অফিসিয়াল ওয়ারেন্টি · হটলাইন: 01861321806',
  hero_headline TEXT NOT NULL DEFAULT 'সময়ের অমর আভিজাত্য ও নিখুঁত কারুকার্য — ১০০% অরিজিনাল লাক্সারি টাইমপিস',
  hero_subheadline TEXT NOT NULL DEFAULT 'খাঁটি স্যাফায়ার ক্রিস্টাল গ্লাস, সার্জিক্যাল-গ্রেড ৩১৬L স্টেইনলেস স্টিল এবং সার্টিফাইড সুইস ও জাপানিজ মেকানিক্যাল মুভমেন্টের রাজকীয় ঘড়ি। আমাদের ২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি, এক্সপ্রেস হোম ডেলিভারি এবং সমগ্র বাংলাদেশে প্যাকেট খুলে চেক করে ক্যাশ অন ডেলিভারি সুবিধা।',
  hotline_phone TEXT NOT NULL DEFAULT '+8801861321806',
  whatsapp_number TEXT NOT NULL DEFAULT '+8801861321806',
  contact_email TEXT NOT NULL DEFAULT 'tanjimislam20267@gmail.com',
  inside_city_fee NUMERIC NOT NULL DEFAULT 60 CHECK (inside_city_fee >= 0),
  outside_city_fee NUMERIC NOT NULL DEFAULT 120 CHECK (outside_city_fee >= 0),
  active_promo_code TEXT NOT NULL DEFAULT 'AURA10',
  promo_discount_percent NUMERIC NOT NULL DEFAULT 10 CHECK (promo_discount_percent >= 0 AND promo_discount_percent <= 90),
  active_theme TEXT NOT NULL DEFAULT '#1',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Ensure columns exist if site_settings table was already created previously
ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS store_title TEXT NOT NULL DEFAULT 'Aura Timepiece Studio',
  ADD COLUMN IF NOT EXISTS announcement_text TEXT NOT NULL DEFAULT 'সারা দেশে ক্যাশ অন ডেলিভারি ও প্যাকেট খুলে চেক করার সুবিধা · ২ বছরের অফিসিয়াল ওয়ারেন্টি · হটলাইন: 01861321806',
  ADD COLUMN IF NOT EXISTS hero_headline TEXT NOT NULL DEFAULT 'সময়ের অমর আভিজাত্য ও নিখুঁত কারুকার্য — ১০০% অরিজিনাল লাক্সারি টাইমপিস',
  ADD COLUMN IF NOT EXISTS hero_subheadline TEXT NOT NULL DEFAULT 'খাঁটি স্যাফায়ার ক্রিস্টাল গ্লাস, সার্জিক্যাল-গ্রেড ৩১৬L স্টেইনলেস স্টিল এবং সার্টিফাইড সুইস ও জাপানিজ মেকানিক্যাল মুভমেন্টের রাজকীয় ঘড়ি। আমাদের ২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি, এক্সপ্রেস হোম ডেলিভারি এবং সমগ্র বাংলাদেশে প্যাকেট খুলে চেক করে ক্যাশ অন ডেলিভারি সুবিধা।',
  ADD COLUMN IF NOT EXISTS hotline_phone TEXT NOT NULL DEFAULT '+8801861321806',
  ADD COLUMN IF NOT EXISTS whatsapp_number TEXT NOT NULL DEFAULT '+8801861321806',
  ADD COLUMN IF NOT EXISTS contact_email TEXT NOT NULL DEFAULT 'tanjimislam20267@gmail.com',
  ADD COLUMN IF NOT EXISTS inside_city_fee NUMERIC NOT NULL DEFAULT 60,
  ADD COLUMN IF NOT EXISTS outside_city_fee NUMERIC NOT NULL DEFAULT 120,
  ADD COLUMN IF NOT EXISTS active_promo_code TEXT NOT NULL DEFAULT 'AURA10',
  ADD COLUMN IF NOT EXISTS promo_discount_percent NUMERIC NOT NULL DEFAULT 10,
  ADD COLUMN IF NOT EXISTS active_theme TEXT NOT NULL DEFAULT '#1';

-- Multiple Promo Codes table
CREATE TABLE IF NOT EXISTS public.promo_codes (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  discount_type TEXT NOT NULL DEFAULT 'percent' CHECK (discount_type IN ('percent', 'fixed')),
  discount_value NUMERIC NOT NULL DEFAULT 0 CHECK (discount_value >= 0),
  min_order_amount NUMERIC NOT NULL DEFAULT 0 CHECK (min_order_amount >= 0),
  usage_limit INTEGER CHECK (usage_limit IS NULL OR usage_limit >= 1),
  used_count INTEGER NOT NULL DEFAULT 0 CHECK (used_count >= 0),
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_promo_codes_code ON public.promo_codes (UPPER(code));

-- Customer Product Touch & Repeat-Visit Analytics table
CREATE TABLE IF NOT EXISTS public.product_interactions (
  id TEXT PRIMARY KEY,
  watch_id TEXT NOT NULL,
  watch_title TEXT NOT NULL,
  visitor_id TEXT NOT NULL,
  event_type TEXT NOT NULL CHECK (event_type IN ('touch', 'revisit')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_product_interactions_watch ON public.product_interactions (watch_id, visitor_id);
CREATE INDEX IF NOT EXISTS idx_product_interactions_created ON public.product_interactions (created_at DESC);

-- 2. GRANT PRIVILEGES & ENABLE ROW LEVEL SECURITY (RLS)
-- ------------------------------------------------------------

GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Table-level SQL privileges (required before RLS policies evaluate)
REVOKE ALL ON TABLE public.products FROM anon, authenticated;
GRANT SELECT ON TABLE public.products TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.products TO authenticated;

REVOKE ALL ON TABLE public.reviews FROM anon, authenticated;
GRANT SELECT, INSERT ON TABLE public.reviews TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.reviews TO authenticated;

REVOKE ALL ON TABLE public.site_settings FROM anon, authenticated;
GRANT SELECT ON TABLE public.site_settings TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.site_settings TO authenticated;

-- Public visitors can ONLY INSERT orders (no public SELECT/UPDATE/DELETE to protect PII)
REVOKE ALL ON TABLE public.orders FROM anon, authenticated;
GRANT INSERT ON TABLE public.orders TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.orders TO authenticated;

-- Promo codes: public read on active codes (validation RPC also available); Admin full CRUD
REVOKE ALL ON TABLE public.promo_codes FROM anon, authenticated;
GRANT SELECT ON TABLE public.promo_codes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.promo_codes TO authenticated;

-- Product interactions: public visitors can INSERT touch/revisit telemetry; Admin reads & resets logs
REVOKE ALL ON TABLE public.product_interactions FROM anon, authenticated;
GRANT INSERT ON TABLE public.product_interactions TO anon;
GRANT SELECT, INSERT, DELETE ON TABLE public.product_interactions TO authenticated;

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promo_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_interactions ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running script
DROP POLICY IF EXISTS "Public read products" ON public.products;
DROP POLICY IF EXISTS "Admin insert products" ON public.products;
DROP POLICY IF EXISTS "Admin update products" ON public.products;
DROP POLICY IF EXISTS "Admin delete products" ON public.products;

DROP POLICY IF EXISTS "Public insert orders" ON public.orders;
DROP POLICY IF EXISTS "Admin read orders" ON public.orders;
DROP POLICY IF EXISTS "Admin update orders" ON public.orders;
DROP POLICY IF EXISTS "Admin delete orders" ON public.orders;

DROP POLICY IF EXISTS "Public read reviews" ON public.reviews;
DROP POLICY IF EXISTS "Public insert reviews" ON public.reviews;
DROP POLICY IF EXISTS "Admin update reviews" ON public.reviews;
DROP POLICY IF EXISTS "Admin delete reviews" ON public.reviews;

DROP POLICY IF EXISTS "Public read site settings" ON public.site_settings;
DROP POLICY IF EXISTS "Admin insert site settings" ON public.site_settings;
DROP POLICY IF EXISTS "Admin update site settings" ON public.site_settings;
DROP POLICY IF EXISTS "Admin delete site settings" ON public.site_settings;

DROP POLICY IF EXISTS "Public read active promo codes" ON public.promo_codes;
DROP POLICY IF EXISTS "Admin manage promo codes" ON public.promo_codes;
DROP POLICY IF EXISTS "Admin insert promo codes" ON public.promo_codes;
DROP POLICY IF EXISTS "Admin update promo codes" ON public.promo_codes;
DROP POLICY IF EXISTS "Admin delete promo codes" ON public.promo_codes;

DROP POLICY IF EXISTS "Public insert product interactions" ON public.product_interactions;
DROP POLICY IF EXISTS "Admin read product interactions" ON public.product_interactions;
DROP POLICY IF EXISTS "Admin delete product interactions" ON public.product_interactions;

-- Note: Create your Admin account in Supabase Dashboard -> Authentication -> Users
-- and disable public Signups under Authentication -> Providers -> Email so only
-- authorized admins hold 'authenticated' sessions.

-- PRODUCTS POLICIES: Public READ; Admin INSERT/UPDATE/DELETE
CREATE POLICY "Public read products"
  ON public.products
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admin insert products"
  ON public.products
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin update products"
  ON public.products
  FOR UPDATE
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin delete products"
  ON public.products
  FOR DELETE
  TO authenticated
  USING (auth.role() = 'authenticated');

-- REVIEWS POLICIES: Public READ & INSERT; Admin UPDATE/DELETE
CREATE POLICY "Public read reviews"
  ON public.reviews
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public insert reviews"
  ON public.reviews
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(trim(id)) > 0
    AND char_length(trim(name)) > 0
    AND char_length(trim(watch_model)) > 0
    AND char_length(trim(comment)) > 0
    AND rating BETWEEN 1 AND 5
    AND (verified = false OR auth.role() = 'authenticated')
  );

CREATE POLICY "Admin update reviews"
  ON public.reviews
  FOR UPDATE
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin delete reviews"
  ON public.reviews
  FOR DELETE
  TO authenticated
  USING (auth.role() = 'authenticated');

-- SITE_SETTINGS POLICIES: Public READ; Admin INSERT/UPDATE/DELETE
CREATE POLICY "Public read site settings"
  ON public.site_settings
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admin insert site settings"
  ON public.site_settings
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin update site settings"
  ON public.site_settings
  FOR UPDATE
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin delete site settings"
  ON public.site_settings
  FOR DELETE
  TO authenticated
  USING (auth.role() = 'authenticated');

-- ORDERS POLICIES:
-- Public INSERT allowed for COD checkout; NO public SELECT policy (blocks PII leaks).
CREATE POLICY "Public insert orders"
  ON public.orders
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(trim(id)) > 0
    AND char_length(trim(order_code)) > 0
    AND char_length(trim(customer_name)) > 0
    AND char_length(regexp_replace(trim(phone), '\D', '', 'g')) >= 11
    AND char_length(trim(address)) >= 5
    AND char_length(trim(watch_model)) > 0
    AND quantity >= 1
    AND shipping_fee >= 0
    AND subtotal >= 0
    AND discount >= 0
    AND grand_total >= 0
    AND (status = 'Order Placed' OR auth.role() = 'authenticated')
  );

CREATE POLICY "Admin read orders"
  ON public.orders
  FOR SELECT
  TO authenticated
  USING (auth.role() = 'authenticated');

CREATE POLICY "Admin update orders"
  ON public.orders
  FOR UPDATE
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin delete orders"
  ON public.orders
  FOR DELETE
  TO authenticated
  USING (auth.role() = 'authenticated');

-- PROMO_CODES POLICIES: Public reads active promos; Admin full CRUD
CREATE POLICY "Public read active promo codes"
  ON public.promo_codes
  FOR SELECT
  TO anon, authenticated
  USING (active = true OR auth.role() = 'authenticated');

CREATE POLICY "Admin insert promo codes"
  ON public.promo_codes
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin update promo codes"
  ON public.promo_codes
  FOR UPDATE
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin delete promo codes"
  ON public.promo_codes
  FOR DELETE
  TO authenticated
  USING (auth.role() = 'authenticated');

-- PRODUCT_INTERACTIONS POLICIES: Public INSERT touch/revisit; Admin SELECT & DELETE
CREATE POLICY "Public insert product interactions"
  ON public.product_interactions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(trim(id)) > 0
    AND char_length(trim(watch_id)) > 0
    AND char_length(trim(watch_title)) > 0
    AND char_length(trim(visitor_id)) > 0
    AND event_type IN ('touch', 'revisit')
  );

CREATE POLICY "Admin read product interactions"
  ON public.product_interactions
  FOR SELECT
  TO authenticated
  USING (auth.role() = 'authenticated');

CREATE POLICY "Admin delete product interactions"
  ON public.product_interactions
  FOR DELETE
  TO authenticated
  USING (auth.role() = 'authenticated');

-- 3. SECURE ORDER TRACKING RPC FUNCTION
-- ------------------------------------------------------------
-- Returns ONLY non-sensitive delivery tracking fields matching an exact order_code or phone.
CREATE OR REPLACE FUNCTION public.track_order(lookup_value TEXT)
RETURNS TABLE (
  order_code TEXT,
  watch_model TEXT,
  status TEXT,
  warranty_serial TEXT,
  courier_name TEXT,
  delivery_area TEXT,
  created_at TIMESTAMPTZ
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    o.order_code,
    o.watch_model,
    o.status,
    o.warranty_serial,
    o.courier_name,
    o.delivery_area,
    o.created_at
  FROM public.orders o
  WHERE NULLIF(REGEXP_REPLACE(TRIM(COALESCE(lookup_value, '')), '^#+', ''), '') IS NOT NULL
    AND (
      UPPER(TRIM(o.order_code)) = UPPER(REGEXP_REPLACE(TRIM(lookup_value), '^#+', ''))
      OR (
        LENGTH(REGEXP_REPLACE(TRIM(lookup_value), '\D', '', 'g')) >= 11
        AND RIGHT(REGEXP_REPLACE(o.phone, '\D', '', 'g'), 11) = RIGHT(REGEXP_REPLACE(TRIM(lookup_value), '\D', '', 'g'), 11)
      )
      OR (
        LENGTH(REGEXP_REPLACE(TRIM(lookup_value), '\D', '', 'g')) = 10
        AND REGEXP_REPLACE(o.phone, '\D', '', 'g') = REGEXP_REPLACE(TRIM(lookup_value), '\D', '', 'g')
      )
    )
  ORDER BY o.created_at DESC
  LIMIT 1;
$$;

REVOKE ALL ON FUNCTION public.track_order(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.track_order(TEXT) TO anon, authenticated;

-- 3b. ATOMIC STOCK DEDUCTION & OUT-OF-STOCK RPC FUNCTION
-- ------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.decrement_product_stock(
  p_watch_id TEXT,
  p_qty INTEGER DEFAULT 1
)
RETURNS TABLE (
  id TEXT,
  stock_count INTEGER,
  stock_status TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_qty INTEGER := GREATEST(1, COALESCE(p_qty, 1));
BEGIN
  RETURN QUERY
  UPDATE public.products p
  SET
    stock_count = GREATEST(0, p.stock_count - v_qty),
    stock_status = CASE
      WHEN GREATEST(0, p.stock_count - v_qty) <= 0 THEN 'Out of Stock'
      ELSE p.stock_status
    END,
    updated_at = NOW()
  WHERE p.id = p_watch_id
  RETURNING p.id, p.stock_count, p.stock_status;
END;
$$;

REVOKE ALL ON FUNCTION public.decrement_product_stock(TEXT, INTEGER) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.decrement_product_stock(TEXT, INTEGER) TO anon, authenticated;

-- 3c. PROMO CODE VALIDATION & USAGE INCREMENT RPC FUNCTIONS
-- ------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.validate_promo_code(
  p_code TEXT,
  p_subtotal NUMERIC DEFAULT 0
)
RETURNS TABLE (
  is_valid BOOLEAN,
  reason TEXT,
  code TEXT,
  discount_type TEXT,
  discount_value NUMERIC,
  min_order_amount NUMERIC,
  usage_limit INTEGER,
  used_count INTEGER,
  discount_amount NUMERIC
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_clean TEXT := UPPER(TRIM(COALESCE(p_code, '')));
  v_sub NUMERIC := GREATEST(0, COALESCE(p_subtotal, 0));
  v_row public.promo_codes%ROWTYPE;
  v_disc NUMERIC := 0;
BEGIN
  IF v_clean = '' THEN
    RETURN QUERY SELECT false, 'empty', '', 'percent', 0::NUMERIC, 0::NUMERIC, NULL::INTEGER, 0, 0::NUMERIC;
    RETURN;
  END IF;

  SELECT * INTO v_row
  FROM public.promo_codes pc
  WHERE UPPER(TRIM(pc.code)) = v_clean
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN QUERY SELECT false, 'not_found', v_clean, 'percent', 0::NUMERIC, 0::NUMERIC, NULL::INTEGER, 0, 0::NUMERIC;
    RETURN;
  END IF;

  IF NOT v_row.active THEN
    RETURN QUERY SELECT false, 'inactive', v_row.code, v_row.discount_type, v_row.discount_value, v_row.min_order_amount, v_row.usage_limit, v_row.used_count, 0::NUMERIC;
    RETURN;
  END IF;

  IF v_row.usage_limit IS NOT NULL AND v_row.used_count >= v_row.usage_limit THEN
    RETURN QUERY SELECT false, 'limit_reached', v_row.code, v_row.discount_type, v_row.discount_value, v_row.min_order_amount, v_row.usage_limit, v_row.used_count, 0::NUMERIC;
    RETURN;
  END IF;

  IF v_sub > 0 AND v_sub < COALESCE(v_row.min_order_amount, 0) THEN
    RETURN QUERY SELECT false, 'min_order', v_row.code, v_row.discount_type, v_row.discount_value, v_row.min_order_amount, v_row.usage_limit, v_row.used_count, 0::NUMERIC;
    RETURN;
  END IF;

  IF v_row.discount_type = 'fixed' THEN
    v_disc := LEAST(v_sub, GREATEST(0, ROUND(v_row.discount_value)));
  ELSE
    v_disc := ROUND(v_sub * (LEAST(90, GREATEST(0, v_row.discount_value)) / 100.0));
  END IF;

  RETURN QUERY SELECT true, 'ok', v_row.code, v_row.discount_type, v_row.discount_value, v_row.min_order_amount, v_row.usage_limit, v_row.used_count, v_disc;
END;
$$;

REVOKE ALL ON FUNCTION public.validate_promo_code(TEXT, NUMERIC) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.validate_promo_code(TEXT, NUMERIC) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.increment_promo_usage(p_code TEXT)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_clean TEXT := UPPER(TRIM(COALESCE(p_code, '')));
  v_next INTEGER := 0;
BEGIN
  IF v_clean = '' THEN
    RETURN 0;
  END IF;

  UPDATE public.promo_codes pc
  SET
    used_count = pc.used_count + 1,
    updated_at = NOW()
  WHERE UPPER(TRIM(pc.code)) = v_clean
    AND pc.active = true
    AND (pc.usage_limit IS NULL OR pc.used_count < pc.usage_limit)
  RETURNING pc.used_count INTO v_next;

  RETURN COALESCE(v_next, 0);
END;
$$;

REVOKE ALL ON FUNCTION public.increment_promo_usage(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.increment_promo_usage(TEXT) TO anon, authenticated;

-- 4. INITIAL STOREFRONT SEED DATA (Idempotent)
-- ------------------------------------------------------------

INSERT INTO public.products (
  id, title, category, price, original_price, image, case_diameter, strap_material,
  glass, movement, water_resistance, warranty, stock_status, stock_count,
  rating, review_count, highlights, description, description_bn, featured
) VALUES
(
  'ats-watch-01',
  'Aura Sapphire Chronograph',
  'chronograph',
  18500,
  22000,
  '/src/assets/images/watch_sapphire_chrono_1794224903453.jpg',
  '৪২মিমি',
  '৩১৬L সলিড স্টেইনলেস স্টিল',
  'স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল',
  'Seiko VK63 মেকা-কোয়ার্টজ হাইব্রিড',
  '১০ ATM (১০০ মিটার)',
  '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
  'In Stock',
  14,
  4.9,
  38,
  '["হাই-প্রিসিশন জাপানিজ মেকা-কোয়ার্টজ মুভমেন্ট", "৩১৬এল সলিড স্টেইনলেস স্টিল", "স্ক্র্যাচ-প্রুফ সাফায়ার ক্রিস্টাল গ্লাস", "১০০ মিটার ওয়াটার রেজিস্ট্যান্স"]'::jsonb,
  'রয়্যাল মিডনাইট সানবার্স্ট ডায়াল ও জাপানিজ Seiko VK63 মেকা-কোয়ার্টজ ক্রোনোগ্রাফের অনবদ্য মেলবন্ধন—যা প্রতিটি কর্পোরেট মিটিং ও অভিজাত সন্ধ্যায় আপনার ব্যক্তিত্বে এনে দেবে রাজকীয় আভিজাত্য।',
  'অরা সিগনেচার সিরিজের মাস্টারপিস—রয়্যাল ব্লু সানবার্স্ট ডায়ালে সূর্যের আলোর সূক্ষ্ম প্রতিফলন এবং মেকানিক্যাল-ফিল সুইপিং সেকেন্ড হ্যান্ড। ৩১৬এল সার্জিক্যাল-গ্রেড স্টিল ব্রেসলেট ও স্ক্র্যাচ-প্রুফ সাফায়ার গ্লাস বছরের পর বছর ধরে রাখবে নতুনের মতো উজ্জ্বলতা।',
  true
),
(
  'ats-watch-02',
  'Apex Skeleton Automatic',
  'automatic',
  26500,
  31000,
  '/src/assets/images/watch_apex_automatic_1794224905196.jpg',
  '৪৩মিমি',
  'ব্ল্যাক ব্যালিস্টিক কর্ডুরা ও লেদার',
  'ডাবল-ডোমড স্যাফায়ার ক্রিস্টাল',
  'Aura Calibre 8800 স্কেলিটন অটোমেটিক',
  '৫ ATM (৫০ মিটার)',
  '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
  'Limited Edition',
  5,
  5.0,
  24,
  '["ব্যাটারিহীন সেলফ-উইন্ডিং অটোমেটিক ক্যালিবার", "৪২ ঘণ্টা পাওয়ার রিজার্ভ ওপেন-হার্ট ডায়াল", "ডাবল-ডোমড অ্যান্টি-গ্লেয়ার সাফায়ার গ্লাস", "৫০ মিটার ওয়াটার রেজিস্ট্যান্স"]'::jsonb,
  'বিস্ময়কর ওপেন-ওয়ার্কড স্কেলিটন আর্কিটেকচার, যেখানে প্রতিটি সচল গিয়ার ও ব্যালেন্স হুইলের স্পন্দন আপনার কব্জিতে জীবন্ত হয়ে ওঠে—ঘড়ি সংগ্রাহকদের স্বপ্নের কালেকশন।',
  'ব্যাটারির ঝামেলাহীন ১০০% স্বয়ংক্রিয় মেকানিক্যাল প্রকৌশল। স্বচ্ছ স্কেলিটন ডায়ালের ভেতর সূক্ষ্ম গোল্ড-টোন্ড গিয়ার ও রুবি বিয়ারিংয়ের ছন্দময় গতি আপনাকে দেবে সুইস-গ্রেড হরোলজির অনন্য অভিজ্ঞতা।',
  true
),
(
  'ats-watch-03',
  'Aura Minimalist Silver Royale',
  'minimalist',
  12900,
  15500,
  '/src/assets/images/watch_minimalist_silver_1794224905120.jpg',
  '৪০মিমি',
  'ফাইন মিলানিজ মেশ স্টিল স্ট্র্যাপ',
  'হার্ডেন্ড স্যাফায়ার-কোটেড গ্লাস',
  'আল্ট্রা-স্লিম জাপানিজ কোয়ার্টজ',
  '৫ ATM (৫০ মিটার)',
  '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
  'In Stock',
  22,
  4.8,
  42,
  '["আল্ট্রা-স্লিম ৭.২মিমি এরগোনমিক কেস প্রোফাইল", "অ্যাডজাস্টেবল ৩১৬এল মিলানিজ মেশ স্ট্র্যাপ", "স্ক্র্যাচ-প্রুফ সাফায়ার-কোটেড ক্রিস্টাল", "৫০ মিটার ওয়াটার রেজিস্ট্যান্স"]'::jsonb,
  'শার্টের কাফের নিচে অনায়াসে মানিয়ে যাওয়া ৭.২মিমি আল্ট্রা-স্লিম সিলভার মাস্টারপিস—ফর্মাল স্যুট কিংবা ক্যাজুয়াল লুকে মার্জিত রুচির নিখুঁত প্রকাশ।',
  'আধুনিক মিনিমালিজমের অনন্য নিদর্শন। সানবার্স্ট রয়্যাল সিলভার ডায়াল, ফ্লেম-ব্লুড সূক্ষ্ম কাঁটা এবং ত্বকের সাথে আরামদায়কভাবে মিশে যাওয়া ম্যাগনেটিক মিলানিজ মেশ স্টিল স্ট্র্যাপ।',
  true
),
(
  'ats-watch-04',
  'Heritage Vintage Leather Edition',
  'luxury-leather',
  16800,
  19500,
  '/src/assets/images/watch_vintage_leather_1794224905053.jpg',
  '৪১মিমি',
  'খাঁটি ইতালিয়ান ফুল-গ্রেইন লেদার',
  'কার্ভড বক্স স্যাফায়ার ক্রিস্টাল',
  '২১-জুয়েলস স্বয়ংক্রিয় অটোমেটিক ক্যালিবার',
  '৫ ATM (৫০ মিটার)',
  '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
  'In Stock',
  11,
  4.9,
  29,
  '["২১-জুয়েলস স্বয়ংক্রিয় অটোমেটিক ডেট মুভমেন্ট", "হাতে সেলাই করা ইতালিয়ান ফুল-গ্রেইন লেদার", "কার্ভড বক্স সাফায়ার ক্রিস্টাল গ্লাস", "৫০ মিটার ওয়াটার রেজিস্ট্যান্স"]'::jsonb,
  'ক্লাসিক ভিন্টেজ শ্যাম্পেইন ডায়াল, রোজ-গোল্ড বেজেল এবং হাতে সেলাই করা খাঁটি ইতালিয়ান লেদারের উষ্ণ আভিজাত্য—প্রতিটি বিশেষ মুহূর্তকে করে তুলবে অবিস্মরণীয়।',
  'চিরায়ত হেরিটেজ স্টাইলের সাথে আধুনিক অটোমেটিক প্রযুক্তি। রোজ-গোল্ড পলিশড কেস ও নরম কনিয়্যাক ইতালিয়ান কাফস্কিন লেদার স্ট্র্যাপ দীর্ঘ সময় পরলেও দেবে অতুলনীয় স্বাচ্ছন্দ্য।',
  true
),
(
  'ats-watch-05',
  'Executive Cyan Submariner Pro',
  'automatic',
  21500,
  25000,
  '/src/assets/images/watch_executive_cyan_1794224922281.jpg',
  '৪১.৫মিমি',
  'অয়েস্টার ব্রাশড ৩১৬L স্টিল',
  'সাইক্লপস লেন্স স্যাফায়ার ক্রিস্টাল',
  'সেলফ-উইন্ডিং NH35A অটোমেটিক (৪১ঘণ্টা)',
  '২০ ATM (২০০ মিটার ডাইভার)',
  '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
  'Few Left',
  4,
  4.9,
  31,
  '["হাই-প্রিসিশন জাপানিজ NH35A অটোমেটিক মুভমেন্ট", "৩১৬এল অয়েস্টার ব্রাশড সলিড স্টেইনলেস স্টিল", "সাইক্লপস ডেট সাফায়ার ক্রিস্টাল ও সিরামিক বেজেল", "২০০ মিটার প্রফেশনাল ডাইভার ওয়াটার রেজিস্ট্যান্স"]'::jsonb,
  'গভীর সমুদ্রের আইস-সায়ান ডায়াল ও ১২০-ক্লিক সিরামিক রোটেটিং বেজেলসহ ২০০ মিটার ডাইভ-সার্টিফাইড টাইমপিস—শক্তি ও আভিজাত্যের চূড়ান্ত সমন্বয়।',
  'প্রতিকূল পরিবেশেও অবিচল পারফরম্যান্স। স্ক্রু-ডাউন ওয়াটারপ্রুফ ক্রাউন, অন্ধকারে উজ্জ্বল সুইস-গ্রেড নিওন লুমিনাস ইনডেক্স এবং মজবুত ৩১৬এল সলিড স্টিল ব্রেসলেটসহ তৈরি।',
  true
),
(
  'ats-watch-06',
  'Obsidian Matte Chrono Stealth',
  'chronograph',
  19800,
  24000,
  '/src/assets/images/hero_luxury_watch_1794224903208.jpg',
  '৪২মিমি',
  'পিভিডি ম্যাট কার্বন স্টিল ব্রেসলেট',
  'অ্যান্টি-গ্লেয়ার স্যাফায়ার ক্রিস্টাল',
  'হাই-স্পিড স্প্লিট-সেকেন্ড ক্রোনোগ্রাফ',
  '১০ ATM (১০০ মিটার)',
  '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
  'Limited Edition',
  6,
  5.0,
  19,
  '["স্প্লিট-সেকেন্ড হাই-প্রিসিশন ক্রোনোগ্রাফ মুভমেন্ট", "পিভিডি ম্যাট কার্বন ৩১৬এল স্টেইনলেস স্টিল", "অ্যান্টি-গ্লেয়ার স্ক্র্যাচ-প্রুফ সাফায়ার ক্রিস্টাল", "১০০ মিটার ওয়াটার রেজিস্ট্যান্স"]'::jsonb,
  'সম্পূর্ণ স্টেলথ ম্যাট কার্বন ব্ল্যাক ফিনিশের ওপর মিডনাইট সায়ান অ্যাকসেন্ট—আধুনিক নেতৃত্ব ও আত্মবিশ্বাসী স্টাইল স্টেটমেন্টের প্রতীক।',
  'রোদ কিংবা রাতের আলোতে রিফ্লেকশন-মুক্ত স্পষ্ট দৃশ্যমানতা। পিভিডি ডায়মন্ড-লাইক কার্বন কোটিং ঘড়িটিকে রাখে আঁচড়মুক্ত, আর ১০০ মিটার ওয়াটার রেজিস্ট্যান্স দেয় নিশ্চিন্ত ব্যবহারের স্বাধীনতা।',
  false
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.reviews (id, name, city, watch_model, rating, comment, review_date, verified) VALUES
(
  'rev-01',
  'জুবায়ের হোসেন',
  'গুলশান-২, ঢাকা',
  'Aura Sapphire Chronograph',
  5,
  'ঘড়ির ব্লু স্যাফায়ার ডায়াল আর সুইপিং হ্যান্ড সরাসরি রোদে ধরলে অপূর্ব লাগে! ২৪ ঘণ্টার মধ্যে গুলশানে হোম ডেলিভারি পেয়েছি। ডেলিভারি ভাই নিজেই প্যাকেট খুলে দেখতে দিয়েছেন, চেক করার পর ক্যাশ টাকা দিয়েছি। ডিজিটাল ওয়ারেন্টি কার্ড ও অরিজিনাল লেদার বক্স পেয়েছি। ১০০% রিকমেন্ডেড!',
  '২ দিন আগে',
  true
),
(
  'rev-03',
  'শাহরিয়ার কবির',
  'জিন্দাবাজার, সিলেট',
  'Heritage Vintage Leather Edition',
  5,
  'ইতালিয়ান লেদার স্ট্র্যাপের ঘ্রাণ ও ফিনিশিং সত্যিকারের প্রিমিয়াম। ডায়ালের শ্যাম্পেইন কালার ও রোজ-গোল্ড কম্বিনেশন দেখতে খুবই আভিজাত্যপূর্ণ। ক্যাশ অন ডেলিভারিতে প্যাকেট খুলে চেক করে নিতে পারায় কোনো ঝুঁকি ছিল না। অরা টাইমপিস স্টুডিওকে ধন্যবাদ!',
  '২ সপ্তাহ আগে',
  true
),
(
  'rev-04',
  'মাহমুদুর রহমান',
  'উত্তরা সেক্টর ৪, ঢাকা',
  'Executive Cyan Submariner Pro',
  5,
  '২০০ মিটার ওয়াটারপ্রুফ সার্টিফাইড আর সিরামিক রোটেটিং বেজেলের ক্লিকের শব্দটা অসাধারণ। ডেলিভারি মাত্র ১২ ঘণ্টার মধ্যে এসেছে। ডিজিটাল ক্যাশ মেমোতে ইউনিক সিরিয়াল থাকায় ওয়ারেন্টি নিয়ে কোনো চিন্তা নেই।',
  '৩ দিন আগে',
  true
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.site_settings (
  id, store_title, seo_title, seo_description, seo_keywords,
  announcement_text, hero_headline, hero_subheadline,
  hotline_phone, whatsapp_number, contact_email,
  inside_city_fee, outside_city_fee, active_promo_code, promo_discount_percent, active_theme
) VALUES
(
  'default',
  'Aura Timepiece Studio',
  'Aura Timepiece Studio | প্রিমিয়াম লাক্সারি ঘড়ির কালেকশন',
  'বাংলাদেশে ১০০% অরিজিনাল অটোমেটিক, ক্রোনোগ্রাফ ও মিনিমালিস্ট লাক্সারি ঘড়ির বিশ্বস্ত স্টুডিও — ২ বছরের আন্তর্জাতিক ওয়ারেন্টি ও ক্যাশ অন ডেলিভারি।',
  'Aura Timepiece Studio, luxury watch Bangladesh, automatic watch Dhaka, chronograph watch BD, sapphire crystal watch, প্রিমিয়াম ঘড়ি, লাক্সারি ঘড়ি',
  'সারা দেশে ক্যাশ অন ডেলিভারি ও প্যাকেট খুলে চেক করার সুবিধা · ২ বছরের অফিসিয়াল ওয়ারেন্টি · হটলাইন: 01861321806',
  'সময়ের অমর আভিজাত্য ও নিখুঁত কারুকার্য — ১০০% অরিজিনাল লাক্সারি টাইমপিস',
  'খাঁটি স্যাফায়ার ক্রিস্টাল গ্লাস, সার্জিক্যাল-গ্রেড ৩১৬L স্টেইনলেস স্টিল এবং সার্টিফাইড সুইস ও জাপানিজ মেকানিক্যাল মুভমেন্টের রাজকীয় ঘড়ি। আমাদের ২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি, এক্সপ্রেস হোম ডেলিভারি এবং সমগ্র বাংলাদেশে প্যাকেট খুলে চেক করে ক্যাশ অন ডেলিভারি সুবিধা।',
  '+8801861321806',
  '+8801861321806',
  'tanjimislam20267@gmail.com',
  60,
  120,
  'AURA10',
  10,
  '#1'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.promo_codes (
  id, code, discount_type, discount_value, min_order_amount, usage_limit, used_count, active
) VALUES
  ('promo-aura10', 'AURA10', 'percent', 10, 0, NULL, 0, true),
  ('promo-eid20', 'EID20', 'percent', 20, 12000, 100, 0, true),
  ('promo-vip500', 'VIP500', 'fixed', 500, 10000, NULL, 0, true)
ON CONFLICT (id) DO NOTHING;

-- Sample seed orders so track_order('ATS-8821') works immediately after SQL setup
INSERT INTO public.orders (
  id, order_code, customer_name, phone, address, watch_id, watch_model,
  quantity, delivery_area, courier_name, shipping_fee, subtotal, discount,
  coupon_code, grand_total, payment_method, warranty_serial, status, notes
) VALUES
(
  'ord-8821',
  'ATS-8821',
  'মাহমুদুর রহমান',
  '01711234567',
  'বাড়ি ১৪, রোড ৭, সেক্টর ৪, উত্তরা, ঢাকা',
  'ats-watch-01',
  'Aura Sapphire Chronograph',
  1,
  'Inside City',
  'অরা এক্সপ্রেস সিটি রাইডার',
  60,
  18500,
  1850,
  'AURA10',
  16710,
  'ক্যাশ অন ডেলিভারি (COD)',
  'ATS-2026-8821-W88',
  'Out for Delivery',
  'অনুগ্রহ করে পৌঁছানোর ১০ মিনিট আগে কল দেবেন।'
),
(
  'ord-8819',
  'ATS-8819',
  'ফারহান মাসউদ',
  '01861998877',
  'সিডিএ এভিনিউ, জিইসি মোড়, চট্টগ্রাম',
  'ats-watch-02',
  'Apex Skeleton Automatic',
  1,
  'Outside City',
  'স্টেডফাস্ট কুরিয়ার এক্সপ্রেস',
  120,
  26500,
  2650,
  'AURA10',
  23970,
  'ক্যাশ অন ডেলিভারি (COD)',
  'ATS-2026-8819-K42',
  'Delivered',
  ''
)
ON CONFLICT (id) DO NOTHING;

-- 5. ENABLE SUPABASE REALTIME PUBLICATION (Idempotent)
-- ------------------------------------------------------------
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY['products', 'orders', 'reviews', 'site_settings', 'promo_codes', 'product_interactions']
  LOOP
    IF NOT EXISTS (
      SELECT 1
      FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime'
        AND schemaname = 'public'
        AND tablename = tbl
    ) THEN
      EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', tbl);
    END IF;
  END LOOP;
EXCEPTION WHEN OTHERS THEN
  NULL;
END $$;
