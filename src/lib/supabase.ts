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

export interface SiteSeoSettings {
  title: string;
  description: string;
  keywords: string;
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
    if (patch.title !== undefined) dbPatch.title = patch.title;
    if (patch.category !== undefined) dbPatch.category = patch.category;
    if (patch.price !== undefined) dbPatch.price = Number(patch.price) || 0;
    if (patch.originalPrice !== undefined)
      dbPatch.original_price = Number(patch.originalPrice) || 0;
    if (patch.image !== undefined) dbPatch.image = patch.image;
    if (patch.stockStatus !== undefined) dbPatch.stock_status = patch.stockStatus;
    if (patch.stockCount !== undefined)
      dbPatch.stock_count = Math.max(0, Number(patch.stockCount) || 0);
    if (patch.description !== undefined) dbPatch.description = patch.description;
    if (patch.descriptionBn !== undefined)
      dbPatch.description_bn = patch.descriptionBn;

    const { data, error } = await supabase
      .from('products')
      .update(dbPatch)
      .eq('id', id)
      .select('*')
      .single();
    if (error) throw error;
    return mapProductFromDb(data as DbProductRow);
  },

  async deleteProduct(id: string): Promise<void> {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw error;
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

  async fetchSiteSettings(): Promise<SiteSeoSettings | null> {
    const { data, error } = await supabase
      .from('site_settings')
      .select('seo_title, seo_description, seo_keywords')
      .eq('id', 'default')
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    return {
      title: data.seo_title,
      description: data.seo_description,
      keywords: data.seo_keywords,
    };
  },

  async saveSiteSettings(seo: SiteSeoSettings): Promise<SiteSeoSettings> {
    const { data, error } = await supabase
      .from('site_settings')
      .upsert(
        {
          id: 'default',
          seo_title: seo.title,
          seo_description: seo.description,
          seo_keywords: seo.keywords,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      )
      .select('seo_title, seo_description, seo_keywords')
      .single();
    if (error) throw error;
    return {
      title: data.seo_title,
      description: data.seo_description,
      keywords: data.seo_keywords,
    };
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

    const basePayload = {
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
      notes: String(order.notes || '').trim(),
    };

    // Intentionally omit .select() because public SELECT on orders is blocked by RLS.
    let currentPayload = { ...basePayload };
    let { error } = await supabase.from('orders').insert([currentPayload]);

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

    return { orderNumber: currentPayload.order_code };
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

  async updateOrderStatus(orderId: string, status: string): Promise<void> {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId);
    if (error) throw error;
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
