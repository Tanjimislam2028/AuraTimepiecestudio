import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Tag, ShieldCheck, ArrowRight, ShoppingBag, Check, AlertCircle, Sparkles } from 'lucide-react';
import { CartItem } from '../types/watch.ts';
import {
  calculateSubtotal,
  calculateDiscount,
  calculateShipping,
  calculateGrandTotal,
  formatBDT,
} from '../utils/shopCalculations.ts';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: (cartSummary: {
    items: CartItem[];
    location: 'inside' | 'outside';
    couponCode: string;
    subtotal: number;
    discount: number;
    shipping: number;
    grandTotal: number;
  }) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [location, setLocation] = useState<'inside' | 'outside'>('inside');
  const [couponInput, setCouponInput] = useState('AURA10');
  const [appliedCoupon, setAppliedCoupon] = useState('AURA10');
  const [couponFeedback, setCouponFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>({
    message: "✓ 'AURA10' প্রমো কোড সফলভাবে যুক্ত হয়েছে! ১০% বিশেষ মূল্যছাড় প্রযোজ্য। (10% Discount Applied)",
    type: 'success',
  });

  const subtotal = calculateSubtotal(cartItems.map((c) => ({
    id: c.watch.id,
    title: c.watch.title,
    price: c.watch.price,
    quantity: c.quantity,
  })));

  const discountInfo = appliedCoupon ? calculateDiscount(subtotal, appliedCoupon) : { discountAmount: 0, isValid: false, percentage: 0 };
  const shippingFee = cartItems.length > 0 ? calculateShipping(location) : 0;
  const grandTotal = cartItems.length > 0 ? calculateGrandTotal(subtotal, discountInfo.discountAmount, shippingFee) : 0;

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
        message: `✓ প্রমো কোড '${targetCode}' প্রয়োগ হয়েছে! ${check.percentage}% মূল্যছাড় উপভোগ করুন।`,
        type: 'success',
      });
    } else {
      setAppliedCoupon('');
      setCouponFeedback({
        message: "✗ প্রমো কোডটি সঠিক নয়। ১০% ছাড়ের জন্য 'AURA10' বা ২০% ছাড়ের জন্য 'VIP20' দিন।",
        type: 'error',
      });
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon('');
    setCouponInput('');
    setCouponFeedback(null);
  };

  const handleCheckout = () => {
    onProceedToCheckout({
      items: cartItems,
      location,
      couponCode: appliedCoupon,
      subtotal,
      discount: discountInfo.discountAmount,
      shipping: shippingFee,
      grandTotal,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/75 backdrop-blur-sm transition-opacity">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#091124] border-l border-cyan-500/20 shadow-2xl flex flex-col justify-between">
          
          {/* Drawer Header */}
          <div className="p-5 border-b border-cyan-500/15 flex items-center justify-between bg-[#070d1e]">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white uppercase tracking-wider font-['Outfit',sans-serif]">
                  শপিং ব্যাগ (Shopping Cart)
                </h2>
                <span className="text-xs text-slate-400">
                  {cartItems.reduce((acc, c) => acc + c.quantity, 0)} টি নির্বাচিত লাক্সারি টাইমপিস
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length > 0 ? (
              cartItems.map(({ watch, quantity }) => (
                <div
                  key={watch.id}
                  className="flex gap-3.5 p-3 rounded-2xl bg-[#0d1633] border border-cyan-500/15 relative group"
                >
                  {/* Watch thumbnail */}
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#060a17] shrink-0 border border-cyan-500/20">
                    <img
                      src={watch.image}
                      alt={watch.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Watch Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-white line-clamp-1">{watch.title}</h4>
                        <button
                          onClick={() => onRemoveItem(watch.id)}
                          className="text-slate-500 hover:text-rose-400 p-0.5 transition-colors"
                          aria-label={`Remove ${watch.title} from cart`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {watch.caseDiameter} · {watch.strapMaterial.split(' ')[0]}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs font-bold text-cyan-300 tabular-nums">
                        {formatBDT(watch.price * quantity)}
                      </span>

                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-cyan-500/30 rounded-lg overflow-hidden bg-[#070c1d]">
                        <button
                          onClick={() => onUpdateQuantity(watch.id, quantity - 1)}
                          className="px-2 py-0.5 text-slate-300 hover:text-white hover:bg-slate-800 text-xs transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-semibold text-white tabular-nums">
                          {quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(watch.id, quantity + 1)}
                          className="px-2 py-0.5 text-slate-300 hover:text-white hover:bg-slate-800 text-xs transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-16 text-center text-slate-400 space-y-3">
                <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto" />
                <p className="text-sm font-semibold text-slate-300">আপনার শপিং ব্যাগটি খালি (Your bag is empty)</p>
                <p className="text-xs text-slate-400">আমাদের কালেকশন থেকে আপনার পছন্দের লাক্সারি ঘড়ি বেছে নিন।</p>
                <button
                  onClick={onClose}
                  className="mt-3 px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold uppercase tracking-wider hover:bg-cyan-400"
                >
                  ঘড়ি কালেকশন দেখুন
                </button>
              </div>
            )}
          </div>

          {/* Drawer Footer & Checkout Calculations */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-cyan-500/15 bg-[#070c1e] space-y-4">
              
              {/* Shipping Location Selector */}
              <div>
                <label className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider block mb-1.5">
                  ডেলিভারি এলাকা (Delivery Destination)
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setLocation('inside')}
                    className={`py-2 px-3 rounded-xl border text-left flex flex-col transition-all ${
                      location === 'inside'
                        ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-sm'
                        : 'bg-[#0a1228] border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="font-semibold">ঢাকা সিটির ভেতরে</span>
                    <span className="text-[10px] opacity-80">৳৬০ · ২৪ঘণ্টা এক্সপ্রেস</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLocation('outside')}
                    className={`py-2 px-3 rounded-xl border text-left flex flex-col transition-all ${
                      location === 'outside'
                        ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-sm'
                        : 'bg-[#0a1228] border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="font-semibold">ঢাকার বাইরে</span>
                    <span className="text-[10px] opacity-80">৳১২০ · সারা বাংলাদেশ</span>
                  </button>
                </div>
              </div>

              {/* Coupon Code Input & Chips */}
              <div className="space-y-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="প্রমো কোড (যেমন: AURA10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 bg-[#0a1228] border border-cyan-500/20 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 uppercase font-mono"
                    />
                  </div>
                  {appliedCoupon ? (
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="px-3 py-1.5 bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 text-xs font-bold rounded-xl border border-rose-500/40 transition-colors uppercase"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleApplyCoupon()}
                      className="px-3.5 py-1.5 bg-[#0f1d44] hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 text-xs font-bold rounded-xl border border-cyan-500/30 transition-colors uppercase"
                    >
                      Apply
                    </button>
                  )}
                </div>

                {/* Quick Promo Chips */}
                <div className="flex items-center gap-1.5 pt-0.5">
                  <span className="text-[10px] text-slate-400">কুপন:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setCouponInput('AURA10');
                      handleApplyCoupon('AURA10');
                    }}
                    className={`text-[10px] px-2 py-0.5 rounded border font-mono transition-colors flex items-center gap-1 ${
                      appliedCoupon === 'AURA10'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                        : 'bg-[#0d1633] text-cyan-300 border-cyan-500/20'
                    }`}
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>AURA10 (-১০%)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCouponInput('VIP20');
                      handleApplyCoupon('VIP20');
                    }}
                    className={`text-[10px] px-2 py-0.5 rounded border font-mono transition-colors flex items-center gap-1 ${
                      appliedCoupon === 'VIP20'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                        : 'bg-[#0d1633] text-cyan-300 border-cyan-500/20'
                    }`}
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>VIP20 (-২০%)</span>
                  </button>
                </div>

                {couponFeedback && (
                  <p
                    className={`text-[11px] font-medium flex items-center gap-1 ${
                      couponFeedback.type === 'success' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {couponFeedback.type === 'success' ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                    <span>{couponFeedback.message}</span>
                  </p>
                )}
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800">
                <div className="flex justify-between">
                  <span>সাবটোটাল (Subtotal)</span>
                  <span className="text-white font-medium tabular-nums">{formatBDT(subtotal)}</span>
                </div>
                {discountInfo.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>প্রমো কোড ছাড় ({appliedCoupon} - {discountInfo.percentage}%)</span>
                    <span className="font-medium tabular-nums">-{formatBDT(discountInfo.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>ডেলিভারি চার্জ (Delivery Fee)</span>
                  <span className="text-white font-medium tabular-nums">{formatBDT(shippingFee)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800">
                  <span className="text-slate-200">সর্বমোট (Grand Total)</span>
                  <span className="text-cyan-300 font-['Outfit',sans-serif] text-base tabular-nums">
                    {formatBDT(grandTotal)}
                  </span>
                </div>
              </div>

              {/* Proceed to Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_-3px_rgba(56,189,248,0.5)] transition-all active:scale-95"
              >
                <span>ক্যাশ অন ডেলিভারিতে অর্ডার করুন</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>অগ্রিম কোনো টাকা দিতে হবে না · প্যাকেট দেখে মূল্য দিন</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
