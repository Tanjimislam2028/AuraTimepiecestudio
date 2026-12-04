import { createClient, type Session } from '@supabase/supabase-js';

const FALLBACK_SUPABASE_URL = 'https://hiboegjswnyeqgjzdipp.supabase.co';
const FALLBACK_SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhpYm9lZ2pzd255ZXFnanpkaXBwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4MzY3NjUsImV4cCI6MjExMTQxMjc2NX0.EiqGO6gN9bpd934uUrHiuqzhXOCs0B-2ZGA3aGygvFY';

const rawEnvUrl =
  typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.VITE_SUPABASE_URL
    : undefined;
const rawEnvKey =
  typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.VITE_SUPABASE_ANON_KEY
    : undefined;

const SUPABASE_URL =
  (typeof rawEnvUrl === 'string' && rawEnvUrl.trim().startsWith('http')
    ? rawEnvUrl.trim()
    : '') || FALLBACK_SUPABASE_URL;
const SUPABASE_ANON_KEY =
  (typeof rawEnvKey === 'string' && rawEnvKey.trim().length > 20
    ? rawEnvKey.trim()
    : '') || FALLBACK_SUPABASE_ANON_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: typeof window !== 'undefined',
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});

export interface WatchProduct {
  id: string;
  title: string;
  category: string;
  price: number;
  originalPrice: number;
  image: string;
  caseDiameter: string;
  strapMaterial: string;
  glass: string;
  movement: string;
  waterResistance: string;
  warranty: string;
  stockStatus: string;
  stockCount: number;
  rating: number;
  reviewCount: number;
  highlights: string[];
  description: string;
  descriptionBn: string;
  featured: boolean;
}

export interface StoreOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  watchId: string;
  watchTitle: string;
  quantity: number;
  location: 'inside' | 'outside';
  deliveryArea: string;
  courierName: string;
  shippingFee: number;
  subtotal: number;
  discount: number;
  couponCode?: string;
  grandTotal: number;
  paymentMethod: string;
  orderDate: string;
  warrantySerial: string;
  status: string;
  stockDeducted?: boolean;
  notes?: string;
  isFullReceipt?: boolean;
}

export interface PublicTrackingResult {
  orderNumber: string;
  watchTitle: string;
  status: string;
  warrantySerial: string;
  courierName: string;
  deliveryArea: string;
  location: 'inside' | 'outside';
  orderDate: string;
  isFullReceipt: false;
}

export interface CustomerReview {
  id: string;
  name: string;
  city: string;
  watchModel: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface PromoCode {
  id: string;
  code: string;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  usageLimit: number | null;
  usedCount: number;
  active: boolean;
  createdAt?: string;
}

export interface PromoValidationResult {
  isValid: boolean;
  reason: 'ok' | 'empty' | 'not_found' | 'inactive' | 'limit_reached' | 'min_order';
  code: string;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  usageLimit: number | null;
  usedCount: number;
  discountAmount: number;
}

export interface ProductInteraction {
  id: string;
  watchId: string;
  watchTitle: string;
  visitorId: string;
  eventType: 'touch' | 'revisit';
  createdAt: string;
}

export interface SiteSeoSettings {
  title: string;
  description: string;
  keywords: string;
}

export interface SiteStoreSettings extends SiteSeoSettings {
  storeTitle: string;
  announcementText: string;
  heroHeadline: string;
  heroSubheadline: string;
  hotlinePhone: string;
  whatsappNumber: string;
  contactEmail: string;
  insideCityFee: number;
  outsideCityFee: number;
  activePromoCode: string;
  promoDiscountPercent: number;
  activeTheme?: string;
}

interface DbProductRow {
  id: string;
  title: string;
  category: string;
  price: number | string;
  original_price: number | string;
  image: string;
  case_diameter: string;
  strap_material: string;
  glass: string;
  movement: string;
  water_resistance: string;
  warranty: string;
  stock_status: string;
  stock_count: number;
  rating: number | string;
  review_count: number;
  highlights: string[] | null;
  description: string;
  description_bn: string;
  featured: boolean;
}

interface DbOrderRow {
  id: string;
  order_code: string;
  customer_name: string;
  phone: string;
  address: string;
  watch_id: string | null;
  watch_model: string;
  quantity: number;
  delivery_area: string;
  courier_name: string;
  shipping_fee: number | string;
  subtotal: number | string;
  discount: number | string;
  coupon_code: string | null;
  grand_total: number | string;
  payment_method: string;
  warranty_serial: string;
  status: string;
  stock_deducted?: boolean;
  notes: string | null;
  created_at: string;
}

interface DbReviewRow {
  id: string;
  name: string;
  city: string;
  watch_model: string;
  rating: number;
  comment: string;
  review_date: string;
  verified: boolean;
}

interface DbPromoRow {
  id: string;
  code: string;
  discount_type: string;
  discount_value: number | string;
  min_order_amount: number | string;
  usage_limit: number | null;
  used_count: number;
  active: boolean;
  created_at?: string;
}

interface DbInteractionRow {
  id: string;
  watch_id: string;
  watch_title: string;
  visitor_id: string;
  event_type: string;
  created_at: string;
}

function mapProductFromDb(row: DbProductRow): WatchProduct {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    price: Number(row.price) || 0,
    originalPrice: Number(row.original_price) || 0,
    image: row.image,
    caseDiameter: row.case_diameter || '',
    strapMaterial: row.strap_material || '',
    glass: row.glass || '',
    movement: row.movement || '',
    waterResistance: row.water_resistance || '',
    warranty: row.warranty || '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
    stockStatus: row.stock_status || 'In Stock',
    stockCount: Number(row.stock_count) || 0,
    rating: Number(row.rating) || 5.0,
    reviewCount: Number(row.review_count) || 0,
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
    description: row.description || '',
    descriptionBn: row.description_bn || row.description || '',
    featured: Boolean(row.featured),
  };
}

function mapProductToDb(watch: WatchProduct): Record<string, unknown> {
  return {
    id: watch.id,
    title: watch.title,
    category: watch.category,
    price: Number(watch.price) || 0,
    original_price: Number(watch.originalPrice) || 0,
    image: watch.image,
    case_diameter: watch.caseDiameter || '',
    strap_material: watch.strapMaterial || '',
    glass: watch.glass || '',
    movement: watch.movement || '',
    water_resistance: watch.waterResistance || '',
    warranty: watch.warranty || '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
    stock_status: watch.stockStatus || 'In Stock',
    stock_count: Math.max(0, Number(watch.stockCount) || 0),
    rating: Number(watch.rating) || 5.0,
    review_count: Number(watch.reviewCount) || 0,
    highlights: Array.isArray(watch.highlights) ? watch.highlights : [],
    description: watch.description || '',
    description_bn: watch.descriptionBn || watch.description || '',
    featured: Boolean(watch.featured),
    updated_at: new Date().toISOString(),
  };
}

function mapOrderFromDb(row: DbOrderRow): StoreOrder {
  const isOutside = String(row.delivery_area || '').toLowerCase().includes('outside');
  return {
    id: row.id,
    orderNumber: row.order_code,
    customerName: row.customer_name,
    phone: row.phone,
    address: row.address,
    watchId: row.watch_id || '',
    watchTitle: row.watch_model,
    quantity: Number(row.quantity) || 1,
    location: isOutside ? 'outside' : 'inside',
    deliveryArea: row.delivery_area,
    courierName: row.courier_name,
    shippingFee: Number(row.shipping_fee) || 0,
    subtotal: Number(row.subtotal) || 0,
    discount: Number(row.discount) || 0,
    couponCode: row.coupon_code || undefined,
    grandTotal: Number(row.grand_total) || 0,
    paymentMethod: row.payment_method || 'ক্যাশ অন ডেলিভারি (COD)',
    orderDate: row.created_at ? row.created_at.replace('T', ' ').slice(0, 16) : '',
    warrantySerial: row.warranty_serial,
    status: row.status,
    stockDeducted: Boolean(row.stock_deducted),
    notes: row.notes || '',
    isFullReceipt: true,
  };
}

function mapReviewFromDb(row: DbReviewRow): CustomerReview {
  return {
    id: row.id,
    name: row.name,
    city: row.city || 'ঢাকা, বাংলাদেশ',
    watchModel: row.watch_model,
    rating: Number(row.rating) || 5,
    comment: row.comment,
    date: row.review_date || 'এইমাত্র',
    verified: Boolean(row.verified),
  };
}

function mapPromoFromDb(row: DbPromoRow): PromoCode {
  return {
    id: row.id,
    code: String(row.code || '').trim().toUpperCase(),
    discountType: row.discount_type === 'fixed' ? 'fixed' : 'percent',
    discountValue: Number(row.discount_value) || 0,
    minOrderAmount: Number(row.min_order_amount) || 0,
    usageLimit:
      row.usage_limit !== null && row.usage_limit !== undefined
        ? Number(row.usage_limit)
        : null,
    usedCount: Number(row.used_count) || 0,
    active: Boolean(row.active),
    createdAt: row.created_at,
  };
}

function mapInteractionFromDb(row: DbInteractionRow): ProductInteraction {
  return {
    id: row.id,
    watchId: row.watch_id,
    watchTitle: row.watch_title,
    visitorId: row.visitor_id,
    eventType: row.event_type === 'revisit' ? 'revisit' : 'touch',
    createdAt: row.created_at || new Date().toISOString(),
  };
}

const knownCloudProductIds = new Set<string>();

function normalizePhone(raw: string): string {
  const digits = String(raw || '').trim().replace(/\D/g, '');
  if (digits.length === 13 && digits.startsWith('8801')) {
    return digits.slice(2);
  }
  return digits || String(raw || '').trim();
}

export const AuraSupabase = {
  client: supabase,

  async fetchProducts(): Promise<WatchProduct[]> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('featured', { ascending: false })
      .order('created_at', { ascending: true });
    if (error) throw error;
    const products = ((data || []) as DbProductRow[]).map(mapProductFromDb);
    knownCloudProductIds.clear();
    products.forEach((p) => {
      if (p.id) knownCloudProductIds.add(p.id);
    });
    return products;
  },

  async insertProduct(watch: WatchProduct): Promise<WatchProduct> {
    const payload = mapProductToDb(watch);
    const { data, error } = await supabase
      .from('products')
      .insert([payload])
      .select('*')
      .single();
    if (error) throw error;
    const mapped = mapProductFromDb(data as DbProductRow);
    if (mapped.id) knownCloudProductIds.add(mapped.id);
    return mapped;
  },

  async updateProduct(
    id: string,
    patch: Partial<WatchProduct>
  ): Promise<WatchProduct> {
    const dbPatch: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };
    if (patch.title !== undefined) dbPatch.title = String(patch.title).trim();
    if (patch.category !== undefined) dbPatch.category = String(patch.category).trim();
    if (patch.price !== undefined) dbPatch.price = Math.max(0, Number(patch.price) || 0);
    if (patch.originalPrice !== undefined)
      dbPatch.original_price = Math.max(0, Number(patch.originalPrice) || 0);
    if (patch.image !== undefined) dbPatch.image = String(patch.image).trim();
    if (patch.caseDiameter !== undefined)
      dbPatch.case_diameter = String(patch.caseDiameter).trim();
    if (patch.strapMaterial !== undefined)
      dbPatch.strap_material = String(patch.strapMaterial).trim();
    if (patch.glass !== undefined) dbPatch.glass = String(patch.glass).trim();
    if (patch.movement !== undefined) dbPatch.movement = String(patch.movement).trim();
    if (patch.waterResistance !== undefined)
      dbPatch.water_resistance = String(patch.waterResistance).trim();
    if (patch.warranty !== undefined) dbPatch.warranty = String(patch.warranty).trim();
    if (patch.stockStatus !== undefined) dbPatch.stock_status = patch.stockStatus;
    if (patch.stockCount !== undefined)
      dbPatch.stock_count = Math.max(0, Math.round(Number(patch.stockCount) || 0));
    if (patch.featured !== undefined) dbPatch.featured = Boolean(patch.featured);
    if (patch.highlights !== undefined)
      dbPatch.highlights = Array.isArray(patch.highlights) ? patch.highlights : [];
    if (patch.description !== undefined) dbPatch.description = patch.description;
    if (patch.descriptionBn !== undefined)
      dbPatch.description_bn = patch.descriptionBn;

    const { data, error } = await supabase
      .from('products')
      .update(dbPatch)
      .eq('id', id)
      .select('*')
      .single();
    if (error) {
      console.error('Supabase updateProduct error:', error);
      throw error;
    }
    return mapProductFromDb(data as DbProductRow);
  },

  async deleteProduct(id: string): Promise<void> {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      console.error('Supabase deleteProduct error:', error);
      throw error;
    }
    knownCloudProductIds.delete(id);
  },

  async fetchReviews(): Promise<CustomerReview[]> {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return ((data || []) as DbReviewRow[]).map(mapReviewFromDb);
  },

  async insertReview(review: {
    id: string;
    name: string;
    city: string;
    watchModel: string;
    rating: number;
    comment: string;
    date: string;
    verified?: boolean;
  }): Promise<CustomerReview> {
    const payload = {
      id: String(review.id || `rev-${Date.now()}`).trim(),
      name: String(review.name || '').trim(),
      city: String(review.city || '').trim() || 'ঢাকা, বাংলাদেশ',
      watch_model: String(review.watchModel || '').trim(),
      rating: Math.min(5, Math.max(1, Math.round(Number(review.rating) || 5))),
      comment: String(review.comment || '').trim(),
      review_date: String(review.date || '').trim() || 'এইমাত্র',
      verified: Boolean(review.verified),
    };

    const { data, error } = await supabase
      .from('reviews')
      .insert([payload])
      .select('*')
      .single();
    if (error) {
      console.error('Supabase insertReview error:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });
      throw error;
    }
    return mapReviewFromDb(data as DbReviewRow);
  },

  async updateReview(
    reviewId: string,
    patch: Partial<{
      name: string;
      city: string;
      watchModel: string;
      rating: number;
      comment: string;
      date: string;
      verified: boolean;
    }>
  ): Promise<CustomerReview> {
    const dbPatch: Record<string, unknown> = {};
    if (patch.name !== undefined) dbPatch.name = String(patch.name).trim();
    if (patch.city !== undefined)
      dbPatch.city = String(patch.city).trim() || 'ঢাকা, বাংলাদেশ';
    if (patch.watchModel !== undefined)
      dbPatch.watch_model = String(patch.watchModel).trim();
    if (patch.rating !== undefined)
      dbPatch.rating = Math.min(5, Math.max(1, Math.round(Number(patch.rating) || 5)));
    if (patch.comment !== undefined) dbPatch.comment = String(patch.comment).trim();
    if (patch.date !== undefined)
      dbPatch.review_date = String(patch.date).trim() || 'এইমাত্র';
    if (patch.verified !== undefined) dbPatch.verified = Boolean(patch.verified);

    const { data, error } = await supabase
      .from('reviews')
      .update(dbPatch)
      .eq('id', reviewId)
      .select('*')
      .single();
    if (error) {
      console.error('Supabase updateReview error:', error);
      throw error;
    }
    return mapReviewFromDb(data as DbReviewRow);
  },

  async deleteReview(reviewId: string): Promise<void> {
    const { error } = await supabase.from('reviews').delete().eq('id', reviewId);
    if (error) {
      console.error('Supabase deleteReview error:', error);
      throw error;
    }
  },

  async fetchSiteSettings(): Promise<Partial<SiteStoreSettings> | null> {
    const fullCols =
      'store_title, seo_title, seo_description, seo_keywords, announcement_text, hero_headline, hero_subheadline, hotline_phone, whatsapp_number, contact_email, inside_city_fee, outside_city_fee, active_promo_code, promo_discount_percent, active_theme';
    const extendedColsWithTheme =
      'seo_title, seo_description, seo_keywords, announcement_text, hotline_phone, contact_email, inside_city_fee, outside_city_fee, active_promo_code, promo_discount_percent, active_theme';
    const extendedColsNoTheme =
      'seo_title, seo_description, seo_keywords, announcement_text, hotline_phone, contact_email, inside_city_fee, outside_city_fee, active_promo_code, promo_discount_percent';

    const mapRow = (data: Record<string, unknown>): Partial<SiteStoreSettings> => ({
      storeTitle: typeof data.store_title === 'string' ? data.store_title : undefined,
      title: String(data.seo_title || ''),
      description: String(data.seo_description || ''),
      keywords: String(data.seo_keywords || ''),
      announcementText:
        typeof data.announcement_text === 'string' ? data.announcement_text : undefined,
      heroHeadline:
        typeof data.hero_headline === 'string' ? data.hero_headline : undefined,
      heroSubheadline:
        typeof data.hero_subheadline === 'string' ? data.hero_subheadline : undefined,
      hotlinePhone: typeof data.hotline_phone === 'string' ? data.hotline_phone : undefined,
      whatsappNumber:
        typeof data.whatsapp_number === 'string' ? data.whatsapp_number : undefined,
      contactEmail: typeof data.contact_email === 'string' ? data.contact_email : undefined,
      insideCityFee:
        data.inside_city_fee !== undefined && data.inside_city_fee !== null
          ? Number(data.inside_city_fee)
          : undefined,
      outsideCityFee:
        data.outside_city_fee !== undefined && data.outside_city_fee !== null
          ? Number(data.outside_city_fee)
          : undefined,
      activePromoCode:
        typeof data.active_promo_code === 'string' ? data.active_promo_code : undefined,
      promoDiscountPercent:
        data.promo_discount_percent !== undefined && data.promo_discount_percent !== null
          ? Number(data.promo_discount_percent)
          : undefined,
      activeTheme: typeof data.active_theme === 'string' ? data.active_theme : undefined,
    });

    const { data, error } = await supabase
      .from('site_settings')
      .select(fullCols)
      .eq('id', 'default')
      .maybeSingle();

    if (error) {
      // Fallback if DB hasn't run newer column migrations yet
      if (error.code === '42703' || String(error.message || '').includes('column')) {
        const prevWithTheme = await supabase
          .from('site_settings')
          .select(extendedColsWithTheme)
          .eq('id', 'default')
          .maybeSingle();
        if (!prevWithTheme.error) {
          return prevWithTheme.data
            ? mapRow(prevWithTheme.data as Record<string, unknown>)
            : null;
        }
        const mid = await supabase
          .from('site_settings')
          .select(extendedColsNoTheme)
          .eq('id', 'default')
          .maybeSingle();
        if (!mid.error) {
          return mid.data ? mapRow(mid.data as Record<string, unknown>) : null;
        }
        const basic = await supabase
          .from('site_settings')
          .select('seo_title, seo_description, seo_keywords')
          .eq('id', 'default')
          .maybeSingle();
        if (basic.error) throw basic.error;
        if (!basic.data) return null;
        return {
          title: basic.data.seo_title,
          description: basic.data.seo_description,
          keywords: basic.data.seo_keywords,
        };
      }
      throw error;
    }
    if (!data) return null;
    return mapRow(data as Record<string, unknown>);
  },

  async saveSiteSettings(
    settings: Partial<SiteStoreSettings> & SiteSeoSettings
  ): Promise<Partial<SiteStoreSettings> & SiteSeoSettings> {
    const payload: Record<string, unknown> = {
      id: 'default',
      seo_title: settings.title,
      seo_description: settings.description,
      seo_keywords: settings.keywords,
      updated_at: new Date().toISOString(),
    };

    if (settings.storeTitle !== undefined)
      payload.store_title = String(settings.storeTitle).trim();
    if (settings.announcementText !== undefined)
      payload.announcement_text = String(settings.announcementText).trim();
    if (settings.heroHeadline !== undefined)
      payload.hero_headline = String(settings.heroHeadline).trim();
    if (settings.heroSubheadline !== undefined)
      payload.hero_subheadline = String(settings.heroSubheadline).trim();
    if (settings.hotlinePhone !== undefined)
      payload.hotline_phone = String(settings.hotlinePhone).trim();
    if (settings.whatsappNumber !== undefined)
      payload.whatsapp_number = String(settings.whatsappNumber).trim();
    if (settings.contactEmail !== undefined)
      payload.contact_email = String(settings.contactEmail).trim();
    if (settings.insideCityFee !== undefined)
      payload.inside_city_fee = Math.max(0, Number(settings.insideCityFee) || 0);
    if (settings.outsideCityFee !== undefined)
      payload.outside_city_fee = Math.max(0, Number(settings.outsideCityFee) || 0);
    if (settings.activePromoCode !== undefined)
      payload.active_promo_code = String(settings.activePromoCode).trim().toUpperCase();
    if (settings.promoDiscountPercent !== undefined)
      payload.promo_discount_percent = Math.min(
        90,
        Math.max(0, Number(settings.promoDiscountPercent) || 0)
      );
    if (settings.activeTheme !== undefined)
      payload.active_theme = String(settings.activeTheme).trim() || '#1';

    const { data, error } = await supabase
      .from('site_settings')
      .upsert(payload, { onConflict: 'id' })
      .select('*')
      .single();

    if (error) {
      console.error('Supabase saveSiteSettings error:', error);
      throw error;
    }

    return {
      storeTitle: data.store_title ?? settings.storeTitle,
      title: data.seo_title,
      description: data.seo_description,
      keywords: data.seo_keywords,
      announcementText: data.announcement_text ?? settings.announcementText,
      heroHeadline: data.hero_headline ?? settings.heroHeadline,
      heroSubheadline: data.hero_subheadline ?? settings.heroSubheadline,
      hotlinePhone: data.hotline_phone ?? settings.hotlinePhone,
      whatsappNumber: data.whatsapp_number ?? settings.whatsappNumber,
      contactEmail: data.contact_email ?? settings.contactEmail,
      insideCityFee:
        data.inside_city_fee !== undefined ? Number(data.inside_city_fee) : settings.insideCityFee,
      outsideCityFee:
        data.outside_city_fee !== undefined
          ? Number(data.outside_city_fee)
          : settings.outsideCityFee,
      activePromoCode: data.active_promo_code ?? settings.activePromoCode,
      promoDiscountPercent:
        data.promo_discount_percent !== undefined
          ? Number(data.promo_discount_percent)
          : settings.promoDiscountPercent,
      activeTheme: data.active_theme ?? settings.activeTheme,
    };
  },

  async saveActiveTheme(
    themeId: string,
    fallbackSettings?: Partial<SiteStoreSettings> & SiteSeoSettings
  ): Promise<string> {
    const cleanTheme = String(themeId || '#1').trim() || '#1';
    const { data, error } = await supabase
      .from('site_settings')
      .update({
        active_theme: cleanTheme,
        updated_at: new Date().toISOString(),
      })
      .eq('id', 'default')
      .select('active_theme')
      .maybeSingle();

    if (error) {
      console.error('Supabase saveActiveTheme error:', error);
      throw error;
    }

    if (data && typeof data.active_theme === 'string') {
      return data.active_theme;
    }

    if (fallbackSettings) {
      const saved = await this.saveSiteSettings({
        ...fallbackSettings,
        activeTheme: cleanTheme,
      });
      return saved.activeTheme || cleanTheme;
    }

    return cleanTheme;
  },

  async createOrder(order: {
    id: string;
    orderNumber: string;
    customerName: string;
    phone: string;
    address: string;
    watchId: string;
    watchTitle: string;
    quantity: number;
    location: 'inside' | 'outside';
    shippingFee: number;
    subtotal: number;
    discount: number;
    couponCode?: string;
    grandTotal: number;
    paymentMethod: string;
    warrantySerial: string;
    stockDeducted?: boolean;
    notes?: string;
  }): Promise<{ orderNumber: string }> {
    const isInside = order.location === 'inside';
    const deliveryArea = isInside ? 'Inside City' : 'Outside City';
    const courierName = isInside
      ? 'অরা এক্সপ্রেস সিটি রাইডার'
      : 'স্টেডফাস্ট কুরিয়ার এক্সপ্রেস';

    let validWatchId: string | null = null;
    const rawWatchId = String(order.watchId || '').trim();
    if (rawWatchId) {
      if (knownCloudProductIds.has(rawWatchId)) {
        validWatchId = rawWatchId;
      } else {
        try {
          const { data: prodRow, error: prodErr } = await supabase
            .from('products')
            .select('id')
            .eq('id', rawWatchId)
            .maybeSingle();
          if (!prodErr && prodRow?.id) {
            knownCloudProductIds.add(prodRow.id);
            validWatchId = prodRow.id;
          }
        } catch {
          validWatchId = null;
        }
      }
    }

    const basePayload: Record<string, unknown> = {
      id: String(order.id || `ord-${Date.now()}`).trim(),
      order_code: String(order.orderNumber || '').trim(),
      customer_name: String(order.customerName || '').trim(),
      phone: normalizePhone(order.phone),
      address: String(order.address || '').trim(),
      watch_id: validWatchId,
      watch_model: String(order.watchTitle || '').trim(),
      quantity: Math.max(1, Math.round(Number(order.quantity) || 1)),
      delivery_area: deliveryArea,
      courier_name: courierName,
      shipping_fee: Math.max(0, Number(order.shippingFee) || 0),
      subtotal: Math.max(0, Number(order.subtotal) || 0),
      discount: Math.max(0, Number(order.discount) || 0),
      coupon_code: order.couponCode ? String(order.couponCode).trim() : null,
      grand_total: Math.max(0, Number(order.grandTotal) || 0),
      payment_method: String(order.paymentMethod || '').trim() || 'ক্যাশ অন ডেলিভারি (COD)',
      warranty_serial: String(order.warrantySerial || '').trim(),
      status: 'Order Placed',
      stock_deducted: Boolean(order.stockDeducted),
      notes: String(order.notes || '').trim(),
    };

    // Intentionally omit .select() because public SELECT on orders is blocked by RLS.
    let currentPayload: Record<string, unknown> = { ...basePayload };
    let { error } = await supabase.from('orders').insert([currentPayload]);

    // Retry safely if stock_deducted column hasn't been migrated yet (42703)
    if (error && error.code === '42703') {
      const noFlag = { ...currentPayload };
      delete noFlag.stock_deducted;
      currentPayload = noFlag;
      const retryCol = await supabase.from('orders').insert([currentPayload]);
      error = retryCol.error;
    }

    // Retry safely if watch_id foreign key fails (23503) or order_code/id collides (23505)
    if (error && (error.code === '23503' || error.code === '23505')) {
      const retryPayload = { ...currentPayload };
      if (error.code === '23503') {
        retryPayload.watch_id = null;
      }
      if (error.code === '23505') {
        const rand4 = Math.floor(1000 + Math.random() * 9000);
        retryPayload.id =
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `ord-${Date.now()}-${rand4}`;
        retryPayload.order_code = `ATS-${rand4}-${String(Date.now()).slice(-2)}`;
      }
      currentPayload = retryPayload;
      const retryRes = await supabase.from('orders').insert([currentPayload]);
      error = retryRes.error;
    }

    if (error) {
      console.error('Supabase createOrder error:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });
      throw error;
    }

    return { orderNumber: String(currentPayload.order_code) };
  },

  async trackOrder(lookupValue: string): Promise<PublicTrackingResult | null> {
    const clean = String(lookupValue || '').trim().replace(/^#+/, '').trim();
    if (!clean) return null;

    const mapTrackingRow = (row: {
      order_code: string;
      watch_model: string;
      status: string;
      warranty_serial: string;
      courier_name: string;
      delivery_area: string;
      created_at?: string;
    }): PublicTrackingResult => {
      const area = String(row.delivery_area || 'Inside City');
      return {
        orderNumber: row.order_code,
        watchTitle: row.watch_model,
        status: row.status,
        warrantySerial: row.warranty_serial,
        courierName: row.courier_name,
        deliveryArea: area,
        location: area.toLowerCase().includes('outside') ? 'outside' : 'inside',
        orderDate: row.created_at
          ? String(row.created_at).replace('T', ' ').slice(0, 16)
          : '',
        isFullReceipt: false,
      };
    };

    const { data, error } = await supabase.rpc('track_order', {
      lookup_value: clean,
    });

    if (error) {
      console.error('Supabase trackOrder RPC error:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      // Safe fallback ONLY if an authenticated admin session is active (never expose public orders SELECT)
      const session = await this.getSession();
      if (session) {
        const cleanDigits = normalizePhone(clean);
        const queryBuilder = supabase
          .from('orders')
          .select('order_code, watch_model, status, warranty_serial, courier_name, delivery_area, created_at')
          .order('created_at', { ascending: false })
          .limit(1);

        const { data: fallbackRows, error: fbErr } =
          cleanDigits.length >= 10
            ? await queryBuilder.or(`order_code.ilike.${clean},phone.ilike.%${cleanDigits.slice(-11)}%`)
            : await queryBuilder.ilike('order_code', clean);

        if (!fbErr && Array.isArray(fallbackRows) && fallbackRows[0]) {
          return mapTrackingRow(fallbackRows[0]);
        }
      }
      throw error;
    }

    const row = Array.isArray(data) ? data[0] : data;
    if (!row) return null;
    return mapTrackingRow(row);
  },

  async fetchAdminOrders(): Promise<StoreOrder[]> {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return ((data || []) as DbOrderRow[]).map(mapOrderFromDb);
  },

  async updateOrderStatus(
    orderId: string,
    status: string,
    stockDeducted?: boolean
  ): Promise<void> {
    const patch: Record<string, unknown> = { status };
    if (stockDeducted !== undefined) patch.stock_deducted = Boolean(stockDeducted);
    const { error } = await supabase
      .from('orders')
      .update(patch)
      .eq('id', orderId);
    if (error && error.code === '42703' && stockDeducted !== undefined) {
      const retry = await supabase.from('orders').update({ status }).eq('id', orderId);
      if (retry.error) throw retry.error;
      return;
    }
    if (error) throw error;
  },

  async updateOrder(
    orderId: string,
    patch: Partial<{
      customerName: string;
      phone: string;
      address: string;
      courierName: string;
      grandTotal: number;
      notes: string;
      status: string;
      stockDeducted: boolean;
    }>
  ): Promise<StoreOrder> {
    const dbPatch: Record<string, unknown> = {};
    if (patch.customerName !== undefined)
      dbPatch.customer_name = String(patch.customerName).trim();
    if (patch.phone !== undefined) dbPatch.phone = normalizePhone(patch.phone);
    if (patch.address !== undefined) dbPatch.address = String(patch.address).trim();
    if (patch.courierName !== undefined)
      dbPatch.courier_name = String(patch.courierName).trim();
    if (patch.grandTotal !== undefined)
      dbPatch.grand_total = Math.max(0, Number(patch.grandTotal) || 0);
    if (patch.notes !== undefined) dbPatch.notes = String(patch.notes).trim();
    if (patch.status !== undefined) dbPatch.status = patch.status;
    if (patch.stockDeducted !== undefined)
      dbPatch.stock_deducted = Boolean(patch.stockDeducted);

    const { data, error } = await supabase
      .from('orders')
      .update(dbPatch)
      .eq('id', orderId)
      .select('*')
      .single();
    if (error) {
      console.error('Supabase updateOrder error:', error);
      throw error;
    }
    return mapOrderFromDb(data as DbOrderRow);
  },

  async deleteOrder(orderId: string): Promise<void> {
    const { error } = await supabase.from('orders').delete().eq('id', orderId);
    if (error) {
      console.error('Supabase deleteOrder error:', error);
      throw error;
    }
  },

  // --- Atomic Stock Deduction RPC ---
  async decrementProductStock(
    watchId: string,
    qty = 1
  ): Promise<{ id: string; stockCount: number; stockStatus: string } | null> {
    if (!watchId) return null;
    const { data, error } = await supabase.rpc('decrement_product_stock', {
      p_watch_id: String(watchId).trim(),
      p_qty: Math.max(1, Math.round(Number(qty) || 1)),
    });
    if (error) {
      console.warn('Supabase decrement_product_stock RPC warning:', error.message);
      return null;
    }
    const row = Array.isArray(data) ? data[0] : data;
    if (!row) return null;
    return {
      id: String(row.id),
      stockCount: Math.max(0, Number(row.stock_count) || 0),
      stockStatus: String(row.stock_status || 'In Stock'),
    };
  },

  // --- Multiple Promo Codes Manager & Checkout Validation ---
  async fetchPromoCodes(): Promise<PromoCode[]> {
    const { data, error } = await supabase
      .from('promo_codes')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      if (error.code === '42P01') return [];
      throw error;
    }
    return ((data || []) as DbPromoRow[]).map(mapPromoFromDb);
  },

  async upsertPromoCode(promo: {
    id?: string;
    code: string;
    discountType: 'percent' | 'fixed';
    discountValue: number;
    minOrderAmount: number;
    usageLimit: number | null;
    usedCount?: number;
    active: boolean;
  }): Promise<PromoCode> {
    const cleanCode = String(promo.code || '').trim().toUpperCase();
    const id = String(promo.id || `promo-${cleanCode.toLowerCase()}-${Date.now()}`).trim();
    const payload = {
      id,
      code: cleanCode,
      discount_type: promo.discountType === 'fixed' ? 'fixed' : 'percent',
      discount_value: Math.max(0, Number(promo.discountValue) || 0),
      min_order_amount: Math.max(0, Number(promo.minOrderAmount) || 0),
      usage_limit:
        promo.usageLimit !== null && promo.usageLimit !== undefined && Number(promo.usageLimit) > 0
          ? Math.round(Number(promo.usageLimit))
          : null,
      used_count: Math.max(0, Math.round(Number(promo.usedCount) || 0)),
      active: Boolean(promo.active),
      updated_at: new Date().toISOString(),
    };
    const { data, error } = await supabase
      .from('promo_codes')
      .upsert(payload, { onConflict: 'id' })
      .select('*')
      .single();
    if (error) throw error;
    return mapPromoFromDb(data as DbPromoRow);
  },

  async togglePromoCode(promoId: string, active: boolean): Promise<PromoCode> {
    const { data, error } = await supabase
      .from('promo_codes')
      .update({ active: Boolean(active), updated_at: new Date().toISOString() })
      .eq('id', promoId)
      .select('*')
      .single();
    if (error) throw error;
    return mapPromoFromDb(data as DbPromoRow);
  },

  async deletePromoCode(promoId: string): Promise<void> {
    const { error } = await supabase.from('promo_codes').delete().eq('id', promoId);
    if (error) throw error;
  },

  async validatePromoCode(code: string, subtotal = 0): Promise<PromoValidationResult> {
    const clean = String(code || '').trim().toUpperCase();
    const sub = Math.max(0, Number(subtotal) || 0);
    if (!clean) {
      return {
        isValid: false,
        reason: 'empty',
        code: '',
        discountType: 'percent',
        discountValue: 0,
        minOrderAmount: 0,
        usageLimit: null,
        usedCount: 0,
        discountAmount: 0,
      };
    }

    const { data, error } = await supabase.rpc('validate_promo_code', {
      p_code: clean,
      p_subtotal: sub,
    });

    if (!error && data) {
      const row = Array.isArray(data) ? data[0] : data;
      if (row) {
        return {
          isValid: Boolean(row.is_valid),
          reason: (row.reason || 'not_found') as PromoValidationResult['reason'],
          code: String(row.code || clean).toUpperCase(),
          discountType: row.discount_type === 'fixed' ? 'fixed' : 'percent',
          discountValue: Number(row.discount_value) || 0,
          minOrderAmount: Number(row.min_order_amount) || 0,
          usageLimit:
            row.usage_limit !== null && row.usage_limit !== undefined
              ? Number(row.usage_limit)
              : null,
          usedCount: Number(row.used_count) || 0,
          discountAmount: Number(row.discount_amount) || 0,
        };
      }
    }

    // Fallback: direct query against active promo_codes rows
    const { data: promoRows, error: qErr } = await supabase
      .from('promo_codes')
      .select('*')
      .ilike('code', clean)
      .limit(1);

    if (!qErr && Array.isArray(promoRows) && promoRows[0]) {
      const promo = mapPromoFromDb(promoRows[0] as DbPromoRow);
      if (!promo.active) {
        return {
          isValid: false,
          reason: 'inactive',
          ...promo,
          discountAmount: 0,
        };
      }
      if (promo.usageLimit !== null && promo.usedCount >= promo.usageLimit) {
        return {
          isValid: false,
          reason: 'limit_reached',
          ...promo,
          discountAmount: 0,
        };
      }
      if (sub > 0 && sub < promo.minOrderAmount) {
        return {
          isValid: false,
          reason: 'min_order',
          ...promo,
          discountAmount: 0,
        };
      }
      const discountAmount =
        promo.discountType === 'fixed'
          ? Math.min(sub, Math.round(promo.discountValue))
          : Math.round(sub * (Math.min(90, promo.discountValue) / 100));
      return {
        isValid: true,
        reason: 'ok',
        ...promo,
        discountAmount,
      };
    }

    return {
      isValid: false,
      reason: 'not_found',
      code: clean,
      discountType: 'percent',
      discountValue: 0,
      minOrderAmount: 0,
      usageLimit: null,
      usedCount: 0,
      discountAmount: 0,
    };
  },

  async incrementPromoUsage(code: string): Promise<number> {
    const clean = String(code || '').trim().toUpperCase();
    if (!clean) return 0;
    const { data, error } = await supabase.rpc('increment_promo_usage', {
      p_code: clean,
    });
    if (error) return 0;
    return Number(data) || 0;
  },

  // --- Customer Product Touch & Repeat-Visit Analytics ---
  async recordProductInteraction(input: {
    watchId: string;
    watchTitle: string;
    visitorId: string;
    eventType: 'touch' | 'revisit';
  }): Promise<void> {
    const watchId = String(input.watchId || '').trim();
    const watchTitle = String(input.watchTitle || '').trim();
    const visitorId = String(input.visitorId || '').trim();
    if (!watchId || !watchTitle || !visitorId) return;
    const id =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `pi-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const { error } = await supabase.from('product_interactions').insert([
      {
        id,
        watch_id: watchId,
        watch_title: watchTitle,
        visitor_id: visitorId,
        event_type: input.eventType === 'revisit' ? 'revisit' : 'touch',
      },
    ]);
    if (error && error.code !== '42P01') {
      console.warn('Product interaction log skipped:', error.message);
    }
  },

  async fetchProductInteractions(): Promise<ProductInteraction[]> {
    const { data, error } = await supabase
      .from('product_interactions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5000);
    if (error) {
      if (error.code === '42P01') return [];
      throw error;
    }
    return ((data || []) as DbInteractionRow[]).map(mapInteractionFromDb);
  },

  async clearProductInteractions(): Promise<void> {
    const { error } = await supabase
      .from('product_interactions')
      .delete()
      .neq('id', '');
    if (error) throw error;
  },

  // --- Live Admin & Storefront Realtime Subscription ---
  subscribeAdminRealtime(handlers: {
    onNewOrder?: (order: StoreOrder) => void;
    onOrderUpdate?: (order: StoreOrder) => void;
    onNewReview?: (review: CustomerReview) => void;
    onReviewUpdate?: (review: CustomerReview) => void;
    onProductsChange?: () => void;
    onSiteSettingsChange?: () => void;
    onInteractionsChange?: () => void;
  }): () => void {
    const channel = supabase
      .channel(`aura-admin-live-${Date.now()}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'orders' },
        (payload) => {
          if (payload.new && handlers.onNewOrder) {
            handlers.onNewOrder(mapOrderFromDb(payload.new as DbOrderRow));
          }
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'orders' },
        (payload) => {
          if (payload.new && handlers.onOrderUpdate) {
            handlers.onOrderUpdate(mapOrderFromDb(payload.new as DbOrderRow));
          }
        }
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'reviews' },
        (payload) => {
          if (payload.new && handlers.onNewReview) {
            handlers.onNewReview(mapReviewFromDb(payload.new as DbReviewRow));
          }
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'reviews' },
        (payload) => {
          if (payload.new && handlers.onReviewUpdate) {
            handlers.onReviewUpdate(mapReviewFromDb(payload.new as DbReviewRow));
          }
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'products' },
        () => handlers.onProductsChange?.()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'site_settings' },
        () => handlers.onSiteSettingsChange?.()
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'product_interactions' },
        () => handlers.onInteractionsChange?.()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel).catch(() => {});
    };
  },

  async getSession(): Promise<Session | null> {
    const { data, error } = await supabase.auth.getSession();
    if (error) return null;
    return data.session;
  },

  async signInAdmin(email: string, password: string): Promise<Session> {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) throw error;
    if (!data.session) {
      throw new Error('অ্যাডমিন সেশন তৈরি করা যায়নি।');
    }
    return data.session;
  },

  async signOutAdmin(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  onAuthStateChange(callback: (session: Session | null) => void) {
    return supabase.auth.onAuthStateChange((_event, session) => {
      callback(session);
    });
  },
};
