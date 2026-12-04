import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Heart,
  ShoppingBag,
  Droplets,
  Gauge,
  Sparkles,
  Check,
} from 'lucide-react';
import { Watch } from '../types/watch.ts';
import {
  formatBDT,
  calculateDiscountPercent,
  toBanglaDigits,
} from '../utils/shopCalculations.ts';
import { resolveWatchImage } from '../utils/imageResolver.ts';

interface QuickViewModalProps {
  watch: Watch | null;
  isOpen: boolean;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch, quantity: number) => void;
  onDirectOrder: (watch: Watch) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  watch,
  isOpen,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onDirectOrder,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!isOpen || !watch) return null;

  const discountPct = watch.originalPrice
    ? calculateDiscountPercent(watch.originalPrice, watch.price)
    : 0;

  const handleAddToCart = () => {
    onAddToCart(watch, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="aura-card relative w-full max-w-3xl rounded-3xl overflow-hidden max-h-[90vh] flex flex-col"
        style={{ borderColor: 'var(--theme-accent-35)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-xl border transition-colors"
          style={{
            backgroundColor: 'var(--theme-header-bg)',
            borderColor: 'var(--theme-border)',
            color: 'var(--theme-text)',
          }}
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div
              className="relative rounded-2xl overflow-hidden aspect-[4/3] border"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <img
                src={resolveWatchImage(watch.image)}
                alt={watch.title}
                className="w-full h-full object-cover object-center"
              />
              {discountPct > 0 && (
                <span className="aura-discount-badge absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-extrabold">
                  {toBanglaDigits(discountPct)}% ছাড় · -{discountPct}% OFF
                </span>
              )}
              <div
                className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg border text-[11px] font-bold"
                style={{
                  backgroundColor: 'var(--theme-header-bg)',
                  borderColor: 'var(--theme-accent-35)',
                  color: 'var(--theme-accent)',
                }}
              >
                স্টক: {toBanglaDigits(watch.stockCount)} টি অবশিষ্ট
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span
                  className="text-[11px] font-bold uppercase tracking-widest block mb-1"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  Aura Horology Atelier · {watch.category.replace('-', ' ')}
                </span>
                <h2
                  className="text-xl sm:text-2xl font-extrabold font-['Outfit',sans-serif]"
                  style={{ color: 'var(--theme-text)' }}
                >
                  {watch.title}
                </h2>
                <div className="flex items-baseline gap-3 mt-2">
                  <span
                    className="text-2xl font-extrabold tabular-nums"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {formatBDT(watch.price)}
                  </span>
                  {watch.originalPrice && watch.originalPrice > watch.price && (
                    <span
                      className="text-sm line-through tabular-nums"
                      style={{ color: 'var(--theme-text-muted)' }}
                    >
                      {formatBDT(watch.originalPrice)}
                    </span>
                  )}
                </div>
              </div>

              {watch.descriptionBn && (
                <p
                  className="text-xs sm:text-sm leading-relaxed p-3 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                >
                  {watch.descriptionBn}
                </p>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { icon: Gauge, label: 'কেস সাইজ', value: watch.caseDiameter },
                  { icon: Sparkles, label: 'ডায়াল গ্লাস', value: watch.glass },
                  { icon: ShieldCheck, label: 'মুভমেন্ট', value: watch.movement },
                  { icon: Droplets, label: 'ওয়াটারপ্রুফ', value: watch.waterResistance },
                ].map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="p-2.5 rounded-xl border"
                      style={{
                        backgroundColor: 'var(--theme-bg)',
                        borderColor: 'var(--theme-border)',
                      }}
                    >
                      <span
                        className="text-[10px] uppercase tracking-wider block"
                        style={{ color: 'var(--theme-text-muted)' }}
                      >
                        {spec.label}
                      </span>
                      <span
                        className="text-xs font-bold flex items-center gap-1.5 mt-0.5 truncate"
                        style={{ color: 'var(--theme-text)' }}
                      >
                        <Icon
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: 'var(--theme-accent)' }}
                        />
                        <span className="truncate">{spec.value}</span>
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                    পরিমাণ:
                  </span>
                  <div
                    className="flex items-center border rounded-xl overflow-hidden"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1.5 font-bold"
                      style={{ color: 'var(--theme-text)' }}
                    >
                      -
                    </button>
                    <span
                      className="px-3 py-1.5 text-xs font-bold tabular-nums"
                      style={{ color: 'var(--theme-accent)' }}
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity(Math.min(Math.max(1, watch.stockCount), quantity + 1))
                      }
                      className="px-3 py-1.5 font-bold"
                      style={{ color: 'var(--theme-text)' }}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(watch)}
                    className="ml-auto p-2.5 rounded-xl border transition-all"
                    style={{
                      backgroundColor: isWishlisted ? '#E11D48' : 'var(--theme-bg)',
                      borderColor: isWishlisted ? '#E11D48' : 'var(--theme-border)',
                      color: isWishlisted ? '#FFFFFF' : 'var(--theme-text)',
                    }}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      added ? 'bg-[#10B981] text-slate-950' : 'aura-btn-primary'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>কার্টে যোগ হয়েছে</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>কার্টে যোগ করুন</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onDirectOrder(watch);
                    }}
                    className="w-full py-3 px-4 rounded-xl text-xs font-bold border transition-colors"
                    style={{
                      backgroundColor: 'var(--theme-surface-elevated)',
                      borderColor: 'var(--theme-accent-35)',
                      color: 'var(--theme-accent)',
                    }}
                  >
                    এখনই অর্ডার করুন
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
