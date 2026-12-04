import React, { useState } from 'react';
import { Heart, ShoppingBag, Eye, ShieldCheck, Check, CheckCircle2 } from 'lucide-react';
import { Watch } from '../types/watch.ts';
import {
  formatBDT,
  calculateDiscountPercent,
  toBanglaDigits,
} from '../utils/shopCalculations.ts';
import { resolveWatchImage } from '../utils/imageResolver.ts';

interface ProductCardProps {
  watch: Watch;
  isWishlisted: boolean;
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
  onDirectOrder: (watch: Watch) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  watch,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onDirectOrder,
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(watch);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const isOutOfStock = watch.stockCount <= 0 || watch.stockStatus === 'Out of Stock';
  const discountPct = watch.originalPrice
    ? calculateDiscountPercent(watch.originalPrice, watch.price)
    : 0;

  const stockBadgeLabel = isOutOfStock
    ? 'স্টক শেষ (Out of Stock)'
    : watch.stockStatus === 'Limited Edition'
    ? 'লিমিটেড এডিশন'
    : watch.stockStatus === 'Few Left'
    ? 'স্টক সীমিত'
    : 'ইন স্টক (In Stock)';

  const fallbackHighlights = [
    watch.movement,
    `${watch.caseDiameter} · ${watch.strapMaterial}`,
    `${watch.waterResistance} · ${watch.glass}`,
  ];
  const bullets =
    Array.isArray(watch.highlights) && watch.highlights.length > 0
      ? watch.highlights.slice(0, 3)
      : fallbackHighlights;

  return (
    <div
      onClick={() => onQuickView(watch)}
      className="aura-card aura-card-hover group relative flex flex-col rounded-2xl cursor-pointer overflow-hidden"
    >
      {/* Top Badges & Wishlist */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-start justify-between gap-2 pointer-events-none">
        <div className="flex flex-col gap-1.5 items-start">
          {/* Stock Status Badge */}
          <span
            className={`px-2.5 py-1 text-[11px] font-bold rounded-lg shadow-sm pointer-events-auto ${
              isOutOfStock
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                : watch.stockStatus === 'Limited Edition'
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                : watch.stockStatus === 'Few Left'
                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40'
                : 'aura-status-verified'
            }`}
          >
            {stockBadgeLabel}
          </span>

          {/* Universal Discount Gradient Badge */}
          {discountPct > 0 && (
            <span className="aura-discount-badge px-2.5 py-0.5 text-[10px] font-extrabold rounded-lg shadow-md tracking-wide">
              {toBanglaDigits(discountPct)}% ছাড় · -{discountPct}% OFF
            </span>
          )}

          {/* Warranty Badge */}
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold rounded-md border backdrop-blur-md"
            style={{
              backgroundColor: 'var(--theme-header-bg)',
              borderColor: 'var(--theme-accent-35)',
              color: 'var(--theme-accent)',
            }}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>২ বছর ওয়ারেন্টি</span>
          </span>
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(watch);
          }}
          className="p-2 rounded-xl border backdrop-blur-md transition-all pointer-events-auto"
          style={{
            backgroundColor: isWishlisted ? '#E11D48' : 'var(--theme-header-bg)',
            borderColor: isWishlisted ? '#E11D48' : 'var(--theme-border)',
            color: isWishlisted ? '#FFFFFF' : 'var(--theme-text-muted)',
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Watch Media */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden"
        style={{ backgroundColor: 'var(--theme-bg)' }}
      >
        <img
          src={resolveWatchImage(watch.image)}
          alt={watch.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Quick View Hover Overlay */}
        <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold backdrop-blur-md transform translate-y-2 group-hover:translate-y-0 transition-transform"
            style={{
              backgroundColor: 'var(--theme-header-bg)',
              borderColor: 'var(--theme-accent-35)',
              color: 'var(--theme-accent)',
            }}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>বিস্তারিত স্পেক্স দেখুন</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3.5">
        <div className="space-y-2">
          {/* Case & Material Tag */}
          <div
            className="text-[11px] font-semibold flex items-center gap-1.5 tracking-wide"
            style={{ color: 'var(--theme-text-muted)' }}
          >
            <span style={{ color: 'var(--theme-accent)' }}>{watch.caseDiameter}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{watch.strapMaterial}</span>
          </div>

          {/* Title */}
          <h3
            className="text-base font-extrabold line-clamp-1 font-['Outfit',sans-serif] transition-colors"
            style={{ color: 'var(--theme-text)' }}
          >
            {watch.title}
          </h3>

          {/* Short Spec Description */}
          <p
            className="text-xs line-clamp-2 leading-relaxed"
            style={{ color: 'var(--theme-text-muted)' }}
          >
            {watch.descriptionBn || watch.description}
          </p>

          {/* 3 Bullet Highlights */}
          <ul className="space-y-1 pt-1">
            {bullets.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-1.5 text-[11px] leading-snug"
                style={{ color: 'var(--theme-text-muted)' }}
              >
                <CheckCircle2
                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                  style={{ color: 'var(--theme-accent)' }}
                />
                <span className="line-clamp-1">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pricing & Stock */}
        <div className="space-y-3">
          <div
            className="pt-3 border-t flex items-baseline justify-between gap-2"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            <div>
              <div className="flex items-baseline gap-2">
                <span
                  className="text-lg sm:text-xl font-extrabold tabular-nums font-['Outfit',sans-serif]"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {formatBDT(watch.price)}
                </span>
                {watch.originalPrice && watch.originalPrice > watch.price && (
                  <span
                    className="text-xs line-through tabular-nums"
                    style={{ color: 'var(--theme-text-muted)' }}
                  >
                    {formatBDT(watch.originalPrice)}
                  </span>
                )}
              </div>
              <span
                className="text-[10px] block mt-0.5"
                style={{ color: 'var(--theme-text-muted)' }}
              >
                ক্যাশ অন ডেলিভারি · ২ বছর ওয়ারেন্টি
              </span>
            </div>

            <span
              className="text-[11px] font-medium shrink-0"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              স্টক:{' '}
              <strong style={{ color: 'var(--theme-text)' }}>
                {toBanglaDigits(watch.stockCount)}
              </strong>{' '}
              টি
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={isOutOfStock}
              onClick={handleAdd}
              className={`w-full py-2.5 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all disabled:opacity-50 ${
                justAdded ? 'bg-[#10B981] text-slate-950' : 'aura-btn-primary active:scale-95'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>যোগ হয়েছে!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                  <span>কার্টে যোগ করুন</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={isOutOfStock}
              onClick={(e) => {
                e.stopPropagation();
                onDirectOrder(watch);
              }}
              className="w-full py-2.5 px-2.5 rounded-xl text-xs font-bold border transition-all disabled:opacity-50 hover:brightness-110"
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
  );
};
