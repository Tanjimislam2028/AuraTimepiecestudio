import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Watch } from '../types/watch.ts';
import { formatBDT } from '../utils/shopCalculations.ts';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistedWatches: Watch[];
  onRemoveFromWishlist: (watchId: string) => void;
  onAddToCart: (watch: Watch) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistedWatches,
  onRemoveFromWishlist,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/70 backdrop-blur-sm transition-opacity">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#091124] border-l border-cyan-500/20 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 border-b border-cyan-500/15 flex items-center justify-between bg-[#070d1e]">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-400/20 text-rose-400">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white uppercase tracking-wider font-['Outfit',sans-serif]">
                  উইশলিস্ট (Wishlist)
                </h2>
                <span className="text-xs text-slate-400">
                  {wishlistedWatches.length} টি সংরক্ষিত পছন্দের ঘড়ি
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {wishlistedWatches.length > 0 ? (
              wishlistedWatches.map((watch) => (
                <div
                  key={watch.id}
                  className="flex gap-3.5 p-3 rounded-2xl bg-[#0d1633] border border-cyan-500/15 relative"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#060a17] shrink-0 border border-cyan-500/20">
                    <img
                      src={watch.image}
                      alt={watch.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-white line-clamp-1">{watch.title}</h4>
                        <button
                          onClick={() => onRemoveFromWishlist(watch.id)}
                          className="text-slate-500 hover:text-rose-400 p-0.5"
                          aria-label={`Remove ${watch.title} from wishlist`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {watch.caseDiameter} · {watch.glass}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800">
                      <span className="text-xs font-bold text-cyan-300 tabular-nums">
                        {formatBDT(watch.price)}
                      </span>

                      <button
                        onClick={() => {
                          onAddToCart(watch);
                          onRemoveFromWishlist(watch.id);
                        }}
                        className="flex items-center gap-1.5 px-3 py-1 bg-cyan-500/20 hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 border border-cyan-400/40 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>কার্টে নিন (Cart)</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center text-slate-400 space-y-3">
                <Heart className="w-12 h-12 text-slate-600 mx-auto" />
                <p className="text-sm font-semibold text-slate-300">আপনার উইশলিস্ট খালি (Wishlist is empty)</p>
                <p className="text-xs text-slate-400">পছন্দের ঘড়ির হার্ট আইকনে ক্লিক করে এখানে সংরক্ষণ করে রাখুন।</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-cyan-500/15 bg-[#070c1e] text-center">
            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              ঘড়ি কালেকশন দেখুন
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
