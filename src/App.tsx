/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Lock, CheckCircle2 } from 'lucide-react';
import { Watch, CartItem, Order, Review, WatchCategory } from './types/watch.ts';
import {
  INITIAL_WATCHES,
  INITIAL_REVIEWS,
  INITIAL_ORDERS,
  INITIAL_FAQS,
} from './data/initialData.ts';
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
import { AdminPanelModal } from './components/AdminPanelModal.tsx';
import { Footer } from './components/Footer.tsx';

export default function App() {
  // --- Persistent & In-Memory State ---
  const [watches, setWatches] = useState<Watch[]>(() => {
    try {
      const saved = localStorage.getItem('aura_watches');
      if (saved) {
        const parsed: Watch[] = JSON.parse(saved);
        return parsed.map((p) => {
          const fresh = INITIAL_WATCHES.find((init) => init.id === p.id);
          return fresh ? { ...fresh, ...p, descriptionBn: fresh.descriptionBn || p.descriptionBn } : p;
        });
      }
      return INITIAL_WATCHES;
    } catch {
      return INITIAL_WATCHES;
    }
  });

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

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('aura_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('aura_reviews');
      if (saved) {
        const parsed: Review[] = JSON.parse(saved);
        const filtered = parsed.filter((r) => r.id !== 'rev-02');
        return filtered.length > 0 ? filtered : INITIAL_REVIEWS;
      }
      return INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  // Category and Search Filtering
  const [activeCategory, setActiveCategory] = useState<WatchCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Drawers state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewWatch, setQuickViewWatch] = useState<Watch | null>(null);
  const [cashMemoOrder, setCashMemoOrder] = useState<Order | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Pre-selected watch for direct COD form
  const [preSelectedWatchId, setPreSelectedWatchId] = useState<string>('');

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('aura_watches', JSON.stringify(watches));
  }, [watches]);

  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('aura_wishlist', JSON.stringify(Array.from(wishlistIds)));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem('aura_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('aura_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // --- Cart Actions ---
  const handleAddToCart = (watch: Watch, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.watch.id === watch.id);
      if (existing) {
        return prev.map((item) =>
          item.watch.id === watch.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { watch, quantity: qty }];
    });
    showToast(`কার্টে যোগ করা হয়েছে: "${watch.title}"`);
  };

  const handleUpdateCartQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.watch.id === id ? { ...item, quantity: newQty } : item
      )
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.watch.id !== id));
  };

  // --- Wishlist Actions ---
  const handleToggleWishlist = (watch: Watch) => {
    setWishlistIds((prev) => {
      const next = new Set(prev);
      if (next.has(watch.id)) {
        next.delete(watch.id);
        showToast(`উইশলিস্ট থেকে সরানো হয়েছে: "${watch.title}"`);
      } else {
        next.add(watch.id);
        showToast(`উইশলিস্টে যুক্ত করা হয়েছে: "${watch.title}" ❤️`);
      }
      return next;
    });
  };

  const wishlistedWatches = watches.filter((w) => wishlistIds.has(w.id));

  // --- Navigation & Scrolls ---
  const handleExploreClick = () => {
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDirectOrderClick = (watch?: Watch) => {
    if (watch) {
      setPreSelectedWatchId(watch.id);
    }
    const el = document.getElementById('direct-order-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleProceedFromCart = (cartSummary: {
    items: CartItem[];
    location: 'inside' | 'outside';
    couponCode: string;
    subtotal: number;
    discount: number;
    shipping: number;
    grandTotal: number;
  }) => {
    if (cartSummary.items.length > 0) {
      setPreSelectedWatchId(cartSummary.items[0].watch.id);
    }
    const el = document.getElementById('direct-order-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // --- Order Created Callback ---
  const handleOrderPlaced = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    // Clear cart if ordered
    setCartItems([]);
    // Open Cash Memo Modal immediately
    setCashMemoOrder(newOrder);
    showToast(`অর্ডার সফল হয়েছে! Order #${newOrder.orderNumber} placed successfully.`);
  };

  // --- Admin CRUD Handlers ---
  const handleAddWatch = (newWatch: Watch) => {
    setWatches((prev) => [newWatch, ...prev]);
    showToast(`Added new model "${newWatch.title}" to store`);
  };

  const handleUpdateWatch = (updatedWatch: Watch) => {
    setWatches((prev) =>
      prev.map((w) => (w.id === updatedWatch.id ? updatedWatch : w))
    );
    showToast(`Updated "${updatedWatch.title}" price & inventory`);
  };

  const handleDeleteWatch = (watchId: string) => {
    setWatches((prev) => prev.filter((w) => w.id !== watchId));
    showToast('Watch removed from live store.');
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Order status updated to "${status}"`);
  };

  return (
    <div className="min-h-screen bg-[#070b19] text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 p-4 rounded-2xl bg-[#091126] border border-cyan-400 text-cyan-300 text-xs font-semibold shadow-[0_10px_30px_rgba(56,189,248,0.3)] flex items-center gap-2.5 animate-fade-in backdrop-blur-xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Header & Top Navigation Bar */}
      <Header
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartItems.reduce((acc, c) => acc + c.quantity, 0)}
        wishlistCount={wishlistIds.size}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      <main className="flex-1">
        {/* 2. Hero Section & Banner */}
        <HeroBanner
          onExploreClick={handleExploreClick}
          onDirectOrderClick={() => handleDirectOrderClick()}
        />

        {/* 3. Interactive Product Catalog & Filtering System */}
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

        {/* 5. Direct WhatsApp Order & Cash on Delivery (COD) Form */}
        <DirectOrderForm
          watches={watches}
          preSelectedWatchId={preSelectedWatchId}
          onOrderPlaced={handleOrderPlaced}
        />

        {/* 6. Digital Cash Memo & Warranty Tracking Module */}
        <ParcelTrackerSection
          orders={orders}
          onViewMemo={setCashMemoOrder}
        />

        {/* 7. Customer Reviews & Ratings Section */}
        <ReviewsSection
          reviews={reviews}
          watches={watches}
          onAddReview={(newRev) => {
            setReviews((prev) => [newRev, ...prev]);
            showToast('Thank you for your verified review!');
          }}
        />

        {/* 8. Searchable FAQ Accordion */}
        <FaqAccordion faqs={INITIAL_FAQS} />
      </main>

      {/* Footer */}
      <Footer />

      {/* 4. Sliding Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedFromCart}
      />

      {/* Wishlist Drawer */}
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

      {/* Quick View Modal */}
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

      {/* 6. Digital Cash Memo & Embedded 2-Year Warranty Card Modal */}
      <CashMemoModal
        order={cashMemoOrder}
        isOpen={Boolean(cashMemoOrder)}
        onClose={() => setCashMemoOrder(null)}
      />

      {/* 9. Bottom-Left Floating AI Customer Support Chatbot ('Aura Assistant') */}
      <AiSupportChatbot />

      {/* 10. Password-Protected Admin Management Panel Button (Strictly bottom-right) */}
      <aside
        aria-label="Admin Access Management"
        className="fixed bottom-6 right-6 z-50"
      >
        <button
          onClick={() => setIsAdminOpen(true)}
          className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-[#0a1228] hover:bg-[#0e1a3d] border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 font-bold rounded-2xl text-[11px] sm:text-xs uppercase tracking-wider shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_-3px_rgba(56,189,248,0.3)] transition-all transform hover:scale-105 active:scale-95 group"
          aria-label="Admin Access Panel"
        >
          <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 group-hover:rotate-12 transition-transform" />
          <span>Admin</span>
        </button>
      </aside>

      {/* 10. Admin Management Panel Modal */}
      <AdminPanelModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        watches={watches}
        orders={orders}
        onAddWatch={handleAddWatch}
        onUpdateWatch={handleUpdateWatch}
        onDeleteWatch={handleDeleteWatch}
        onUpdateOrderStatus={handleUpdateOrderStatus}
      />

    </div>
  );
}
