import React, { useState } from 'react';
import { Heart, ShoppingBag, Eye, ShieldCheck, Check } from 'lucide-react';
import { Watch } from '../types/watch.ts';
import { formatBDT } from '../utils/shopCalculations.ts';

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

  const stockBadgeLabel =
    watch.stockStatus === 'Limited Edition'
      ? 'লিমিটেড এডিশন (Limited)'
      : watch.stockStatus === 'Few Left'
      ? 'স্টক সীমিত (Few Left)'
      : 'ইন স্টক (In Stock)';

  return (
    <div
      onClick={() => onQuickView(watch)}
      className="group relative flex flex-col rounded-2xl bg-[#091126]/90 border border-cyan-500/15 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_15px_35px_-10px_rgba(56,189,248,0.2)] cursor-pointer overflow-hidden"
    >
      {/* Top badges & Wishlist */}
      <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex flex-col gap-1.5 items-start">
          {/* Stock Status Badge */}
          <span
            className={`px-2.5 py-1 text-[11px] font-semibold tracking-wide rounded-md shadow-sm pointer-events-auto ${
              watch.stockStatus === 'Limited Edition'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : watch.stockStatus === 'Few Left'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
            }`}
          >
            {stockBadgeLabel}
          </span>

          {/* 2-Year Warranty Badge */}
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium text-cyan-300 bg-[#070d1e]/90 border border-cyan-500/30 rounded-md backdrop-blur-sm">
            <ShieldCheck className="w-3 h-3 text-cyan-400" />
            <span>২ বছর ওয়ারেন্টি</span>
          </span>
        </div>

        {/* Wishlist button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(watch);
          }}
          className={`p-2 rounded-xl backdrop-blur-md transition-all pointer-events-auto ${
            isWishlisted
              ? 'bg-rose-500 text-white shadow-[0_0_12px_rgba(244,63,94,0.6)]'
              : 'bg-[#070c1d]/80 text-slate-300 hover:text-rose-400 border border-slate-700/60 hover:border-rose-400/40'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Watch Media Slot */}
      <div className="relative aspect-[4/3] w-full bg-[#060a17] overflow-hidden">
        <img
          src={watch.image}
          alt={watch.title}
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Quick View Hover Overlay */}
        <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0a122c]/90 border border-cyan-400/40 text-cyan-300 text-xs font-semibold backdrop-blur-md transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-3.5 h-3.5" />
            <span>বিস্তারিত স্পেক্স দেখুন (Quick Specs)</span>
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Case & Strap Spec Tag */}
          <div className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5 uppercase tracking-wider mb-1.5">
            <span className="text-cyan-400 font-semibold">{watch.caseDiameter}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="truncate">{watch.strapMaterial}</span>
          </div>

          {/* Title */}
          <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1 font-['Outfit',sans-serif]">
            {watch.title}
          </h3>

          {/* Movement & Glass specs */}
          <p className="text-xs text-slate-400 line-clamp-1 mt-1">
            {watch.movement} · {watch.glass}
          </p>

          {/* Bengali Feature Highlight */}
          {watch.descriptionBn && (
            <p className="text-[11px] text-slate-300 line-clamp-2 mt-1.5 leading-relaxed bg-[#0c1633]/60 p-1.5 rounded-lg border border-cyan-500/10">
              {watch.descriptionBn}
            </p>
          )}
        </div>

        {/* Pricing & Stock count */}
        <div className="pt-2 border-t border-cyan-500/10 flex items-baseline justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg sm:text-xl font-bold text-cyan-300 tabular-nums font-['Outfit',sans-serif]">
                {formatBDT(watch.price)}
              </span>
              {watch.originalPrice && (
                <span className="text-xs text-slate-500 line-through tabular-nums">
                  {formatBDT(watch.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-slate-400 block mt-0.5">
              ক্যাশ অন ডেলিভারি · ঢাকায় ফ্রি ডেলিভারি
            </span>
          </div>

          <span className="text-[11px] text-slate-400">
            স্টক: <strong className="text-cyan-300">{watch.stockCount}</strong> টি
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={handleAdd}
            className={`w-full py-2.5 px-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
              justAdded
                ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.5)]'
                : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-[0_0_15px_-3px_rgba(56,189,248,0.3)] active:scale-95'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>যোগ হয়েছে!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onDirectOrder(watch);
            }}
            className="w-full py-2.5 px-2 rounded-xl text-xs font-semibold text-cyan-300 bg-[#0d1633] hover:bg-cyan-500/15 border border-cyan-500/30 hover:border-cyan-400/60 uppercase tracking-wider transition-all"
          >
            এখনই অর্ডার (COD)
          </button>
        </div>

      </div>
    </div>
  );
};
