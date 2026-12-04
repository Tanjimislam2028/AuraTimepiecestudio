import React, { useState, useRef, useEffect } from 'react';
import {
  Crown,
  Search,
  ShoppingBag,
  Heart,
  ShieldCheck,
  X,
  Palette,
  ChevronDown,
  Shield,
  Check,
} from 'lucide-react';
import { WatchCategory } from '../types/watch.ts';
import { LUXURY_THEMES, LuxuryThemePreset } from '../data/themes.ts';

interface HeaderProps {
  activeCategory: WatchCategory;
  onSelectCategory: (category: WatchCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  activeTheme: LuxuryThemePreset;
  onSelectTheme: (themeId: string) => void;
  onNavigateAdmin: () => void;
  announcementText?: string;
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
  activeTheme,
  onSelectTheme,
  onNavigateAdmin,
  announcementText,
}) => {
  const [showSearchMobile, setShowSearchMobile] = useState(false);
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setIsThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const categories: { label: string; value: WatchCategory }[] = [
    { label: 'সব ঘড়ি', value: 'all' },
    { label: 'অটোমেটিক', value: 'automatic' },
    { label: 'ক্রোনোগ্রাফ', value: 'chronograph' },
    { label: 'মিনিমালিস্ট', value: 'minimalist' },
    { label: 'লেদার সিরিজ', value: 'luxury-leather' },
  ];

  const handleCategoryClick = (value: WatchCategory) => {
    onSelectCategory(value);
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className="sticky top-0 z-40 w-full backdrop-blur-xl border-b transition-colors duration-300"
      style={{
        backgroundColor: 'var(--theme-header-bg)',
        borderColor: 'var(--theme-border)',
      }}
    >
      {/* Top micro announcement */}
      <div
        className="border-b py-1.5 px-4 text-center"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
        }}
      >
        <p
          className="text-[11px] sm:text-xs font-medium tracking-wide flex items-center justify-center gap-2"
          style={{ color: 'var(--theme-text-muted)' }}
        >
          <ShieldCheck
            className="w-3.5 h-3.5 shrink-0"
            style={{ color: 'var(--theme-accent)' }}
          />
          <span className="truncate">
            {announcementText ||
              'সারা দেশে ক্যাশ অন ডেলিভারি ও প্যাকেট খুলে চেক করার সুবিধা · ২ বছরের অফিসিয়াল ওয়ারেন্টি · হটলাইন: 01861321806'}
          </span>
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 sm:gap-5 h-20">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div
              className="w-10 h-10 rounded-xl border flex items-center justify-center transition-all"
              style={{
                backgroundColor: 'var(--theme-accent-15)',
                borderColor: 'var(--theme-accent-35)',
              }}
            >
              <Crown
                className="w-5 h-5 group-hover:scale-110 transition-transform"
                style={{ color: 'var(--theme-accent)' }}
              />
            </div>
            <div className="flex flex-col">
              <span
                className="text-sm sm:text-lg font-extrabold tracking-tight font-['Outfit',sans-serif] uppercase whitespace-nowrap"
                style={{ color: 'var(--theme-text)' }}
              >
                AURA <span style={{ color: 'var(--theme-accent)' }}>TIMEPIECE</span> STUDIO
              </span>
              <span
                className="text-[10px] tracking-[0.2em] font-medium uppercase"
                style={{ color: 'var(--theme-text-muted)' }}
              >
                অরা টাইমপিস স্টুডিও · হরোলজি
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden xl:flex items-center gap-5 text-xs font-semibold">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => handleCategoryClick(cat.value)}
                  className="whitespace-nowrap py-1.5 transition-colors relative tracking-wide"
                  style={{
                    color: isActive ? 'var(--theme-accent)' : 'var(--theme-text-muted)',
                  }}
                >
                  {cat.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 w-full h-[2px] rounded-full"
                      style={{ backgroundColor: 'var(--theme-accent)' }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Search, 10-Theme Switcher, Wishlist, Cart, Admin */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Desktop Search Bar */}
            <div className="relative hidden md:block w-44 lg:w-52">
              <input
                type="text"
                placeholder="ঘড়ি বা স্পেক্স খুঁজুন..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-8 pr-7 py-2 rounded-xl text-xs border focus:outline-none transition-all"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text)',
                }}
              />
              <Search
                className="w-3.5 h-3.5 absolute left-2.5 top-2.5"
                style={{ color: 'var(--theme-text-muted)' }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-2.5"
                  style={{ color: 'var(--theme-text-muted)' }}
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Mobile Search Toggle */}
            <button
              type="button"
              onClick={() => setShowSearchMobile(!showSearchMobile)}
              className="md:hidden p-2 rounded-xl border transition-colors"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text)',
              }}
              aria-label="Toggle mobile search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* 10-Theme Pro Switcher Dropdown */}
            <div className="relative" ref={themeMenuRef}>
              <button
                type="button"
                onClick={() => setIsThemeMenuOpen((prev) => !prev)}
                className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-semibold transition-all"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: isThemeMenuOpen ? 'var(--theme-accent)' : 'var(--theme-border)',
                  color: 'var(--theme-text)',
                }}
                aria-label="Switch luxury color theme"
                title="Switch Theme Preset (#1 - #10)"
              >
                <span
                  className="w-3 h-3 rounded-full border shrink-0"
                  style={{
                    backgroundColor: activeTheme.accent,
                    borderColor: 'var(--theme-border)',
                  }}
                />
                <Palette
                  className="w-3.5 h-3.5 hidden sm:inline shrink-0"
                  style={{ color: 'var(--theme-accent)' }}
                />
                <span className="hidden lg:inline max-w-[92px] truncate text-[11px]">
                  {activeTheme.tag} {activeTheme.name.split(' ')[0]}
                </span>
                <ChevronDown className="w-3 h-3 opacity-70" />
              </button>

              {isThemeMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-72 rounded-2xl border shadow-2xl p-2 z-50 animate-fade-in"
                  style={{
                    backgroundColor: 'var(--theme-surface)',
                    borderColor: 'var(--theme-border)',
                  }}
                >
                  <div
                    className="px-2.5 py-1.5 mb-1 border-b flex items-center justify-between"
                    style={{ borderColor: 'var(--theme-border)' }}
                  >
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: 'var(--theme-accent)' }}
                    >
                      ১০টি লাক্সারি থিম প্রিসেট
                    </span>
                    <span
                      className="text-[10px]"
                      style={{ color: 'var(--theme-text-muted)' }}
                    >
                      {activeTheme.tag}/10
                    </span>
                  </div>
                  <div className="max-h-80 overflow-y-auto space-y-1">
                    {LUXURY_THEMES.map((theme) => {
                      const selected = theme.tag === activeTheme.tag;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => {
                            onSelectTheme(theme.tag);
                            setIsThemeMenuOpen(false);
                          }}
                          className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left text-xs transition-all"
                          style={{
                            backgroundColor: selected
                              ? 'var(--theme-accent-15)'
                              : 'transparent',
                            border: selected
                              ? '1px solid var(--theme-accent-35)'
                              : '1px solid transparent',
                            color: 'var(--theme-text)',
                          }}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className="w-6 h-6 rounded-lg border flex items-center justify-center shrink-0"
                              style={{
                                backgroundColor: theme.bg,
                                borderColor: theme.accent,
                              }}
                            >
                              <span
                                className="w-2.5 h-2.5 rounded-full"
                                style={{ backgroundColor: theme.accent }}
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="font-bold truncate text-[11px]">
                                {theme.tag} · {theme.name}
                              </div>
                              <div
                                className="text-[10px] truncate"
                                style={{ color: 'var(--theme-text-muted)' }}
                              >
                                {theme.nameBn}
                              </div>
                            </div>
                          </div>
                          {selected && (
                            <Check
                              className="w-3.5 h-3.5 shrink-0"
                              style={{ color: 'var(--theme-accent)' }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              type="button"
              onClick={onOpenWishlist}
              className="relative p-2 sm:p-2.5 rounded-xl border transition-all"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text)',
              }}
              aria-label={`View Wishlist, ${wishlistCount} items`}
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              {wishlistCount > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 font-bold text-[10px] rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: 'var(--theme-accent)',
                    color: 'var(--theme-btn-text)',
                  }}
                >
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={onOpenCart}
              className="aura-btn-primary relative flex items-center gap-1.5 px-3 py-2 font-bold rounded-xl text-xs tracking-wide active:scale-95"
              aria-label={`Open Cart Drawer, ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">কার্ট</span>
              <span
                className="w-5 h-5 rounded-full text-[11px] font-extrabold flex items-center justify-center tabular-nums"
                style={{
                  backgroundColor: 'var(--theme-bg)',
                  color: 'var(--theme-accent)',
                }}
              >
                {cartCount}
              </span>
            </button>

            {/* Admin Portal Route Link */}
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigateAdmin();
              }}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-bold transition-all"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-accent-35)',
                color: 'var(--theme-accent)',
              }}
              aria-label="Open Admin Dashboard"
            >
              <Shield className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </a>
          </div>
        </div>

        {/* Mobile Search Dropdown */}
        {showSearchMobile && (
          <div className="md:hidden pb-3 pt-1">
            <div className="relative">
              <input
                type="text"
                placeholder="ঘড়ি, ডায়াল বা স্পেক্স খুঁজুন..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                autoFocus
                className="w-full pl-9 pr-8 py-2.5 rounded-xl text-sm border focus:outline-none"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-accent-35)',
                  color: 'var(--theme-text)',
                }}
              />
              <Search
                className="w-4 h-4 absolute left-3 top-3"
                style={{ color: 'var(--theme-text-muted)' }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-3"
                  style={{ color: 'var(--theme-text-muted)' }}
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mobile Category Horizontal Scroll Strip */}
        <div className="xl:hidden flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-none text-xs">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => handleCategoryClick(cat.value)}
                className="whitespace-nowrap px-3 py-1.5 rounded-lg font-semibold transition-colors shrink-0 border"
                style={{
                  backgroundColor: isActive
                    ? 'var(--theme-accent-15)'
                    : 'var(--theme-surface)',
                  borderColor: isActive ? 'var(--theme-accent)' : 'var(--theme-border)',
                  color: isActive ? 'var(--theme-accent)' : 'var(--theme-text-muted)',
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
