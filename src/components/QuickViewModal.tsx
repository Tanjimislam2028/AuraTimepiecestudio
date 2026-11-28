import React, { useState } from 'react';
import { X, ShieldCheck, Heart, ShoppingBag, Droplets, Gauge, Sparkles, Check, CheckCircle2 } from 'lucide-react';
import { Watch } from '../types/watch.ts';
import { formatBDT } from '../utils/shopCalculations.ts';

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

  const handleAddToCart = () => {
    onAddToCart(watch, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const stockLabel =
    watch.stockStatus === 'Limited Edition'
      ? 'লিমিটেড এডিশন (Limited Edition)'
      : watch.stockStatus === 'Few Left'
      ? 'স্টক সীমিত (Few Left)'
      : 'ইন স্টক (In Stock)';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-3xl rounded-3xl bg-[#091126] border border-cyan-500/30 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_-10px_rgba(56,189,248,0.25)] overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* Image Column */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#060a17] border border-cyan-500/20">
              <img
                src={watch.image}
                alt={watch.title}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-[#070b19]/90 border border-cyan-500/30 text-[11px] font-semibold text-cyan-300">
                {stockLabel} ({watch.stockCount} টি অবশিষ্ট)
              </div>
            </div>

            {/* Details Column */}
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-widest block mb-1">
                  Aura Horology Atelier · {watch.category.replace('-', ' ')}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit',sans-serif]">
                  {watch.title}
                </h2>
                <div className="flex items-baseline gap-3 mt-2">
                  <span className="text-2xl font-bold text-cyan-300 tabular-nums">
                    {formatBDT(watch.price)}
                  </span>
                  {watch.originalPrice && (
                    <span className="text-sm text-slate-400 line-through tabular-nums">
                      {formatBDT(watch.originalPrice)}
                    </span>
                  )}
                </div>
              </div>

              {/* Bengali Description */}
              {watch.descriptionBn && (
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-[#0c1633]/80 p-2.5 rounded-xl border border-cyan-500/15">
                  {watch.descriptionBn}
                </p>
              )}

              <p className="text-xs text-slate-400 leading-relaxed">
                {watch.description}
              </p>

              {/* Horological Specifications Grid */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div className="p-2.5 rounded-xl bg-[#0d1633] border border-cyan-500/15">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">কেস সাইজ (Case Size)</span>
                  <span className="text-xs font-bold text-white flex items-center gap-1.5 mt-0.5">
                    <Gauge className="w-3.5 h-3.5 text-cyan-400" />
                    {watch.caseDiameter}
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-[#0d1633] border border-cyan-500/15">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">ডায়াল গ্লাস (Glass)</span>
                  <span className="text-xs font-bold text-white flex items-center gap-1.5 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    {watch.glass}
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-[#0d1633] border border-cyan-500/15">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">মুভমেন্ট (Movement)</span>
                  <span className="text-xs font-bold text-white truncate block mt-0.5">
                    {watch.movement}
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-[#0d1633] border border-cyan-500/15">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">ওয়াটার রেজিস্ট্যান্স</span>
                  <span className="text-xs font-bold text-white flex items-center gap-1.5 mt-0.5">
                    <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                    {watch.waterResistance}
                  </span>
                </div>
              </div>

              {/* Warranty badge */}
              <div className="flex items-center gap-2 text-xs text-slate-300 py-1">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>২ বছরের আন্তর্জাতিক অফিসিয়াল ডিজিটাল ওয়ারেন্টি অন্তর্ভুক্ত</span>
              </div>

              {/* Quantity Selector & Action Buttons */}
              <div className="pt-2 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">পরিমাণ (Qty):</span>
                  <div className="flex items-center border border-cyan-500/30 rounded-xl overflow-hidden bg-[#0a1228]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1.5 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="px-3 py-1.5 text-xs font-bold text-cyan-300 tabular-nums">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(watch.stockCount, quantity + 1))}
                      className="px-3 py-1.5 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => onToggleWishlist(watch)}
                    className={`ml-auto p-2.5 rounded-xl border transition-all ${
                      isWishlisted
                        ? 'bg-rose-500 text-white border-rose-500'
                        : 'border-cyan-500/20 text-slate-300 hover:text-rose-400 hover:bg-slate-800'
                    }`}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={handleAddToCart}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                      added
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-[0_0_20px_-3px_rgba(56,189,248,0.4)]'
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
                        <span>কার্টে যোগ করুন (Cart)</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      onClose();
                      onDirectOrder(watch);
                    }}
                    className="w-full py-3 px-4 rounded-xl text-xs font-bold text-cyan-300 bg-[#0e193c] hover:bg-cyan-500/20 border border-cyan-400/40 uppercase tracking-wider transition-colors"
                  >
                    সরাসরি অর্ডার (COD)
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
