import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Watch, CartItem, Order, Review, WatchCategory } from './types/watch.ts';
import { INITIAL_WATCHES, INITIAL_REVIEWS, INITIAL_FAQS } from './data/initialData.ts';
import { DEFAULT_SEO_SETTINGS } from './utils/shopCalculations.ts';
import { AuraSupabase, SiteStoreSettings } from './lib/supabase.ts';
import {
  applyThemePreset,
  getStoredThemeId,
  LuxuryThemePreset,
} from './data/themes.ts';
import { Header } from './components/Header.tsx';
import { HeroBanner } from './components/HeroBanner.tsx';
import { ProductCatalog } from './components/ProductCatalog.tsx';
import { QuickViewModal } from './components/QuickViewModal.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { WishlistDrawer } from './components/WishlistDrawer.tsx';
import { DirectOrderForm } from './components/DirectOrderForm.tsx';
import { CashMemoModal } from './components/CashMemoModal.tsx';
import { ParcelTrackerSection } from './components/ParcelTrackerSection.tsx';
import { ReviewsSection } from './components/ReviewsSection.tsx';
import { FaqAccordion } from './components/FaqAccordion.tsx';
import { AiSupportChatbot } from './components/AiSupportChatbot.tsx';
import { Footer } from './components/Footer.tsx';
import { AdminPage } from './components/AdminPage.tsx';

const DEFAULT_STORE_SETTINGS: SiteStoreSettings = {
  ...DEFAULT_SEO_SETTINGS,
  announcementText:
    'সারা দেশে ক্যাশ অন ডেলিভারি ও প্যাকেট খুলে চেক করার সুবিধা · ২ বছরের অফিসিয়াল ওয়ারেন্টি · হটলাইন: 01861321806',
  hotlinePhone: '+8801861321806',
  contactEmail: 'tanjimislam20267@gmail.com',
  insideCityFee: 60,
  outsideCityFee: 120,
  activePromoCode: 'AURA10',
  promoDiscountPercent: 10,
  activeTheme: '#1',
};

export default function App() {
  // SPA Route: '/' or '/admin'
  const [route, setRoute] = useState<'store' | 'admin'>(() =>
    typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')
      ? 'admin'
      : 'store'
  );

  // Theme State (10 Luxury Presets)
  const [activeTheme, setActiveTheme] = useState<LuxuryThemePreset>(() =>
    applyThemePreset(getStoredThemeId(), false)
  );

  // Cloud-Backed Storefront State
  const [watches, setWatches] = useState<Watch[]>(INITIAL_WATCHES);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [siteSettings, setSiteSettings] = useState<SiteStoreSettings>(DEFAULT_STORE_SETTINGS);

  // Visitor Browser Preferences (Cart & Wishlist)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('aura_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('aura_wishlist');
      return saved ? new Set(JSON.parse(saved)) : new Set<string>();
    } catch {
      return new Set<string>();
    }
  });

  // Catalog Filters
  const [activeCategory, setActiveCategory] = useState<WatchCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Drawers & Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewWatch, setQuickViewWatch] = useState<Watch | null>(null);
  const [cashMemoOrder, setCashMemoOrder] = useState<Order | null>(null);

  // Pre-filled Direct COD Order Form State
  const [preSelectedWatchId, setPreSelectedWatchId] = useState<string>('');
  const [preSelectedQty, setPreSelectedQty] = useState<number>(1);
  const [preSelectedLocation, setPreSelectedLocation] = useState<'inside' | 'outside'>('inside');
  const [preSelectedCoupon, setPreSelectedCoupon] = useState<string>('');

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3400);
  }, []);

  // Browser Navigation Sync (/ & /admin)
  const navigateTo = useCallback((target: 'store' | 'admin') => {
    const targetPath = target === 'admin' ? '/admin' : '/';
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(window.location.pathname.startsWith('/admin') ? 'admin' : 'store');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Apply Document Title / Meta SEO
  useEffect(() => {
    if (siteSettings.title) {
      document.title = siteSettings.title;
    }
  }, [siteSettings.title]);

  // Fetch Storefront Data from Supabase
  const refreshStorefront = useCallback(async () => {
    const [productsRes, reviewsRes, settingsRes] = await Promise.allSettled([
      AuraSupabase.fetchProducts(),
      AuraSupabase.fetchReviews(),
      AuraSupabase.fetchSiteSettings(),
    ]);

    if (productsRes.status === 'fulfilled' && productsRes.value.length > 0) {
      setWatches(
        productsRes.value.map((p) => ({
          ...p,
          category: (p.category as Watch['category']) || 'automatic',
          stockStatus: (p.stockStatus as Watch['stockStatus']) || 'In Stock',
        }))
      );
    }

    if (reviewsRes.status === 'fulfilled' && reviewsRes.value.length > 0) {
      setReviews(reviewsRes.value);
    }

    if (settingsRes.status === 'fulfilled' && settingsRes.value) {
      const merged: SiteStoreSettings = {
        ...DEFAULT_STORE_SETTINGS,
        ...settingsRes.value,
      };
      setSiteSettings(merged);
      if (merged.activeTheme) {
        setActiveTheme(applyThemePreset(merged.activeTheme, true));
      }
    }
  }, []);

  useEffect(() => {
    void refreshStorefront();

    const unsubscribe = AuraSupabase.subscribeToStorefrontChanges({
      onReviewsChange: () => {
        void AuraSupabase.fetchReviews()
          .then((list) => {
            if (list.length > 0) setReviews(list);
          })
          .catch(() => {});
      },
      onProductsChange: () => {
        void AuraSupabase.fetchProducts()
          .then((list) => {
            if (list.length > 0) {
              setWatches(
                list.map((p) => ({
                  ...p,
                  category: (p.category as Watch['category']) || 'automatic',
                  stockStatus: (p.stockStatus as Watch['stockStatus']) || 'In Stock',
                }))
              );
            }
          })
          .catch(() => {});
      },
      onSettingsChange: () => {
        void AuraSupabase.fetchSiteSettings()
          .then((s) => {
            if (!s) return;
            setSiteSettings((prev) => ({ ...prev, ...s }));
            if (s.activeTheme) {
              setActiveTheme(applyThemePreset(s.activeTheme, true));
            }
          })
          .catch(() => {});
      },
    });

    return () => unsubscribe();
  }, [refreshStorefront]);

  // Persist Cart & Wishlist
  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('aura_wishlist', JSON.stringify(Array.from(wishlistIds)));
  }, [wishlistIds]);

  // Theme Switcher Handler
  const handleSelectTheme = async (themeId: string, persistCloud = false) => {
    const applied = applyThemePreset(themeId, true);
    setActiveTheme(applied);
    showToast(`থিম পরিবর্তন হয়েছে: ${applied.tag} ${applied.name}`);

    if (persistCloud) {
      try {
        await AuraSupabase.saveActiveTheme(applied.tag, siteSettings);
        setSiteSettings((prev) => ({ ...prev, activeTheme: applied.tag }));
      } catch {
        // Admin persistence optional if offline or unauthenticated
      }
    }
  };

  // Cart Handlers
  const handleAddToCart = (watch: Watch, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.watch.id === watch.id);
      if (existing) {
        return prev.map((item) =>
          item.watch.id === watch.id ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { watch, quantity: qty }];
    });
    showToast(`কার্টে যুক্ত হয়েছে: ${watch.title}`);
  };

  const handleUpdateCartQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.watch.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.watch.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.watch.id !== id));
  };

  // Wishlist Handlers
  const handleToggleWishlist = (watch: Watch) => {
    setWishlistIds((prev) => {
      const next = new Set(prev);
      if (next.has(watch.id)) {
        next.delete(watch.id);
        showToast(`উইশলিস্ট থেকে সরানো হয়েছে: ${watch.title}`);
      } else {
        next.add(watch.id);
        showToast(`উইশলিস্টে যুক্ত হয়েছে: ${watch.title}`);
      }
      return next;
    });
  };

  const wishlistedWatches = watches.filter((w) => wishlistIds.has(w.id));

  // Scroll & Pre-select Handlers
  const handleExploreClick = () => {
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDirectOrderClick = (watch?: Watch) => {
    if (watch) {
      setPreSelectedWatchId(watch.id);
      setPreSelectedQty(1);
    }
    const el = document.getElementById('direct-order-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleProceedFromCart = (cartSummary: {
    items: CartItem[];
    location: 'inside' | 'outside';
    couponCode: string;
  }) => {
    if (cartSummary.items.length > 0) {
      setPreSelectedWatchId(cartSummary.items[0].watch.id);
      setPreSelectedQty(cartSummary.items[0].quantity);
    }
    setPreSelectedLocation(cartSummary.location);
    setPreSelectedCoupon(cartSummary.couponCode);
    const el = document.getElementById('direct-order-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderPlaced = (newOrder: Order) => {
    setCartItems([]);
    setCashMemoOrder(newOrder);
    showToast(`অর্ডার কনফার্ম হয়েছে! কোড: ${newOrder.orderNumber}`);
  };

  const handleReviewAdded = (newRev: Review) => {
    setReviews((prev) => {
      if (prev.some((r) => r.id === newRev.id)) return prev;
      return [newRev, ...prev];
    });
    showToast('ধন্যবাদ! আপনার রিভিউ লাইভ প্রকাশিত হয়েছে।');
  };

  return (
    <>
      {/* Global Toast */}
      {toastMessage && (
        <div
          className="aura-card fixed top-24 right-5 z-50 px-4 py-3 rounded-2xl text-xs font-bold flex items-center gap-2.5 animate-fade-in backdrop-blur-xl"
          style={{ borderColor: 'var(--theme-accent)' }}
        >
          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
          <span style={{ color: 'var(--theme-text)' }}>{toastMessage}</span>
        </div>
      )}

      {route === 'admin' ? (
        <AdminPage
          onBackToStore={() => navigateTo('store')}
          watches={watches}
          reviews={reviews}
          siteSettings={siteSettings}
          activeTheme={activeTheme}
          onSelectTheme={handleSelectTheme}
          onRefreshStorefront={refreshStorefront}
          onViewMemo={setCashMemoOrder}
          showToast={showToast}
        />
      ) : (
        <div
          id="top"
          className="min-h-screen flex flex-col transition-colors duration-300"
          style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-text)' }}
        >
          <Header
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            cartCount={cartItems.reduce((acc, c) => acc + c.quantity, 0)}
            wishlistCount={wishlistIds.size}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            activeTheme={activeTheme}
            onSelectTheme={(id) => void handleSelectTheme(id, false)}
            onNavigateAdmin={() => navigateTo('admin')}
            announcementText={siteSettings.announcementText}
          />

          <main className="flex-1">
            <HeroBanner
              onExploreClick={handleExploreClick}
              onDirectOrderClick={() => handleDirectOrderClick()}
            />

            <ProductCatalog
              watches={watches}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={handleAddToCart}
              onQuickView={setQuickViewWatch}
              onDirectOrder={(watch) => handleDirectOrderClick(watch)}
            />

            <DirectOrderForm
              watches={watches}
              preSelectedWatchId={preSelectedWatchId}
              preSelectedQty={preSelectedQty}
              preSelectedLocation={preSelectedLocation}
              preSelectedCoupon={preSelectedCoupon}
              insideCityFee={siteSettings.insideCityFee}
              outsideCityFee={siteSettings.outsideCityFee}
              activePromoCode={siteSettings.activePromoCode}
              promoDiscountPercent={siteSettings.promoDiscountPercent}
              hotlinePhone={siteSettings.hotlinePhone}
              onOrderPlaced={handleOrderPlaced}
            />

            <ParcelTrackerSection onViewMemo={setCashMemoOrder} />

            <ReviewsSection
              reviews={reviews}
              watches={watches}
              onReviewAdded={handleReviewAdded}
            />

            <FaqAccordion faqs={INITIAL_FAQS} />
          </main>

          <Footer
            hotlinePhone={siteSettings.hotlinePhone}
            contactEmail={siteSettings.contactEmail}
            onNavigateAdmin={() => navigateTo('admin')}
          />

          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cartItems}
            insideCityFee={siteSettings.insideCityFee}
            outsideCityFee={siteSettings.outsideCityFee}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onProceedToCheckout={handleProceedFromCart}
          />

          <WishlistDrawer
            isOpen={isWishlistOpen}
            onClose={() => setIsWishlistOpen(false)}
            wishlistedWatches={wishlistedWatches}
            onRemoveFromWishlist={(id) => {
              setWishlistIds((prev) => {
                const next = new Set(prev);
                next.delete(id);
                return next;
              });
            }}
            onAddToCart={handleAddToCart}
          />

          <QuickViewModal
            watch={quickViewWatch}
            isOpen={Boolean(quickViewWatch)}
            onClose={() => setQuickViewWatch(null)}
            isWishlisted={quickViewWatch ? wishlistIds.has(quickViewWatch.id) : false}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onDirectOrder={(watch) => {
              setQuickViewWatch(null);
              handleDirectOrderClick(watch);
            }}
          />

          <AiSupportChatbot />
        </div>
      )}

      {/* Cash Memo & Warranty Modal shared across Storefront & Admin */}
      <CashMemoModal
        order={cashMemoOrder}
        isOpen={Boolean(cashMemoOrder)}
        onClose={() => setCashMemoOrder(null)}
        hotlinePhone={siteSettings.hotlinePhone}
      />
    </>
  );
}
