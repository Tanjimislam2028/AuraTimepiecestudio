import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, Sparkles, RotateCcw } from 'lucide-react';
import { Watch, WatchCategory } from '../types/watch.ts';
import { ProductCard } from './ProductCard.tsx';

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
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const filterTabs: { label: string; value: WatchCategory }[] = [
    { label: 'সব কালেকশন (All)', value: 'all' },
    { label: 'অটোমেটিক (Automatic)', value: 'automatic' },
    { label: 'ক্রোনোগ্রাফ (Chronograph)', value: 'chronograph' },
    { label: 'মিনিমালিস্ট (Minimalist)', value: 'minimalist' },
    { label: 'লাক্সারি লেদার (Leather)', value: 'luxury-leather' },
  ];

  const filteredAndSortedWatches = useMemo(() => {
    let result = [...watches];

    // Category filter
    if (activeCategory !== 'all') {
      result = result.filter((w) => w.category === activeCategory);
    }

    // Search query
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

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // Featured: items marked featured first
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [watches, activeCategory, searchQuery, sortBy]);

  return (
    <section id="catalog-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>প্রিমিয়াম হরোলজি কালেকশন · 100% Original</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-['Outfit',sans-serif]">
            অরা লাক্সারি টাইমপিস কালেকশন (Timepiece Collection)
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            হাতে সংযোজিত মেকানিক্যাল ও ক্রোনো মুভমেন্ট, জেনুইন স্যাফায়ার ক্রিস্টাল গ্লাস এবং ২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি।
          </p>
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#0c142c] border border-cyan-500/20 px-3.5 py-2 rounded-xl text-xs text-slate-300">
            <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
            <label htmlFor="sort-select" className="text-slate-400">সাজান (Sort):</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-cyan-300 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="featured" className="bg-[#0c142c] text-white">জনপ্রিয় মডেল (Featured)</option>
              <option value="price-asc" className="bg-[#0c142c] text-white">দাম: কম থেকে বেশি (Price Low-High)</option>
              <option value="price-desc" className="bg-[#0c142c] text-white">দাম: বেশি থেকে কম (Price High-Low)</option>
              <option value="rating" className="bg-[#0c142c] text-white">গ্রাহক রেটিং (Top Rated)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Filter Tabs (Segmented control) */}
      <div className="flex items-center gap-1.5 p-1.5 bg-[#091124] border border-cyan-500/15 rounded-2xl overflow-x-auto scrollbar-none mb-8">
        {filterTabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => onSelectCategory(tab.value)}
            className={`px-4 py-2 text-xs font-semibold rounded-xl uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
              activeCategory === tab.value
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_15px_-3px_rgba(56,189,248,0.4)] font-bold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search results banner if searching */}
      {searchQuery && (
        <div className="mb-6 p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-between text-xs text-slate-300">
          <span>
            অনুসন্ধানের ফলাফল <strong className="text-cyan-300">"{searchQuery}"</strong> ({filteredAndSortedWatches.length}টি ঘড়ি পাওয়া গেছে)
          </span>
          <button
            onClick={onClearSearch}
            className="flex items-center gap-1 text-cyan-400 hover:underline font-semibold"
          >
            <RotateCcw className="w-3 h-3" />
            <span>ফিল্টার মুছুন (Reset)</span>
          </button>
        </div>
      )}

      {/* Product Grid */}
      {filteredAndSortedWatches.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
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
        <div className="py-20 text-center rounded-2xl bg-[#091126]/60 border border-cyan-500/15 p-8 max-w-md mx-auto">
          <p className="text-base font-semibold text-white">কোনো ঘড়ি খুঁজে পাওয়া যায়নি</p>
          <p className="text-xs text-slate-400 mt-1">অনুগ্রহ করে অন্য কোনো শব্দ দিয়ে খুঁজুন বা ফিল্টার পরিবর্তন করুন।</p>
          <button
            onClick={() => {
              onSelectCategory('all');
              onClearSearch();
            }}
            className="mt-4 px-4 py-2 bg-cyan-500 text-slate-950 text-xs font-bold rounded-lg uppercase tracking-wider hover:bg-cyan-400 transition-colors"
          >
            সব ঘড়ি প্রদর্শন করুন
          </button>
        </div>
      )}

    </section>
  );
};
