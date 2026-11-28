export interface CartItemType {
  id: string;
  title: string;
  price: number;
  quantity: number;
}

export function formatBDT(amount: number): string {
  const rounded = Math.round(amount);
  return `৳${rounded.toLocaleString('en-US')}`;
}

export function calculateSubtotal(items: CartItemType[]): number {
  return items.reduce((acc, item) => acc + (item.price * Math.max(1, item.quantity)), 0);
}

export const VALID_COUPONS: Record<string, number> = {
  AURA10: 0.10,   // 10% discount
  VIP20: 0.20,    // 20% discount
  HOROLOGY: 0.15, // 15% discount
  BDWATCH: 0.10,  // 10% Bangladesh Watch Collectors Club discount
};

export function calculateDiscount(subtotal: number, couponCode: string): { discountAmount: number; isValid: boolean; percentage: number } {
  if (!couponCode) {
    return { discountAmount: 0, isValid: false, percentage: 0 };
  }
  const cleanCode = couponCode.trim().toUpperCase();
  const rate = VALID_COUPONS[cleanCode];
  if (rate) {
    const discountAmount = Math.round(subtotal * rate);
    return { discountAmount, isValid: true, percentage: Math.round(rate * 100) };
  }
  return { discountAmount: 0, isValid: false, percentage: 0 };
}

export function calculateShipping(location: 'inside' | 'outside'): number {
  return location === 'inside' ? 60 : 120;
}

export function calculateGrandTotal(subtotal: number, discountAmount: number, shipping: number): number {
  return Math.max(0, subtotal - discountAmount + shipping);
}

export function validatePhoneNumber(phone: string): boolean {
  const clean = phone.replace(/\D/g, '');
  // Must be 11 digits and start with 01
  return clean.length === 11 && /^01[3-9]\d{8}$/.test(clean);
}

export function generateWarrantySerial(seed: string | number): string {
  const suffix = typeof seed === 'number' ? seed.toString().padStart(4, '0') : seed.replace(/\D/g, '').slice(-4) || '7829';
  const randomAlpha = 'ATS' + Math.floor(100 + Math.random() * 900);
  return `ATS-2026-${suffix}-${randomAlpha.slice(-3)}`;
}

export interface OrderPayloadInput {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  watchTitle: string;
  quantity: number;
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  location: 'inside' | 'outside';
  shippingFee: number;
  grandTotal: number;
  notes?: string;
  warrantySerial: string;
  orderDate: string;
}

export interface GoogleSheetOrderPayload {
  orderNumber: string;
  name: string;
  phone: string;
  address: string;
  selectedWatch: string;
  shippingFee: number;
  grandTotal: number;
  quantity: number;
  subtotal: number;
  discount: number;
  couponCode: string;
  deliveryArea: string;
  notes: string;
  warrantySerial: string;
  orderDate: string;
}

export function buildOrderPayload(input: OrderPayloadInput): GoogleSheetOrderPayload {
  const qty = Math.max(1, Number(input.quantity) || 1);
  const selectedWatch = qty > 1 ? `${input.watchTitle} (${qty} pcs)` : input.watchTitle;
  return {
    orderNumber: input.orderNumber,
    name: String(input.customerName || '').trim(),
    phone: String(input.phone || '').trim(),
    address: String(input.address || '').trim(),
    selectedWatch,
    shippingFee: Number(input.shippingFee) || 0,
    grandTotal: Number(input.grandTotal) || 0,
    quantity: qty,
    subtotal: Number(input.subtotal) || 0,
    discount: Number(input.discountAmount) || 0,
    couponCode: input.couponCode || '',
    deliveryArea: input.location === 'inside' ? 'Inside City (৳60)' : 'Outside City (৳120)',
    notes: String(input.notes || '').trim(),
    warrantySerial: input.warrantySerial,
    orderDate: input.orderDate,
  };
}

export function calculateDiscountPercent(originalPrice: number, price: number): number {
  const orig = Number(originalPrice) || 0;
  const sale = Number(price) || 0;
  if (orig <= 0 || sale <= 0 || orig <= sale) return 0;
  return Math.round(((orig - sale) / orig) * 100);
}

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBanglaDigits(value: string | number): string {
  return String(value ?? '').replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)] ?? d);
}

export interface SeoSettings {
  title: string;
  description: string;
  keywords: string;
}

export const DEFAULT_SEO_SETTINGS: SeoSettings = {
  title: 'Aura Timepiece Studio | প্রিমিয়াম লাক্সারি ঘড়ির কালেকশন',
  description:
    'বাংলাদেশে ১০০% অরিজিনাল অটোমেটিক, ক্রোনোগ্রাফ ও মিনিমালিস্ট লাক্সারি ঘড়ির বিশ্বস্ত স্টুডিও — ২ বছরের আন্তর্জাতিক ওয়ারেন্টি ও ক্যাশ অন ডেলিভারি।',
  keywords:
    'Aura Timepiece Studio, luxury watch Bangladesh, automatic watch Dhaka, chronograph watch BD, sapphire crystal watch, প্রিমিয়াম ঘড়ি, লাক্সারি ঘড়ি',
};

export function parseKeywordsList(keywordsRaw: string): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const part of String(keywordsRaw || '').split(/[,،\n]+/)) {
    const cleaned = part.trim();
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(cleaned);
    }
  }
  return result;
}

export function normalizeSeoSettings(
  input: Partial<SeoSettings> | null | undefined,
  fallback: SeoSettings = DEFAULT_SEO_SETTINGS
): SeoSettings {
  const safeInput = input && typeof input === 'object' ? input : {};
  const title = typeof safeInput.title === 'string' && safeInput.title.trim() ? safeInput.title.trim() : fallback.title;
  const description =
    typeof safeInput.description === 'string' && safeInput.description.trim()
      ? safeInput.description.trim()
      : fallback.description;
  const rawKeywords =
    typeof safeInput.keywords === 'string' ? parseKeywordsList(safeInput.keywords).join(', ') : '';
  const keywords = rawKeywords || fallback.keywords;
  return { title, description, keywords };
}

export interface SeoHealthSummary {
  titleLength: number;
  titleStatus: 'optimal' | 'short' | 'long';
  descriptionLength: number;
  descriptionStatus: 'optimal' | 'short' | 'long';
  keywordCount: number;
}

export function evaluateSeoHealth(seo: SeoSettings): SeoHealthSummary {
  const titleLength = String(seo.title || '').trim().length;
  const descriptionLength = String(seo.description || '').trim().length;
  const keywordCount = parseKeywordsList(seo.keywords).length;

  const titleStatus = titleLength >= 30 && titleLength <= 60 ? 'optimal' : titleLength < 30 ? 'short' : 'long';
  const descriptionStatus =
    descriptionLength >= 120 && descriptionLength <= 160 ? 'optimal' : descriptionLength < 120 ? 'short' : 'long';

  return {
    titleLength,
    titleStatus,
    descriptionLength,
    descriptionStatus,
    keywordCount,
  };
}

