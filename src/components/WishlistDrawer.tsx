import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Watch } from '../types/watch.ts';
import { formatBDT } from '../utils/shopCalculations.ts';
import { resolveWatchImage } from '../utils/imageResolver.ts';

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
          <div
            className="p-5 border-b flex items-center justify-between"
            style={{
              backgroundColor: 'var(--theme-surface-elevated)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h2
                  className="text-base font-bold uppercase tracking-wider font-['Outfit',sans-serif]"
                  style={{ color: 'var(--theme-text)' }}
                >
                  উইশলিস্ট (Wishlist)
                </h2>
                <span className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                  {wishlistedWatches.length} টি পছন্দের ঘড়ি
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg"
              style={{ color: 'var(--theme-text-muted)' }}
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {wishlistedWatches.length > 0 ? (
              wishlistedWatches.map((watch) => (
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
                          onClick={() => onRemoveFromWishlist(watch.id)}
                          className="text-rose-400 hover:text-rose-300 p-0.5"
                          aria-label={`Remove ${watch.title} from wishlist`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] mt-0.5" style={{ color: 'var(--theme-text-muted)' }}>
                        {watch.caseDiameter} · {watch.glass}
                      </p>
                    </div>

                    <div
                      className="flex items-center justify-between mt-2 pt-2 border-t"
                      style={{ borderColor: 'var(--theme-border)' }}
                    >
                      <span
                        className="text-xs font-extrabold tabular-nums"
                        style={{ color: 'var(--theme-accent)' }}
                      >
                        {formatBDT(watch.price)}
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          onAddToCart(watch);
                          onRemoveFromWishlist(watch.id);
                        }}
                        className="aura-btn-primary flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>কার্টে নিন</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center space-y-3">
                <Heart
                  className="w-12 h-12 mx-auto opacity-30"
                  style={{ color: 'var(--theme-text-muted)' }}
                />
                <p className="text-sm font-bold" style={{ color: 'var(--theme-text)' }}>
                  আপনার উইশলিস্ট খালি
                </p>
                <p className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                  পছন্দের ঘড়ির হার্ট আইকনে ক্লিক করে এখানে সংরক্ষণ করুন।
                </p>
              </div>
            )}
          </div>

          <div
            className="p-4 border-t text-center"
            style={{
              backgroundColor: 'var(--theme-surface-elevated)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              className="aura-btn-primary w-full py-2.5 rounded-xl text-xs font-bold"
            >
              ঘড়ি কালেকশন দেখুন
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
