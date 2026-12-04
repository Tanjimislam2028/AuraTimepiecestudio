import React, { useState, useEffect } from 'react';
import { MessageCircle, ShieldCheck, CheckCircle2, AlertCircle, ShoppingBag, Truck, User, Phone, MapPin, Tag, X, Check } from 'lucide-react';
import { Watch, Order } from '../types/watch.ts';
import {
  calculateShipping,
  calculateDiscount,
  calculateGrandTotal,
  formatBDT,
  validatePhoneNumber,
  generateWarrantySerial,
} from '../utils/shopCalculations.ts';

interface DirectOrderFormProps {
  watches: Watch[];
  preSelectedWatchId?: string;
  onOrderPlaced: (order: Order) => void;
}

export const DirectOrderForm: React.FC<DirectOrderFormProps> = ({
  watches,
  preSelectedWatchId,
  onOrderPlaced,
}) => {
  const [selectedWatchId, setSelectedWatchId] = useState<string>(
    preSelectedWatchId || watches[0]?.id || ''
  );
  const [quantity, setQuantity] = useState(1);
  const [location, setLocation] = useState<'inside' | 'outside'>('inside');
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  // Promo Code States
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [phoneError, setPhoneError] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (preSelectedWatchId) {
      setSelectedWatchId(preSelectedWatchId);
    }
  }, [preSelectedWatchId]);

  const selectedWatch = watches.find((w) => w.id === selectedWatchId) || watches[0];
  const itemPrice = selectedWatch ? selectedWatch.price : 0;
  const subtotal = itemPrice * quantity;
  const discountInfo = appliedCoupon
    ? calculateDiscount(subtotal, appliedCoupon)
    : { discountAmount: 0, isValid: false, percentage: 0 };
  const shippingFee = calculateShipping(location);
  const grandTotal = calculateGrandTotal(subtotal, discountInfo.discountAmount, shippingFee);

  const handlePhoneChange = (val: string) => {
    setPhoneNumber(val);
    if (val.length > 0 && !validatePhoneNumber(val)) {
      setPhoneError('অনুগ্রহ করে সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর লিখুন (যেমন: 01861321806)');
    } else {
      setPhoneError('');
    }
  };

  const handleApplyCoupon = (codeToApply?: string) => {
    const targetCode = (codeToApply !== undefined ? codeToApply : couponInput).trim().toUpperCase();
    if (!targetCode) {
      setAppliedCoupon('');
      setCouponFeedback(null);
      return;
    }

    const check = calculateDiscount(1000, targetCode);
    if (check.isValid) {
      setAppliedCoupon(targetCode);
      setCouponInput(targetCode);
      setCouponFeedback({
        message: `✓ প্রমো কোড '${targetCode}' সফলভাবে প্রয়োগ হয়েছে! ${check.percentage}% মূল্যছাড় উপভোগ করুন। (${check.percentage}% Discount Applied)`,
        type: 'success',
      });
    } else {
      setAppliedCoupon('');
      setCouponFeedback({
        message: "✗ দুঃখিত, প্রমো কোডটি সঠিক নয়। ১০% ছাড়ের জন্য 'AURA10' বা ২০% ছাড়ের জন্য 'VIP20' কোডটি ব্যবহার করুন।",
        type: 'error',
      });
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon('');
    setCouponInput('');
    setCouponFeedback(null);
  };

  const handleConfirmWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!customerName.trim()) {
      setFormError('অনুগ্রহ করে আপনার পুরো নাম লিখুন (Please enter your full name).');
      return;
    }
    if (!validatePhoneNumber(phoneNumber)) {
      setPhoneError('১১ ডিজিটের সঠিক মোবাইল নম্বর প্রয়োজন (যেমন: 01861321806)।');
      return;
    }
    if (!address.trim() || address.trim().length < 8) {
      setFormError('অনুগ্রহ করে সম্পূর্ণ ডেলিভারি ঠিকানা প্রদান করুন (বাসা নং, রোড নং, এলাকা, থানা ও জেলা)।');
      return;
    }
    if (!selectedWatch) {
      setFormError('অনুগ্রহ করে একটি ঘড়ি নির্বাচন করুন।');
      return;
    }

    const orderIdNum = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `ATS-${orderIdNum}`;
    const warrantySerial = generateWarrantySerial(orderIdNum);
    const currentDate = new Date().toISOString().replace('T', ' ').slice(0, 16);

    const newOrder: Order = {
      id: `ord-${orderIdNum}`,
      orderNumber,
      customerName: customerName.trim(),
      phone: phoneNumber.trim(),
      address: address.trim(),
      watchTitle: selectedWatch.title,
      watchId: selectedWatch.id,
      quantity,
      location,
      shippingFee,
      subtotal,
      discount: discountInfo.discountAmount,
      couponCode: appliedCoupon || undefined,
      grandTotal,
      paymentMethod: 'Cash on Delivery (COD)',
      orderDate: currentDate,
      warrantySerial,
      status: 'Order Placed',
      notes: notes.trim(),
    };

    // Format WhatsApp message with rich bilingual context
    const messageLines = [
      `🌟 *নতুন লাক্সারি ঘড়ির অর্ডার - AURA TIMEPIECE STUDIO* 🌟`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `📦 *অর্ডার কোড (Order No):* ${orderNumber}`,
      `🛡️ *ডিজিটাল ওয়ারেন্টি সিরিয়াল:* ${warrantySerial}`,
      `⌚ *নির্বাচিত ঘড়ি (Watch Model):* ${selectedWatch.title}`,
      `📏 *স্পেসিফিকেশন (Specs):* ${selectedWatch.caseDiameter} | ${selectedWatch.strapMaterial}`,
      `🔢 *পরিমাণ (Quantity):* ${quantity} টি`,
      `💰 *সাবটোটাল (Subtotal):* ${formatBDT(subtotal)}`,
      discountInfo.discountAmount > 0
        ? `🎟️ *প্রমো কোড (${appliedCoupon}) ছাড় (${discountInfo.percentage}%):* -${formatBDT(discountInfo.discountAmount)}`
        : null,
      `🚚 *ডেলিভারি চার্জ (${location === 'inside' ? 'ঢাকা সিটির ভেতরে' : 'ঢাকার বাইরে সারা বাংলাদেশ'}):* ${formatBDT(shippingFee)}`,
      `💵 *সর্বমোট প্রদেয় টাকা (Grand Total):* ${formatBDT(grandTotal)}`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `👤 *গ্রাহকের নাম (Customer):* ${customerName.trim()}`,
      `📞 *মোবাইল নম্বর (Phone):* ${phoneNumber.trim()}`,
      `📍 *ডেলিভারি ঠিকানা (Address):* ${address.trim()}`,
      notes.trim() ? `📝 *বিশেষ নির্দেশনা (Notes):* ${notes.trim()}` : null,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `🔒 *পেমেন্ট পদ্ধতি:* ১০০% ক্যাশ অন ডেলিভারি (প্যাকেট খুলে চেক করে মূল্য দিন)`,
      `📜 *ওয়ারেন্টি:* ২ বছরের আন্তর্জাতিক অফিসিয়াল ওয়ারেন্টি অন্তর্ভুক্ত`,
    ].filter(Boolean);

    const encodedMessage = encodeURIComponent(messageLines.join('\n'));
    const whatsappUrl = `https://wa.me/8801861321806?text=${encodedMessage}`;

    // Place order in app state
    onOrderPlaced(newOrder);

    // Open WhatsApp link in new tab or window
    try {
      window.open(whatsappUrl, '_blank');
    } catch {
      window.location.href = whatsappUrl;
    }
  };

  return (
    <section id="direct-order-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0a132c] via-[#080f24] to-[#070b1a] border border-cyan-500/25 p-6 sm:p-10 lg:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8),0_0_50px_-10px_rgba(56,189,248,0.2)]">
        
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>সরাসরি হোয়াটসঅ্যাপ বুকিং · Direct WhatsApp Order</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit',sans-serif]">
            ক্যাশ অন ডেলিভারি ও হোয়াটসঅ্যাপ অর্ডার ফরম
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2">
            কোনো অগ্রিম পেমেন্ট বা কার্ড প্রয়োজন নেই। আপনার তথ্য দিন, আমাদের অফিসিয়াল হোয়াটসঅ্যাপে (
            <span className="text-cyan-400 font-mono">+8801861321806</span>
            ) তাৎক্ষণিক অর্ডার নিশ্চিত করুন এবং ডেলিভারিম্যানের সামনে প্যাকেট খুলে চেক করে মূল্য পরিশোধ করুন।
          </p>
        </div>

        {formError && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2 max-w-xl mx-auto">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleConfirmWhatsAppOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Inputs (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* 1. Watch Selector */}
            <div>
              <label htmlFor="watch-selector" className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5 text-cyan-400" />
                <span>১. ঘড়ির মডেল নির্বাচন করুন (Select Timepiece Model)</span>
              </label>
              <div className="relative">
                <select
                  id="watch-selector"
                  value={selectedWatchId}
                  onChange={(e) => setSelectedWatchId(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0c1633] border border-cyan-500/25 rounded-xl text-sm text-white font-medium focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 cursor-pointer"
                >
                  {watches.map((w) => (
                    <option key={w.id} value={w.id} className="bg-[#0c1633] text-white">
                      {w.title} — {formatBDT(w.price)} ({w.caseDiameter} | {w.strapMaterial})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 2. Quantity and Delivery Zone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Quantity */}
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                  পরিমাণ (Quantity)
                </label>
                <div className="flex items-center border border-cyan-500/25 rounded-xl overflow-hidden bg-[#0c1633] h-11">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 text-base font-bold transition-colors"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-bold text-cyan-300 text-sm tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.min(selectedWatch?.stockCount || 10, quantity + 1))}
                    className="px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 text-base font-bold transition-colors"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Delivery Zone Selector */}
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>২. ডেলিভারি এলাকা (Delivery Zone)</span>
                </label>
                <div className="grid grid-cols-2 gap-2 h-11">
                  <button
                    type="button"
                    onClick={() => setLocation('inside')}
                    className={`rounded-xl border text-xs font-semibold px-2 flex flex-col justify-center items-center transition-all ${
                      location === 'inside'
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm'
                        : 'bg-[#0c1633] border-cyan-500/20 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>ঢাকা সিটির ভেতরে</span>
                    <span className="text-[10px] text-cyan-400 font-normal">৳৬০ · ২৪ঘণ্টা এক্সপ্রেস</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLocation('outside')}
                    className={`rounded-xl border text-xs font-semibold px-2 flex flex-col justify-center items-center transition-all ${
                      location === 'outside'
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm'
                        : 'bg-[#0c1633] border-cyan-500/20 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>ঢাকার বাইরে সমগ্র বাংলাদেশ</span>
                    <span className="text-[10px] text-cyan-400 font-normal">৳১২০ · কুরিয়ার COD</span>
                  </button>
                </div>
              </div>

            </div>

            {/* 3. Promo Code Option Module (Requested) */}
            <div className="p-4 rounded-2xl bg-[#09122c] border border-cyan-500/25 space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="promo-code-input" className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-cyan-400" />
                  <span>প্রমো কোড বা ভাউচার (Promo / Coupon Code)</span>
                </label>
              </div>

              {/* Promo input & Apply button */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    id="promo-code-input"
                    type="text"
                    placeholder="প্রমো কোড লিখুন (যেমন: AURA10)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#070d20] border border-cyan-500/30 rounded-xl text-xs text-white placeholder-slate-500 uppercase font-mono focus:outline-none focus:border-cyan-400"
                  />
                  {couponInput && (
                    <button
                      type="button"
                      onClick={() => setCouponInput('')}
                      className="absolute right-3 top-3 text-slate-400 hover:text-white"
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
                    className="px-4 py-2.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    মুছে ফেলুন
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleApplyCoupon()}
                    className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
                  >
                    প্রয়োগ করুন
                  </button>
                )}
              </div>



              {/* Promo Code Feedback Message */}
              {couponFeedback && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-medium flex items-center gap-2 ${
                    couponFeedback.type === 'success'
                      ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-300'
                      : 'bg-rose-500/15 border border-rose-500/30 text-rose-300'
                  }`}
                >
                  {couponFeedback.type === 'success' ? (
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                  <span>{couponFeedback.message}</span>
                </div>
              )}
            </div>

            {/* Customer Information Inputs */}
            <div className="space-y-4 pt-2">
              
              {/* Full Name */}
              <div>
                <label htmlFor="customer-name" className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  <span>গ্রাহকের পুরো নাম (Customer Full Name)</span>
                </label>
                <input
                  id="customer-name"
                  type="text"
                  placeholder="যেমন: তানভীর চৌধুরী / Asif Mahmud"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-[#0c1633] border border-cyan-500/25 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              {/* 11-Digit Phone Number */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="customer-phone" className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-cyan-400" />
                    <span>১১ ডিজিটের মোবাইল নম্বর (COD কনফার্মেশনের জন্য)</span>
                  </label>
                  <span className="text-[10px] text-cyan-400 font-mono">যেমন: 01861321806</span>
                </div>
                <input
                  id="customer-phone"
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  value={phoneNumber}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  required
                  maxLength={11}
                  className={`w-full px-4 py-2.5 bg-[#0c1633] border rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none font-mono ${
                    phoneError ? 'border-rose-500 focus:border-rose-500' : 'border-cyan-500/25 focus:border-cyan-400'
                  }`}
                />
                {phoneError && (
                  <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{phoneError}</span>
                  </p>
                )}
              </div>

              {/* Complete Delivery Address */}
              <div>
                <label htmlFor="customer-address" className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>সম্পূর্ণ ডেলিভারি ঠিকানা (Detailed Delivery Address)</span>
                </label>
                <textarea
                  id="customer-address"
                  rows={2}
                  placeholder="বাসা/ফ্ল্যাট নং, রোড নং, এলাকা/সেক্টর, থানা ও জেলা (যেমন: ফ্ল্যাট ৪বি, বাড়ি ১২, রোড ৫, ধানমন্ডি, ঢাকা)"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-[#0c1633] border border-cyan-500/25 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 resize-none"
                />
              </div>

              {/* Optional Notes */}
              <div>
                <label htmlFor="customer-notes" className="text-xs font-medium text-slate-400 block mb-1">
                  বিশেষ নির্দেশনা / ডেলিভারি সময় (ঐচ্ছিক / Optional Notes)
                </label>
                <input
                  id="customer-notes"
                  type="text"
                  placeholder="যেমন: বিকেলে ৩টার পর ডেলিভারি দিলে ভালো হয় অথবা আসার পূর্বে ফোন দিবেন"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-2 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

            </div>
          </div>

          {/* Right Column: Dynamic Pricing Summary Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0d1736] border border-cyan-500/30 p-6 space-y-5 sticky top-28 shadow-xl">
              
              <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-3 border-b border-cyan-500/15 flex items-center justify-between">
                <span>মূল্য বিবরণী (Pricing Summary)</span>
                <span className="text-[11px] text-cyan-400 font-mono bg-cyan-500/20 px-2 py-0.5 rounded border border-cyan-500/30">
                  ১০০% ক্যাশ অন ডেলিভারি
                </span>
              </h3>

              {/* Selected Watch Preview */}
              {selectedWatch && (
                <div className="flex gap-3.5 items-center p-3 rounded-xl bg-[#070d20] border border-cyan-500/15">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-black shrink-0 border border-cyan-500/20">
                    <img
                      src={selectedWatch.image}
                      alt={selectedWatch.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-white truncate">{selectedWatch.title}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {selectedWatch.caseDiameter} · {selectedWatch.movement.split(' ')[0]}
                    </p>
                    <span className="text-xs font-bold text-cyan-300 mt-1 block tabular-nums">
                      {formatBDT(selectedWatch.price)} × {quantity}
                    </span>
                  </div>
                </div>
              )}

              {/* Applied Promo Code Summary Banner */}
              {appliedCoupon && discountInfo.discountAmount > 0 && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-emerald-400" />
                    <div>
                      <span className="text-xs font-bold text-white block">
                        প্রমো কোড: <strong className="font-mono text-emerald-300">{appliedCoupon}</strong>
                      </span>
                      <span className="text-[10px] text-emerald-400">{discountInfo.percentage}% বিশেষ মূল্যছাড় প্রযোজ্য</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-300 tabular-nums">
                    -{formatBDT(discountInfo.discountAmount)}
                  </span>
                </div>
              )}

              {/* Live Cost Calculations */}
              <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
                <div className="flex justify-between">
                  <span>ঘড়ির মূল্য (Subtotal - {quantity}টি)</span>
                  <span className="text-white font-semibold tabular-nums">{formatBDT(subtotal)}</span>
                </div>

                {discountInfo.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>প্রমো কোড ছাড় ({discountInfo.percentage}% Discount)</span>
                    <span className="font-semibold tabular-nums">-{formatBDT(discountInfo.discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>
                    ডেলিভারি চার্জ ({location === 'inside' ? 'ঢাকা সিটির ভেতরে' : 'ঢাকার বাইরে'})
                  </span>
                  <span className="text-white font-semibold tabular-nums">{formatBDT(shippingFee)}</span>
                </div>

                <div className="pt-3 border-t border-cyan-500/20 flex justify-between items-baseline">
                  <div>
                    <span className="text-sm font-bold text-white block">সর্বমোট প্রদেয় টাকা (Grand Total)</span>
                    <span className="text-[10px] text-slate-400">প্যাকেট দেখে ডেলিভারিম্যানকে দিন</span>
                  </div>
                  <span className="text-2xl font-extrabold text-cyan-300 font-['Outfit',sans-serif] tabular-nums">
                    {formatBDT(grandTotal)}
                  </span>
                </div>
              </div>

              {/* WhatsApp Confirm Button */}
              <button
                type="submit"
                className="w-full py-4 px-5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold rounded-xl text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-[0_0_25px_-5px_rgba(16,185,129,0.5)] transition-all transform active:scale-98"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>হোয়াটসঅ্যাপে অর্ডার নিশ্চিত করুন</span>
              </button>

              {/* Trust Badges */}
              <div className="space-y-2 pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>অফিসিয়াল হটলাইন +8801861321806 সরাসরি যুক্ত হবে</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>তাৎক্ষণিক প্রিন্টযোগ্য ডিজিটাল ক্যাশ মেমো ও ওয়ারেন্টি কার্ড প্রদান</span>
                </div>
              </div>

            </div>
          </div>

        </form>

      </div>
    </section>
  );
};
