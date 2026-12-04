import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  Tag,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
  Check,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { CartItem } from '../types/watch.ts';
import {
  calculateSubtotal,
  calculateDiscount,
  calculateGrandTotal,
  formatBDT,
} from '../utils/shopCalculations.ts';
import { resolveWatchImage } from '../utils/imageResolver.ts';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  insideCityFee?: number;
  outsideCityFee?: number;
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
  insideCityFee = 60,
  outsideCityFee = 120,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [location, setLocation] = useState<'inside' | 'outside'>('inside');
  const [couponInput, setCouponInput] = useState('AURA10');
  const [appliedCoupon, setAppliedCoupon] = useState('AURA10');
  const [couponFeedback, setCouponFeedback] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>({
    message: "✓ 'AURA10' প্রমো কোড যুক্ত রয়েছে! ১০% ছাড় প্রযোজ্য।",
    type: 'success',
  });

  const subtotal = calculateSubtotal(
    cartItems.map((c) => ({
      id: c.watch.id,
      title: c.watch.title,
      price: c.watch.price,
      quantity: c.quantity,
    }))
  );

  const discountInfo = appliedCoupon
    ? calculateDiscount(subtotal, appliedCoupon)
    : { discountAmount: 0, isValid: false, percentage: 0 };
  const shippingFee =
    cartItems.length > 0 ? (location === 'inside' ? insideCityFee : outsideCityFee) : 0;
  const grandTotal =
    cartItems.length > 0
      ? calculateGrandTotal(subtotal, discountInfo.discountAmount, shippingFee)
      : 0;

  const handleApplyCoupon = (codeToApply?: string) => {
    const targetCode = (codeToApply !== undefined ? codeToApply : couponInput)
      .trim()
      .toUpperCase();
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
        message: `✓ প্রমো কোড '${targetCode}' প্রয়োগ হয়েছে! ${check.percentage}% ছাড়।`,
        type: 'success',
      });
    } else {
      setAppliedCoupon('');
      setCouponFeedback({
        message: "✗ প্রমো কোড সঠিক নয়। 'AURA10' বা 'VIP20' ব্যবহার করুন।",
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
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 backdrop-blur-sm transition-opacity">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div
          className="w-screen max-w-md border-l shadow-2xl flex flex-col justify-between"
          style={{
            backgroundColor: 'var(--theme-surface)',
            borderColor: 'var(--theme-border)',
          }}
        >
          {/* Header */}
          <div
            className="p-5 border-b flex items-center justify-between"
            style={{
              backgroundColor: 'var(--theme-surface-elevated)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <div
                className="p-2 rounded-xl border"
                style={{
                  backgroundColor: 'var(--theme-accent-10)',
                  borderColor: 'var(--theme-accent-20)',
                  color: 'var(--theme-accent)',
                }}
              >
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2
                  className="text-base font-bold uppercase tracking-wider font-['Outfit',sans-serif]"
                  style={{ color: 'var(--theme-text)' }}
                >
                  শপিং ব্যাগ (Cart)
                </h2>
                <span className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                  {cartItems.reduce((acc, c) => acc + c.quantity, 0)} টি নির্বাচিত ঘড়ি
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg"
              style={{ color: 'var(--theme-text-muted)' }}
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length > 0 ? (
              cartItems.map(({ watch, quantity }) => (
                <div
                  key={watch.id}
                  className="flex gap-3.5 p-3 rounded-2xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                  }}
                >
                  <div
                    className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border"
                    style={{ borderColor: 'var(--theme-border)' }}
                  >
                    <img
                      src={resolveWatchImage(watch.image)}
                      alt={watch.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          className="text-xs font-bold line-clamp-1"
                          style={{ color: 'var(--theme-text)' }}
                        >
                          {watch.title}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(watch.id)}
                          className="text-rose-400 hover:text-rose-300 p-0.5"
                          aria-label={`Remove ${watch.title} from cart`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] mt-0.5" style={{ color: 'var(--theme-text-muted)' }}>
                        {watch.caseDiameter} · {watch.strapMaterial}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <span
                        className="text-xs font-extrabold tabular-nums"
                        style={{ color: 'var(--theme-accent)' }}
                      >
                        {formatBDT(watch.price * quantity)}
                      </span>

                      <div
                        className="flex items-center border rounded-lg overflow-hidden"
                        style={{
                          backgroundColor: 'var(--theme-surface)',
                          borderColor: 'var(--theme-border)',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(watch.id, quantity - 1)}
                          className="px-2 py-1"
                          style={{ color: 'var(--theme-text)' }}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span
                          className="px-2 text-xs font-bold tabular-nums"
                          style={{ color: 'var(--theme-text)' }}
                        >
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(watch.id, quantity + 1)}
                          className="px-2 py-1"
                          style={{ color: 'var(--theme-text)' }}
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
              <div className="py-16 text-center space-y-3">
                <ShoppingBag
                  className="w-12 h-12 mx-auto opacity-40"
                  style={{ color: 'var(--theme-text-muted)' }}
                />
                <p className="text-sm font-bold" style={{ color: 'var(--theme-text)' }}>
                  আপনার শপিং ব্যাগটি খালি
                </p>
                <p className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                  আমাদের কালেকশন থেকে আপনার পছন্দের ঘড়ি বেছে নিন।
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="aura-btn-primary mt-3 px-4 py-2 rounded-xl text-xs font-bold"
                >
                  ঘড়ি কালেকশন দেখুন
                </button>
              </div>
            )}
          </div>

          {/* Footer Summary */}
          {cartItems.length > 0 && (
            <div
              className="p-5 border-t space-y-4"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <div>
                <label
                  className="text-[11px] font-bold uppercase tracking-wider block mb-1.5"
                  style={{ color: 'var(--theme-text)' }}
                >
                  ডেলিভারি এলাকা
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setLocation('inside')}
                    className="py-2 px-3 rounded-xl border text-left flex flex-col transition-all"
                    style={{
                      backgroundColor:
                        location === 'inside' ? 'var(--theme-accent-15)' : 'var(--theme-bg)',
                      borderColor:
                        location === 'inside' ? 'var(--theme-accent)' : 'var(--theme-border)',
                      color:
                        location === 'inside' ? 'var(--theme-accent)' : 'var(--theme-text-muted)',
                    }}
                  >
                    <span className="font-bold">ঢাকা সিটি</span>
                    <span className="text-[10px]">{formatBDT(insideCityFee)} · ২৪ঘণ্টা</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLocation('outside')}
                    className="py-2 px-3 rounded-xl border text-left flex flex-col transition-all"
                    style={{
                      backgroundColor:
                        location === 'outside' ? 'var(--theme-accent-15)' : 'var(--theme-bg)',
                      borderColor:
                        location === 'outside' ? 'var(--theme-accent)' : 'var(--theme-border)',
                      color:
                        location === 'outside' ? 'var(--theme-accent)' : 'var(--theme-text-muted)',
                    }}
                  >
                    <span className="font-bold">ঢাকার বাইরে</span>
                    <span className="text-[10px]">{formatBDT(outsideCityFee)} · সারা দেশ</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag
                      className="w-3.5 h-3.5 absolute left-3 top-2.5"
                      style={{ color: 'var(--theme-text-muted)' }}
                    />
                    <input
                      type="text"
                      placeholder="প্রমো কোড (AURA10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 border rounded-xl text-xs uppercase font-mono focus:outline-none"
                      style={{
                        backgroundColor: 'var(--theme-bg)',
                        borderColor: 'var(--theme-border)',
                        color: 'var(--theme-text)',
                      }}
                    />
                  </div>
                  {appliedCoupon ? (
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="px-3 py-1.5 bg-rose-500/20 text-rose-400 text-xs font-bold rounded-xl border border-rose-500/40"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleApplyCoupon()}
                      className="aura-btn-primary px-3.5 py-1.5 text-xs font-bold rounded-xl"
                    >
                      Apply
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setCouponInput('AURA10');
                      handleApplyCoupon('AURA10');
                    }}
                    className="text-[10px] px-2 py-0.5 rounded border font-mono flex items-center gap-1"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-accent)',
                    }}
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
                    className="text-[10px] px-2 py-0.5 rounded border font-mono flex items-center gap-1"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-accent)',
                    }}
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>VIP20 (-২০%)</span>
                  </button>
                </div>

                {couponFeedback && (
                  <p
                    className={`text-[11px] font-medium flex items-center gap-1 ${
                      couponFeedback.type === 'success' ? 'text-[#10B981]' : 'text-rose-400'
                    }`}
                  >
                    {couponFeedback.type === 'success' ? (
                      <Check className="w-3 h-3" />
                    ) : (
                      <AlertCircle className="w-3 h-3" />
                    )}
                    <span>{couponFeedback.message}</span>
                  </p>
                )}
              </div>

              <div
                className="space-y-1.5 text-xs pt-2 border-t"
                style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}
              >
                <div className="flex justify-between">
                  <span>সাবটোটাল</span>
                  <span className="font-bold tabular-nums" style={{ color: 'var(--theme-text)' }}>
                    {formatBDT(subtotal)}
                  </span>
                </div>
                {discountInfo.discountAmount > 0 && (
                  <div className="flex justify-between text-[#10B981]">
                    <span>
                      প্রমো ছাড় ({appliedCoupon} - {discountInfo.percentage}%)
                    </span>
                    <span className="font-bold tabular-nums">
                      -{formatBDT(discountInfo.discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>ডেলিভারি চার্জ</span>
                  <span className="font-bold tabular-nums" style={{ color: 'var(--theme-text)' }}>
                    {formatBDT(shippingFee)}
                  </span>
                </div>
                <div
                  className="flex justify-between text-sm font-extrabold pt-2 border-t"
                  style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text)' }}
                >
                  <span>সর্বমোট</span>
                  <span
                    className="font-['Outfit',sans-serif] text-base tabular-nums"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {formatBDT(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="aura-btn-primary w-full py-3.5 px-4 font-bold rounded-xl text-xs flex items-center justify-center gap-2 active:scale-95"
              >
                <span>ক্যাশ অন ডেলিভারিতে অর্ডার করুন</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div
                className="flex items-center justify-center gap-2 text-[10px]"
                style={{ color: 'var(--theme-text-muted)' }}
              >
                <ShieldCheck className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent)' }} />
                <span>প্যাকেট খুলে চেক করে মূল্য পরিশোধ করুন</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
