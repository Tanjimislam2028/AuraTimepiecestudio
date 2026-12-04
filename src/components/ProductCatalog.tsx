import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, Sparkles, RotateCcw } from 'lucide-react';
import { Watch, WatchCategory } from '../types/watch.ts';
import { ProductCard } from './ProductCard.tsx';
import { calculateDiscountPercent } from '../utils/shopCalculations.ts';

interface ProductCatalogProps {
  watches: Watch[];
  activeCategory: WatchCategory;
  onSelectCategory: (category: WatchCategory) => void;
  searchQuery: string;
  onClearSearch: () => void;
  wishlistIds: Set<string>;
  onToggleWishlist: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onQuickView: (watch: Watch) => void;
  onDirectOrder: (watch: Watch) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  watches,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onClearSearch,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onDirectOrder,
}) => {
  const [sortBy, setSortBy] = useState<
    'featured' | 'price-asc' | 'price-desc' | 'discount-desc' | 'rating'
  >('featured');

  const filterTabs: { label: string; value: WatchCategory }[] = [
    { label: 'সব কালেকশন', value: 'all' },
    { label: 'অটোমেটিক', value: 'automatic' },
    { label: 'ক্রোনোগ্রাফ', value: 'chronograph' },
    { label: 'মিনিমালিস্ট', value: 'minimalist' },
    { label: 'লেদার সিরিজ', value: 'luxury-leather' },
  ];

  const filteredAndSortedWatches = useMemo(() => {
    let result = [...watches];

    if (activeCategory !== 'all') {
      result = result.filter((w) => w.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (w) =>
          w.title.toLowerCase().includes(q) ||
          w.description.toLowerCase().includes(q) ||
          (w.descriptionBn && w.descriptionBn.toLowerCase().includes(q)) ||
          w.strapMaterial.toLowerCase().includes(q) ||
          w.movement.toLowerCase().includes(q) ||
          w.caseDiameter.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount-desc') {
      result.sort(
        (a, b) =>
          calculateDiscountPercent(b.originalPrice || 0, b.price) -
          calculateDiscountPercent(a.originalPrice || 0, a.price)
      );
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [watches, activeCategory, searchQuery, sortBy]);

  return (
    <section id="catalog-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-1.5"
            style={{ color: 'var(--theme-accent)' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>প্রিমিয়াম হরোলজি কালেকশন · 100% Original</span>
          </div>
          <h2
            className="text-2xl sm:text-3xl font-extrabold tracking-tight font-['Outfit',sans-serif]"
            style={{ color: 'var(--theme-text)' }}
          >
            অরা লাক্সারি টাইমপিস কালেকশন
          </h2>
          <p
            className="text-xs sm:text-sm mt-1"
            style={{ color: 'var(--theme-text-muted)' }}
          >
            হাতে সংযোজিত মেকানিক্যাল ও ক্রোনো মুভমেন্ট, জেনুইন স্যাফায়ার ক্রিস্টাল গ্লাস এবং ২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি।
          </p>
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-2 border px-3.5 py-2 rounded-xl text-xs"
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
              color: 'var(--theme-text)',
            }}
          >
            <SlidersHorizontal
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: 'var(--theme-accent)' }}
            />
            <label
              htmlFor="sort-select"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              সাজান:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="bg-transparent font-bold focus:outline-none cursor-pointer"
              style={{ color: 'var(--theme-accent)' }}
            >
              <option value="featured" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
                জনপ্রিয় মডেল (Featured)
              </option>
              <option value="price-asc" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
                দাম: কম থেকে বেশি
              </option>
              <option value="price-desc" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
                দাম: বেশি থেকে কম
              </option>
              <option value="discount-desc" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
                সর্বোচ্চ ছাড় (% Discount)
              </option>
              <option value="rating" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text)' }}>
                গ্রাহক রেটিং (Top Rated)
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="flex items-center gap-1.5 p-1.5 border rounded-2xl overflow-x-auto scrollbar-none mb-8"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
        }}
      >
        {filterTabs.map((tab) => {
          const isActive = activeCategory === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => onSelectCategory(tab.value)}
              className="px-4 py-2 text-xs font-bold rounded-xl tracking-wide transition-all whitespace-nowrap shrink-0"
              style={{
                backgroundColor: isActive ? 'var(--theme-accent)' : 'transparent',
                color: isActive ? 'var(--theme-btn-text)' : 'var(--theme-text-muted)',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Search Results Banner */}
      {searchQuery && (
        <div
          className="mb-6 p-3.5 rounded-xl border flex items-center justify-between text-xs"
          style={{
            backgroundColor: 'var(--theme-accent-10)',
            borderColor: 'var(--theme-accent-35)',
            color: 'var(--theme-text)',
          }}
        >
          <span>
            অনুসন্ধানের ফলাফল{' '}
            <strong style={{ color: 'var(--theme-accent)' }}>"{searchQuery}"</strong> (
            {filteredAndSortedWatches.length}টি ঘড়ি পাওয়া গেছে)
          </span>
          <button
            type="button"
            onClick={onClearSearch}
            className="flex items-center gap-1 font-bold hover:underline"
            style={{ color: 'var(--theme-accent)' }}
          >
            <RotateCcw className="w-3 h-3" />
            <span>রিসেট করুন</span>
          </button>
        </div>
      )}

      {/* Product Grid */}
      {filteredAndSortedWatches.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredAndSortedWatches.map((watch) => (
            <ProductCard
              key={watch.id}
              watch={watch}
              isWishlisted={wishlistIds.has(watch.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
              onDirectOrder={onDirectOrder}
            />
          ))}
        </div>
      ) : (
        <div
          className="aura-card py-16 text-center rounded-2xl p-8 max-w-md mx-auto"
        >
          <p className="text-base font-bold" style={{ color: 'var(--theme-text)' }}>
            কোনো ঘড়ি খুঁজে পাওয়া যায়নি
          </p>
          <p
            className="text-xs mt-1"
            style={{ color: 'var(--theme-text-muted)' }}
          >
            অনুগ্রহ করে অন্য কোনো শব্দ দিয়ে খুঁজুন বা ফিল্টার পরিবর্তন করুন।
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              onClearSearch();
            }}
            className="aura-btn-primary mt-4 px-5 py-2.5 text-xs font-bold rounded-xl"
          >
            সব ঘড়ি দেখুন
          </button>
        </div>
      )}
    </section>
  );
};
