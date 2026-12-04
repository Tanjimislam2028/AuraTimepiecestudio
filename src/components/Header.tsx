import React, { useState } from 'react';
import { Crown, Search, ShoppingBag, Heart, ShieldCheck, X } from 'lucide-react';
import { WatchCategory } from '../types/watch.ts';

interface HeaderProps {
  activeCategory: WatchCategory;
  onSelectCategory: (category: WatchCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
}) => {
  const [showSearchMobile, setShowSearchMobile] = useState(false);

  const categories: { label: string; value: WatchCategory }[] = [
    { label: 'সব ঘড়ি (All)', value: 'all' },
    { label: 'অটোমেটিক (Automatic)', value: 'automatic' },
    { label: 'ক্রোনোগ্রাফ (Chrono)', value: 'chronograph' },
    { label: 'মিনিমালিস্ট (Minimal)', value: 'minimalist' },
    { label: 'লেদার সিরিজ (Leather)', value: 'luxury-leather' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#070b19]/90 border-b border-cyan-500/15 transition-all">
      {/* Top micro announcement */}
      <div className="bg-gradient-to-r from-[#09112a] via-[#0f1d44] to-[#09112a] border-b border-cyan-500/10 py-1.5 px-4 text-center">
        <p className="text-xs text-slate-300 font-medium tracking-wide flex items-center justify-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 inline" />
          <span>সারা দেশে ক্যাশ অন ডেলিভারি ও প্যাকেট খুলে চেক করার সুবিধা · ২ বছরের অফিসিয়াল ওয়ারেন্টি · হটলাইন: 01861321806</span>
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-20">
          
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#"
            className="flex items-center gap-2.5 text-slate-100 hover:text-cyan-400 transition-colors shrink-0 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/10 border border-cyan-400/30 flex items-center justify-center shadow-[0_0_15px_-3px_rgba(56,189,248,0.3)] group-hover:border-cyan-400/60 transition-all">
              <Crown className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-white font-['Outfit',sans-serif] uppercase">
                Aura <span className="text-cyan-400 font-light">Timepiece</span>
              </span>
              <span className="text-[10px] tracking-[0.25em] text-slate-400 font-medium uppercase">
                Studio · অরা টাইমপিস
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links (Single-line whitespace-nowrap) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => {
                  onSelectCategory(cat.value);
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`whitespace-nowrap py-1 transition-colors relative text-xs tracking-wider uppercase font-semibold ${
                  activeCategory === cat.value
                    ? 'text-cyan-400'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {cat.label}
                {activeCategory === cat.value && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                )}
              </button>
            ))}
          </nav>

          {/* Zone 3: Interactive Affordances (Search, Wishlist, Cart) */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Desktop Search Bar */}
            <div className="relative hidden md:block w-48 xl:w-64">
              <input
                type="text"
                placeholder="ঘড়ি বা স্পেক্স খুঁজুন..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#0c142c] border border-cyan-500/20 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Mobile Search Toggle */}
            <button
              onClick={() => setShowSearchMobile(!showSearchMobile)}
              className="md:hidden p-2 text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50 rounded-lg transition-colors"
              aria-label="Toggle mobile search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 text-slate-300 hover:text-cyan-400 hover:bg-[#0c142c] border border-cyan-500/20 rounded-xl transition-all"
              aria-label={`View Wishlist, ${wishlistCount} items`}
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-cyan-500 text-slate-950 font-bold text-[11px] rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(56,189,248,0.7)]">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold rounded-xl text-xs uppercase tracking-wider shadow-[0_0_20px_-3px_rgba(56,189,248,0.4)] transition-all active:scale-95"
              aria-label={`Open Cart Drawer, ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline font-bold">কার্ট (Cart)</span>
              <span className="w-5 h-5 rounded-full bg-slate-950 text-cyan-300 text-[11px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>

        </div>

        {/* Mobile Search Dropdown */}
        {showSearchMobile && (
          <div className="md:hidden pb-4 pt-1">
            <div className="relative">
              <input
                type="text"
                placeholder="ঘড়ি, ডায়াল বা স্পেক্স খুঁজুন..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                autoFocus
                className="w-full pl-9 pr-4 py-2.5 bg-[#0c142c] border border-cyan-500/30 rounded-lg text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-cyan-400"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-3.5 text-slate-400 hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mobile Category Horizontal Scroll Strip */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-none text-xs">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => {
                onSelectCategory(cat.value);
                const el = document.getElementById('catalog-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`whitespace-nowrap px-3 py-1.5 rounded-lg font-medium tracking-wide uppercase transition-colors shrink-0 ${
                activeCategory === cat.value
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                  : 'bg-[#0c142c] text-slate-300 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
