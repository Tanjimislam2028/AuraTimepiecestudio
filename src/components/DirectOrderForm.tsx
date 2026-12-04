import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  Truck,
  User,
  Phone,
  MapPin,
  Tag,
  X,
  Check,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { Watch, Order } from '../types/watch.ts';
import {
  calculateDiscount,
  calculateGrandTotal,
  formatBDT,
  validatePhoneNumber,
  generateWarrantySerial,
  VALID_COUPONS,
} from '../utils/shopCalculations.ts';
import { AuraSupabase } from '../lib/supabase.ts';
import { resolveWatchImage } from '../utils/imageResolver.ts';

interface DirectOrderFormProps {
  watches: Watch[];
  preSelectedWatchId?: string;
  preSelectedQty?: number;
  preSelectedLocation?: 'inside' | 'outside';
  preSelectedCoupon?: string;
  insideCityFee?: number;
  outsideCityFee?: number;
  activePromoCode?: string;
  promoDiscountPercent?: number;
  hotlinePhone?: string;
  onOrderPlaced: (order: Order) => void;
}

export const DirectOrderForm: React.FC<DirectOrderFormProps> = ({
  watches,
  preSelectedWatchId,
  preSelectedQty,
  preSelectedLocation,
  preSelectedCoupon,
  insideCityFee = 60,
  outsideCityFee = 120,
  activePromoCode = 'AURA10',
  promoDiscountPercent = 10,
  hotlinePhone = '+8801861321806',
  onOrderPlaced,
}) => {
  const [selectedWatchId, setSelectedWatchId] = useState<string>(
    preSelectedWatchId || watches[0]?.id || ''
  );
  const [quantity, setQuantity] = useState(preSelectedQty || 1);
  const [location, setLocation] = useState<'inside' | 'outside'>(preSelectedLocation || 'inside');
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const [couponInput, setCouponInput] = useState(preSelectedCoupon || '');
  const [appliedCoupon, setAppliedCoupon] = useState(preSelectedCoupon || '');
  const [couponFeedback, setCouponFeedback] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const [phoneError, setPhoneError] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (preSelectedWatchId) {
      setSelectedWatchId(preSelectedWatchId);
    } else if (!selectedWatchId && watches[0]?.id) {
      setSelectedWatchId(watches[0].id);
    }
  }, [preSelectedWatchId, watches, selectedWatchId]);

  useEffect(() => {
    if (preSelectedQty && preSelectedQty > 0) setQuantity(preSelectedQty);
  }, [preSelectedQty]);

  useEffect(() => {
    if (preSelectedLocation) setLocation(preSelectedLocation);
  }, [preSelectedLocation]);

  useEffect(() => {
    if (preSelectedCoupon) {
      setCouponInput(preSelectedCoupon);
      setAppliedCoupon(preSelectedCoupon);
    }
  }, [preSelectedCoupon]);

  const selectedWatch = watches.find((w) => w.id === selectedWatchId) || watches[0];
  const itemPrice = selectedWatch ? selectedWatch.price : 0;
  const subtotal = itemPrice * quantity;

  const evaluatePromo = (sub: number, code: string) => {
    const clean = code.trim().toUpperCase();
    if (!clean) return { discountAmount: 0, isValid: false, percentage: 0 };
    if (activePromoCode && clean === activePromoCode.trim().toUpperCase() && promoDiscountPercent > 0) {
      const pct = promoDiscountPercent;
      return {
        discountAmount: Math.round(sub * (pct / 100)),
        isValid: true,
        percentage: pct,
      };
    }
    if (VALID_COUPONS[clean]) {
      return calculateDiscount(sub, clean);
    }
    return { discountAmount: 0, isValid: false, percentage: 0 };
  };

  const discountInfo = appliedCoupon
    ? evaluatePromo(subtotal, appliedCoupon)
    : { discountAmount: 0, isValid: false, percentage: 0 };
  const shippingFee = location === 'inside' ? insideCityFee : outsideCityFee;
  const grandTotal = calculateGrandTotal(subtotal, discountInfo.discountAmount, shippingFee);

  const handlePhoneChange = (val: string) => {
    const sanitized = val.replace(/[^\d+\s-]/g, '');
    setPhoneNumber(sanitized);
    if (sanitized.trim().length > 0 && !validatePhoneNumber(sanitized)) {
      setPhoneError('সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01861321806)');
    } else {
      setPhoneError('');
    }
  };

  const handleApplyCoupon = (codeToApply?: string) => {
    const targetCode = (codeToApply !== undefined ? codeToApply : couponInput)
      .trim()
      .toUpperCase();
    if (!targetCode) {
      setAppliedCoupon('');
      setCouponFeedback(null);
      return;
    }

    const check = evaluatePromo(1000, targetCode);
    if (check.isValid) {
      setAppliedCoupon(targetCode);
      setCouponInput(targetCode);
      setCouponFeedback({
        message: `✓ প্রমো কোড '${targetCode}' প্রয়োগ হয়েছে! ${check.percentage}% মূল্যছাড় পাবেন।`,
        type: 'success',
      });
    } else {
      setAppliedCoupon('');
      setCouponFeedback({
        message: `✗ প্রমো কোডটি সঠিক নয়। '${activePromoCode || 'AURA10'}' বা 'VIP20' ব্যবহার করুন।`,
        type: 'error',
      });
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon('');
    setCouponInput('');
    setCouponFeedback(null);
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setFormError('');

    if (!customerName.trim()) {
      setFormError('অনুগ্রহ করে আপনার পুরো নাম লিখুন।');
      return;
    }
    if (!validatePhoneNumber(phoneNumber)) {
      setPhoneError('১১ ডিজিটের সঠিক বাংলাদেশি মোবাইল নম্বর প্রয়োজন (যেমন: 01861321806)।');
      setFormError('সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন।');
      return;
    }
    if (!address.trim() || address.trim().length < 6) {
      setFormError('অনুগ্রহ করে সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন (বাসা, রোড, এলাকা, থানা ও জেলা)।');
      return;
    }
    if (!selectedWatch) {
      setFormError('অনুগ্রহ করে একটি ঘড়ির মডেল নির্বাচন করুন।');
      return;
    }

    setIsSubmitting(true);

    const rand4 = Math.floor(1000 + Math.random() * 9000);
    const orderId =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `ord-${Date.now()}-${rand4}`;
    const orderNumber = `ATS-${rand4}`;
    const warrantySerial = generateWarrantySerial(rand4);
    const cleanPhone = phoneNumber.replace(/\D/g, '').slice(-11);
    const currentDate = new Date().toISOString().replace('T', ' ').slice(0, 16);

    try {
      const created = await AuraSupabase.createOrder({
        id: orderId,
        orderNumber,
        customerName: customerName.trim(),
        phone: cleanPhone,
        address: address.trim(),
        watchId: selectedWatch.id,
        watchTitle: selectedWatch.title,
        quantity,
        location,
        shippingFee,
        subtotal,
        discount: discountInfo.discountAmount,
        couponCode: appliedCoupon || undefined,
        grandTotal,
        paymentMethod: 'ক্যাশ অন ডেলিভারি (COD)',
        warrantySerial,
        notes: notes.trim(),
      });

      const confirmedOrder: Order = {
        id: orderId,
        orderNumber: created.orderNumber || orderNumber,
        customerName: customerName.trim(),
        phone: cleanPhone,
        address: address.trim(),
        watchTitle: selectedWatch.title,
        watchId: selectedWatch.id,
        quantity,
        location,
        deliveryArea: location === 'inside' ? 'Inside City' : 'Outside City',
        courierName:
          location === 'inside'
            ? 'অরা এক্সপ্রেস সিটি রাইডার'
            : 'স্টেডফাস্ট কুরিয়ার এক্সপ্রেস',
        shippingFee,
        subtotal,
        discount: discountInfo.discountAmount,
        couponCode: appliedCoupon || undefined,
        grandTotal,
        paymentMethod: 'ক্যাশ অন ডেলিভারি (COD)',
        orderDate: currentDate,
        warrantySerial,
        status: 'Order Placed',
        notes: notes.trim(),
        isFullReceipt: true,
      };

      onOrderPlaced(confirmedOrder);
      setCustomerName('');
      setPhoneNumber('');
      setAddress('');
      setNotes('');
      setQuantity(1);
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'অর্ডার জমা দিতে সমস্যা হয়েছে।';
      console.error('COD Checkout Error:', message, err);
      setFormError(
        `দুঃখিত, অর্ডারটি সার্ভারে সংরক্ষণ করা যায়নি (${message})। অনুগ্রহ করে আবার চেষ্টা করুন বা হটলাইনে (${hotlinePhone}) যোগাযোগ করুন।`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="direct-order-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        className="aura-card relative rounded-3xl overflow-hidden p-6 sm:p-10 lg:p-12"
        style={{ borderColor: 'var(--theme-accent-35)' }}
      >
        <div
          className="absolute top-0 right-0 w-72 h-72 rounded-full blur-[120px] pointer-events-none opacity-15"
          style={{ backgroundColor: 'var(--theme-accent)' }}
        />

        <div className="text-center max-w-3xl mx-auto mb-10 relative z-10">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-bold mb-2.5"
            style={{
              backgroundColor: 'var(--theme-accent-10)',
              borderColor: 'var(--theme-accent-35)',
              color: 'var(--theme-accent)',
            }}
          >
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span>১০০% অগ্রিম টাকা ছাড়া ক্যাশ অন ডেলিভারি (COD)</span>
          </div>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-['Outfit',sans-serif]"
            style={{ color: 'var(--theme-text)' }}
          >
            সরাসরি ক্যাশ অন ডেলিভারি অর্ডার ফরম
          </h2>
          <p
            className="text-xs sm:text-sm mt-2"
            style={{ color: 'var(--theme-text-muted)' }}
          >
            নিচের ফর্মটি পূরণ করে অর্ডার কনফার্ম করলে সাথে সাথে ডিজিটাল ক্যাশ মেমো ও ২ বছরের ওয়ারেন্টি সিরিয়াল তৈরি হয়ে যাবে।
          </p>
        </div>

        {formError && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-400 text-xs flex items-center gap-2 max-w-2xl mx-auto">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <form
          onSubmit={handleSubmitOrder}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10"
        >
          {/* Left Column: Customer & Product Inputs */}
          <div className="lg:col-span-7 space-y-5">
            {/* 1. Watch Selector */}
            <div>
              <label
                htmlFor="watch-selector"
                className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5"
                style={{ color: 'var(--theme-text)' }}
              >
                <ShoppingBag className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent)' }} />
                <span>১. ঘড়ির মডেল নির্বাচন করুন</span>
              </label>
              <select
                id="watch-selector"
                value={selectedWatchId}
                onChange={(e) => setSelectedWatchId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm font-medium border focus:outline-none cursor-pointer"
                style={{
                  backgroundColor: 'var(--theme-bg)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text)',
                }}
              >
                {watches.map((w) => (
                  <option
                    key={w.id}
                    value={w.id}
                    style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}
                  >
                    {w.title} — {formatBDT(w.price)} ({w.caseDiameter})
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Quantity & Delivery Area */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  className="text-xs font-bold uppercase tracking-wider block mb-2"
                  style={{ color: 'var(--theme-text)' }}
                >
                  পরিমাণ (Quantity)
                </label>
                <div
                  className="flex items-center border rounded-xl overflow-hidden h-12"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 h-full font-bold text-base transition-colors"
                    style={{ color: 'var(--theme-text)' }}
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span
                    className="flex-1 text-center font-extrabold text-sm tabular-nums"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity(Math.min(Math.max(1, selectedWatch?.stockCount || 10), quantity + 1))
                    }
                    className="px-4 h-full font-bold text-base transition-colors"
                    style={{ color: 'var(--theme-text)' }}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label
                  className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5"
                  style={{ color: 'var(--theme-text)' }}
                >
                  <Truck className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent)' }} />
                  <span>২. ডেলিভারি এলাকা</span>
                </label>
                <div className="grid grid-cols-2 gap-2 h-12">
                  <button
                    type="button"
                    onClick={() => setLocation('inside')}
                    className="rounded-xl border text-xs font-bold px-2 flex flex-col justify-center items-center transition-all"
                    style={{
                      backgroundColor:
                        location === 'inside' ? 'var(--theme-accent-15)' : 'var(--theme-bg)',
                      borderColor:
                        location === 'inside' ? 'var(--theme-accent)' : 'var(--theme-border)',
                      color:
                        location === 'inside' ? 'var(--theme-accent)' : 'var(--theme-text-muted)',
                    }}
                  >
                    <span>ঢাকা সিটি</span>
                    <span className="text-[10px] font-medium">
                      {formatBDT(insideCityFee)} · ২৪ঘণ্টা
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLocation('outside')}
                    className="rounded-xl border text-xs font-bold px-2 flex flex-col justify-center items-center transition-all"
                    style={{
                      backgroundColor:
                        location === 'outside' ? 'var(--theme-accent-15)' : 'var(--theme-bg)',
                      borderColor:
                        location === 'outside' ? 'var(--theme-accent)' : 'var(--theme-border)',
                      color:
                        location === 'outside' ? 'var(--theme-accent)' : 'var(--theme-text-muted)',
                    }}
                  >
                    <span>ঢাকার বাইরে</span>
                    <span className="text-[10px] font-medium">
                      {formatBDT(outsideCityFee)} · সারা দেশ
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* 3. Promo Code Box */}
            <div
              className="p-4 rounded-2xl border space-y-2.5"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <label
                  htmlFor="promo-code-input"
                  className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  <Tag className="w-3.5 h-3.5" />
                  <span>প্রমো কোড (Promo Code)</span>
                </label>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const code = activePromoCode || 'AURA10';
                      setCouponInput(code);
                      handleApplyCoupon(code);
                    }}
                    className="text-[10px] px-2 py-0.5 rounded border font-mono flex items-center gap-1"
                    style={{
                      backgroundColor: 'var(--theme-surface)',
                      borderColor: 'var(--theme-accent-35)',
                      color: 'var(--theme-accent)',
                    }}
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>{activePromoCode || 'AURA10'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCouponInput('VIP20');
                      handleApplyCoupon('VIP20');
                    }}
                    className="text-[10px] px-2 py-0.5 rounded border font-mono flex items-center gap-1"
                    style={{
                      backgroundColor: 'var(--theme-surface)',
                      borderColor: 'var(--theme-accent-35)',
                      color: 'var(--theme-accent)',
                    }}
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>VIP20</span>
                  </button>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    id="promo-code-input"
                    type="text"
                    placeholder="প্রমো কোড লিখুন (যেমন: AURA10)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs uppercase font-mono border focus:outline-none"
                    style={{
                      backgroundColor: 'var(--theme-surface)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text)',
                    }}
                  />
                  {couponInput && (
                    <button
                      type="button"
                      onClick={() => setCouponInput('')}
                      className="absolute right-3 top-2.5"
                      style={{ color: 'var(--theme-text-muted)' }}
                      aria-label="Clear coupon input"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {appliedCoupon ? (
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    className="px-4 py-2.5 bg-rose-500/15 text-rose-400 border border-rose-500/40 rounded-xl text-xs font-bold"
                  >
                    মুছে ফেলুন
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleApplyCoupon()}
                    className="aura-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold"
                  >
                    প্রয়োগ করুন
                  </button>
                )}
              </div>

              {couponFeedback && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-medium flex items-center gap-2 ${
                    couponFeedback.type === 'success'
                      ? 'bg-emerald-500/15 border border-emerald-500/35 text-emerald-400'
                      : 'bg-rose-500/15 border border-rose-500/35 text-rose-400'
                  }`}
                >
                  {couponFeedback.type === 'success' ? (
                    <Check className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{couponFeedback.message}</span>
                </div>
              )}
            </div>

            {/* 4. Customer Details */}
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="customer-name"
                  className="text-xs font-bold uppercase tracking-wider mb-1.5 flex items-center gap-1.5"
                  style={{ color: 'var(--theme-text)' }}
                >
                  <User className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent)' }} />
                  <span>গ্রাহকের পুরো নাম</span>
                </label>
                <input
                  id="customer-name"
                  type="text"
                  placeholder="যেমন: তানভীর চৌধুরী"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm border focus:outline-none"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="customer-phone"
                    className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                    style={{ color: 'var(--theme-text)' }}
                  >
                    <Phone className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent)' }} />
                    <span>১১ ডিজিটের মোবাইল নম্বর</span>
                  </label>
                  <span
                    className="text-[10px] font-mono"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    01XXXXXXXXX
                  </span>
                </div>
                <input
                  id="customer-phone"
                  type="tel"
                  placeholder="01861321806"
                  value={phoneNumber}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  required
                  maxLength={14}
                  className="w-full px-4 py-3 rounded-xl text-sm border focus:outline-none font-mono"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: phoneError ? '#E11D48' : 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
                {phoneError && (
                  <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{phoneError}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="customer-address"
                  className="text-xs font-bold uppercase tracking-wider mb-1.5 flex items-center gap-1.5"
                  style={{ color: 'var(--theme-text)' }}
                >
                  <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent)' }} />
                  <span>সম্পূর্ণ ডেলিভারি ঠিকানা</span>
                </label>
                <textarea
                  id="customer-address"
                  rows={2}
                  placeholder="বাসা/ফ্ল্যাট নং, রোড নং, এলাকা, থানা ও জেলা"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm border focus:outline-none resize-none"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="customer-notes"
                  className="text-xs font-medium block mb-1"
                  style={{ color: 'var(--theme-text-muted)' }}
                >
                  বিশেষ নির্দেশনা (ঐচ্ছিক)
                </label>
                <input
                  id="customer-notes"
                  type="text"
                  placeholder="যেমন: ডেলিভারির আগে অনুগ্রহ করে কল দেবেন"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs border focus:outline-none"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Live Order Summary */}
          <div className="lg:col-span-5">
            <div
              className="p-6 rounded-2xl border space-y-5 sticky top-28"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-accent-35)',
              }}
            >
              <div
                className="flex items-center justify-between pb-3 border-b"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <h3
                  className="text-sm font-bold uppercase tracking-wider"
                  style={{ color: 'var(--theme-text)' }}
                >
                  মূল্য বিবরণী (Summary)
                </h3>
                <span className="aura-status-verified text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                  ক্যাশ অন ডেলিভারি
                </span>
              </div>

              {selectedWatch && (
                <div
                  className="flex gap-3.5 items-center p-3 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                  }}
                >
                  <div
                    className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border"
                    style={{ borderColor: 'var(--theme-border)' }}
                  >
                    <img
                      src={resolveWatchImage(selectedWatch.image)}
                      alt={selectedWatch.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4
                      className="text-xs font-bold truncate"
                      style={{ color: 'var(--theme-text)' }}
                    >
                      {selectedWatch.title}
                    </h4>
                    <p
                      className="text-[11px] mt-0.5 truncate"
                      style={{ color: 'var(--theme-text-muted)' }}
                    >
                      {selectedWatch.caseDiameter} · {selectedWatch.glass}
                    </p>
                    <span
                      className="text-xs font-extrabold mt-1 block tabular-nums"
                      style={{ color: 'var(--theme-accent)' }}
                    >
                      {formatBDT(selectedWatch.price)} × {quantity}
                    </span>
                  </div>
                </div>
              )}

              <div
                className="space-y-2 text-xs pt-2 border-t"
                style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}
              >
                <div className="flex justify-between">
                  <span>ঘড়ির মূল্য ({quantity}টি)</span>
                  <span className="font-bold tabular-nums" style={{ color: 'var(--theme-text)' }}>
                    {formatBDT(subtotal)}
                  </span>
                </div>

                {discountInfo.discountAmount > 0 && (
                  <div className="flex justify-between text-[#10B981] font-semibold">
                    <span>
                      প্রমো কোড ছাড় ({appliedCoupon} · {discountInfo.percentage}%)
                    </span>
                    <span className="tabular-nums">-{formatBDT(discountInfo.discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>
                    ডেলিভারি চার্জ ({location === 'inside' ? 'ঢাকা সিটি' : 'ঢাকার বাইরে'})
                  </span>
                  <span className="font-bold tabular-nums" style={{ color: 'var(--theme-text)' }}>
                    {formatBDT(shippingFee)}
                  </span>
                </div>

                <div
                  className="pt-3 border-t flex justify-between items-baseline"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <div>
                    <span className="text-sm font-bold block" style={{ color: 'var(--theme-text)' }}>
                      সর্বমোট প্রদেয় টাকা
                    </span>
                    <span className="text-[10px]" style={{ color: 'var(--theme-text-muted)' }}>
                      প্যাকেট খুলে দেখে পেমেন্ট দিন
                    </span>
                  </div>
                  <span
                    className="text-2xl font-extrabold font-['Outfit',sans-serif] tabular-nums"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {formatBDT(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="aura-btn-primary w-full py-4 px-5 font-extrabold rounded-xl text-sm tracking-wide flex items-center justify-center gap-2 active:scale-95 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>অর্ডার কনফার্ম হচ্ছে...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>অর্ডার কনফার্ম করুন (COD)</span>
                  </>
                )}
              </button>

              <div
                className="space-y-1.5 pt-2 border-t text-[11px]"
                style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--theme-accent)' }} />
                  <span>অর্ডার কনফার্ম হলেই ডিজিটাল ক্যাশ মেমো ও ২ বছর ওয়ারেন্টি কার্ড পাবেন</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                  <span>সাপোর্ট হটলাইন: {hotlinePhone}</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
