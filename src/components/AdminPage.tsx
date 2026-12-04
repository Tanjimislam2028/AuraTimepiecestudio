import React, { useState, useEffect, useMemo } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  Crown,
  ArrowLeft,
  Lock,
  LogOut,
  Package,
  Truck,
  Star,
  Palette,
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  Search,
  Copy,
  Phone,
  MessageCircle,
  ShieldCheck,
  AlertCircle,
  Loader2,
  FileText,
  DollarSign,
  Clock,
  CheckCircle2,
  Settings,
} from 'lucide-react';
import { Watch, Order, Review, WatchCategory } from '../types/watch.ts';
import { AuraSupabase, SiteStoreSettings } from '../lib/supabase.ts';
import { LUXURY_THEMES, LuxuryThemePreset } from '../data/themes.ts';
import { formatBDT } from '../utils/shopCalculations.ts';
import { resolveWatchImage, PRESET_WATCH_IMAGES } from '../utils/imageResolver.ts';

interface AdminPageProps {
  onBackToStore: () => void;
  watches: Watch[];
  reviews: Review[];
  siteSettings: SiteStoreSettings;
  activeTheme: LuxuryThemePreset;
  onSelectTheme: (themeId: string, persistCloud?: boolean) => Promise<void> | void;
  onRefreshStorefront: () => Promise<void>;
  onViewMemo: (order: Order) => void;
  showToast: (msg: string) => void;
}

const ORDER_STATUSES: Order['status'][] = [
  'Order Placed',
  'Verified',
  'Packed',
  'Out for Delivery',
  'Delivered',
];

export const AdminPage: React.FC<AdminPageProps> = ({
  onBackToStore,
  watches,
  reviews,
  siteSettings,
  activeTheme,
  onSelectTheme,
  onRefreshStorefront,
  onViewMemo,
  showToast,
}) => {
  const [session, setSession] = useState<Session | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'reviews' | 'theme'>(
    'orders'
  );

  // Admin Orders state
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [orderSearch, setOrderSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [savingOrder, setSavingOrder] = useState(false);

  // Products state
  const [productSearch, setProductSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState<Watch | null>(null);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);

  // New Product form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<WatchCategory>('automatic');
  const [newPrice, setNewPrice] = useState(18500);
  const [newOriginalPrice, setNewOriginalPrice] = useState(22000);
  const [newCaseDiameter, setNewCaseDiameter] = useState('৪২মিমি');
  const [newStrapMaterial, setNewStrapMaterial] = useState('৩১৬L সলিড স্টেইনলেস স্টিল');
  const [newGlass, setNewGlass] = useState('স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল');
  const [newMovement, setNewMovement] = useState('Seiko NH35A অটোমেটিক');
  const [newWaterResistance, setNewWaterResistance] = useState('১০ ATM (১০০ মিটার)');
  const [newStockStatus, setNewStockStatus] = useState<Watch['stockStatus']>('In Stock');
  const [newStockCount, setNewStockCount] = useState(10);
  const [newImage, setNewImage] = useState(PRESET_WATCH_IMAGES[0].value);
  const [newDescriptionBn, setNewDescriptionBn] = useState(
    'প্রিমিয়াম স্যাফায়ার গ্লাস ও ৩১৬L সার্জিক্যাল স্টিল কেসসহ লাক্সারি টাইমপিস।'
  );
  const [newHighlightsText, setNewHighlightsText] = useState(
    'অরিজিনাল সুইস/জাপানিজ মুভমেন্ট\nস্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল গ্লাস\n২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি'
  );

  // Store Settings state
  const [settingsForm, setSettingsForm] = useState<SiteStoreSettings>(siteSettings);
  const [savingSettings, setSavingSettings] = useState(false);

  // Confirmation modal state
  const [confirmDelete, setConfirmDelete] = useState<{
    type: 'order' | 'product' | 'review';
    id: string;
    label: string;
  } | null>(null);

  useEffect(() => {
    setSettingsForm(siteSettings);
  }, [siteSettings]);

  const loadOrders = async () => {
    setOrdersLoading(true);
    try {
      const list = await AuraSupabase.fetchAdminOrders();
      setOrders(
        list.map((o) => ({
          ...o,
          status: (ORDER_STATUSES.includes(o.status as Order['status'])
            ? o.status
            : 'Order Placed') as Order['status'],
        }))
      );
    } catch (err) {
      console.error('Failed to fetch admin orders:', err);
      showToast('অর্ডার তালিকা লোড করতে সমস্যা হয়েছে।');
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    AuraSupabase.getSession().then((s) => {
      if (!mounted) return;
      setSession(s);
      setCheckingAuth(false);
      if (s) {
        void loadOrders();
      }
    });

    const { data } = AuraSupabase.onAuthStateChange((nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      if (nextSession) {
        void loadOrders();
      } else {
        setOrders([]);
      }
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !passwordInput || authLoading) return;
    setAuthLoading(true);
    setAuthError('');
    try {
      const nextSession = await AuraSupabase.signInAdmin(emailInput.trim(), passwordInput);
      setSession(nextSession);
      setPasswordInput('');
      showToast('অ্যাডমিন ড্যাশবোর্ডে স্বাগতম!');
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'ইমেইল বা পাসওয়ার্ড সঠিক নয়।';
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await AuraSupabase.signOutAdmin();
    setSession(null);
    showToast('সফলভাবে লগআউট হয়েছে।');
  };

  // Analytics metrics
  const stats = useMemo(() => {
    const pendingCount = orders.filter((o) => o.status === 'Order Placed').length;
    const deliveredCount = orders.filter((o) => o.status === 'Delivered').length;
    const totalRevenue = orders.reduce((acc, o) => acc + (Number(o.grandTotal) || 0), 0);
    return {
      totalOrders: orders.length,
      pendingCount,
      deliveredCount,
      totalRevenue,
      totalProducts: watches.length,
      totalReviews: reviews.length,
    };
  }, [orders, watches.length, reviews.length]);

  const filteredOrders = useMemo(() => {
    return orders.filter((ord) => {
      const matchesStatus = statusFilter === 'all' || ord.status === statusFilter;
      if (!matchesStatus) return false;
      if (!orderSearch.trim()) return true;
      const q = orderSearch.toLowerCase().trim();
      return (
        ord.orderNumber.toLowerCase().includes(q) ||
        ord.customerName.toLowerCase().includes(q) ||
        ord.phone.toLowerCase().includes(q) ||
        ord.watchTitle.toLowerCase().includes(q) ||
        ord.warrantySerial.toLowerCase().includes(q)
      );
    });
  }, [orders, orderSearch, statusFilter]);

  const filteredProducts = useMemo(() => {
    if (!productSearch.trim()) return watches;
    const q = productSearch.toLowerCase().trim();
    return watches.filter(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        w.movement.toLowerCase().includes(q)
    );
  }, [watches, productSearch]);

  // Order Handlers
  const handleStatusChange = async (orderId: string, newStatus: Order['status']) => {
    try {
      await AuraSupabase.updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
      showToast(`অর্ডার স্ট্যাটাস "${newStatus}" হিসেবে আপডেট হয়েছে।`);
    } catch {
      showToast('স্ট্যাটাস আপডেট করা যায়নি।');
    }
  };

  const handleSaveOrderEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrder || savingOrder) return;
    setSavingOrder(true);
    try {
      const updated = await AuraSupabase.updateOrder(editingOrder.id, {
        customerName: editingOrder.customerName,
        phone: editingOrder.phone,
        address: editingOrder.address,
        courierName: editingOrder.courierName,
        warrantySerial: editingOrder.warrantySerial,
        grandTotal: editingOrder.grandTotal,
        notes: editingOrder.notes,
        status: editingOrder.status,
      });
      setOrders((prev) =>
        prev.map((o) =>
          o.id === updated.id
            ? { ...updated, status: updated.status as Order['status'] }
            : o
        )
      );
      setEditingOrder(null);
      showToast('অর্ডার তথ্য সফলভাবে আপডেট হয়েছে।');
    } catch {
      showToast('অর্ডার আপডেট করতে সমস্যা হয়েছে।');
    } finally {
      setSavingOrder(false);
    }
  };

  // Product Handlers
  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || savingProduct) return;
    setSavingProduct(true);
    const id = `ats-watch-${Date.now()}`;
    const highlights = newHighlightsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 3);

    try {
      await AuraSupabase.insertProduct({
        id,
        title: newTitle.trim(),
        category: newCategory === 'all' ? 'automatic' : newCategory,
        price: Math.max(0, Number(newPrice) || 0),
        originalPrice: Math.max(0, Number(newOriginalPrice) || 0),
        image: newImage.trim() || PRESET_WATCH_IMAGES[0].value,
        caseDiameter: newCaseDiameter.trim(),
        strapMaterial: newStrapMaterial.trim(),
        glass: newGlass.trim(),
        movement: newMovement.trim(),
        waterResistance: newWaterResistance.trim(),
        warranty: '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
        stockStatus: newStockStatus,
        stockCount: Math.max(0, Number(newStockCount) || 0),
        rating: 5.0,
        reviewCount: 1,
        highlights,
        description: newDescriptionBn.trim(),
        descriptionBn: newDescriptionBn.trim(),
        featured: true,
      });
      await onRefreshStorefront();
      setIsAddProductOpen(false);
      setNewTitle('');
      showToast('নতুন ঘড়ি স্টোরে যুক্ত করা হয়েছে!');
    } catch {
      showToast('নতুন ঘড়ি যুক্ত করতে সমস্যা হয়েছে।');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleSaveProductEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || savingProduct) return;
    setSavingProduct(true);
    try {
      await AuraSupabase.updateProduct(editingProduct.id, {
        title: editingProduct.title,
        category: editingProduct.category,
        price: editingProduct.price,
        originalPrice: editingProduct.originalPrice || 0,
        stockCount: editingProduct.stockCount,
        stockStatus: editingProduct.stockStatus,
        caseDiameter: editingProduct.caseDiameter,
        strapMaterial: editingProduct.strapMaterial,
        glass: editingProduct.glass,
        movement: editingProduct.movement,
        waterResistance: editingProduct.waterResistance,
        image: editingProduct.image,
        descriptionBn: editingProduct.descriptionBn,
        highlights: editingProduct.highlights,
      });
      await onRefreshStorefront();
      setEditingProduct(null);
      showToast('প্রোডাক্টের তথ্য আপডেট হয়েছে!');
    } catch {
      showToast('প্রোডাক্ট আপডেট করতে সমস্যা হয়েছে।');
    } finally {
      setSavingProduct(false);
    }
  };

  // Review Toggle
  const handleToggleReviewVerified = async (rev: Review) => {
    try {
      await AuraSupabase.updateReview(rev.id, { verified: !rev.verified });
      await onRefreshStorefront();
      showToast(rev.verified ? 'ভেরিফিকেশন সরানো হয়েছে।' : 'রিভিউ ভেরিফাইড করা হয়েছে!');
    } catch {
      showToast('রিভিউ আপডেট করতে সমস্যা হয়েছে।');
    }
  };

  // Delete Execution
  const executeDelete = async () => {
    if (!confirmDelete) return;
    const { type, id } = confirmDelete;
    setConfirmDelete(null);
    try {
      if (type === 'order') {
        await AuraSupabase.deleteOrder(id);
        setOrders((prev) => prev.filter((o) => o.id !== id));
        showToast('অর্ডার মুছে ফেলা হয়েছে।');
      } else if (type === 'product') {
        await AuraSupabase.deleteProduct(id);
        await onRefreshStorefront();
        showToast('প্রোডাক্ট ডিলিট করা হয়েছে।');
      } else if (type === 'review') {
        await AuraSupabase.deleteReview(id);
        await onRefreshStorefront();
        showToast('রিভিউ ডিলিট করা হয়েছে।');
      }
    } catch {
      showToast('ডিলিট করতে সমস্যা হয়েছে।');
    }
  };

  // Save Settings & Theme
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingSettings) return;
    setSavingSettings(true);
    try {
      await AuraSupabase.saveSiteSettings({
        ...settingsForm,
        activeTheme: activeTheme.tag,
      });
      await onRefreshStorefront();
      showToast('স্টোর সেটিংস ও থিম সংরক্ষিত হয়েছে!');
    } catch {
      showToast('সেটিংস সেভ করতে সমস্যা হয়েছে।');
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-text)' }}
    >
      {/* Top Bar */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-xl"
        style={{
          backgroundColor: 'var(--theme-header-bg)',
          borderColor: 'var(--theme-border)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToStore}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text)',
              }}
            >
              <ArrowLeft className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent)' }} />
              <span>স্টোরে ফিরুন</span>
            </button>

            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5" style={{ color: 'var(--theme-accent)' }} />
              <span className="text-sm sm:text-base font-extrabold uppercase font-['Outfit',sans-serif]">
                AURA <span style={{ color: 'var(--theme-accent)' }}>ADMIN</span> PORTAL
              </span>
            </div>
          </div>

          {session && (
            <div className="flex items-center gap-3">
              <span
                className="hidden sm:inline text-xs font-mono"
                style={{ color: 'var(--theme-text-muted)' }}
              >
                {session.user.email}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-400 text-xs font-bold"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>লগআউট</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {checkingAuth ? (
          <div className="py-24 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin" style={{ color: 'var(--theme-accent)' }} />
            <span className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
              সেশন যাচাই হচ্ছে...
            </span>
          </div>
        ) : !session ? (
          /* Supabase Email/Password Login Gate */
          <div className="max-w-md mx-auto py-12">
            <div
              className="aura-card rounded-3xl p-8 space-y-6"
              style={{ borderColor: 'var(--theme-accent-35)' }}
            >
              <div className="text-center space-y-2">
                <div
                  className="w-14 h-14 rounded-2xl border flex items-center justify-center mx-auto"
                  style={{
                    backgroundColor: 'var(--theme-accent-10)',
                    borderColor: 'var(--theme-accent-35)',
                    color: 'var(--theme-accent)',
                  }}
                >
                  <Lock className="w-7 h-7" />
                </div>
                <h1 className="text-xl font-extrabold font-['Outfit',sans-serif]">
                  অ্যাডমিন লগইন (Supabase Auth)
                </h1>
                <p className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                  অর্ডার ম্যানেজমেন্ট, প্রোডাক্ট CRUD, রিভিউ মডারেশন ও থিম পরিবর্তনের জন্য অ্যাডমিন অ্যাকাউন্ট দিয়ে সাইন ইন করুন।
                </p>
              </div>

              {authError && (
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold uppercase tracking-wider block mb-1.5">
                    অ্যাডমিন ইমেইল (Admin Email)
                  </label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="admin@auratimepiece.com"
                    className="w-full px-4 py-3 rounded-xl border focus:outline-none text-sm"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text)',
                    }}
                  />
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider block mb-1.5">
                    পাসওয়ার্ড (Password)
                  </label>
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl border focus:outline-none text-sm"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text)',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="aura-btn-primary w-full py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {authLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>যাচাই হচ্ছে...</span>
                    </>
                  ) : (
                    <span>অ্যাডমিন প্যানেলে প্রবেশ করুন</span>
                  )}
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Authenticated Admin Dashboard */
          <div className="space-y-8">
            {/* Top Analytics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
              {[
                { label: 'মোট অর্ডার', value: stats.totalOrders, icon: Truck },
                { label: 'পেন্ডিং অর্ডার', value: stats.pendingCount, icon: Clock },
                { label: 'ডেলিভার্ড', value: stats.deliveredCount, icon: CheckCircle2 },
                { label: 'মোট বিক্রি (BDT)', value: formatBDT(stats.totalRevenue), icon: DollarSign },
                { label: 'মোট প্রোডাক্ট', value: stats.totalProducts, icon: Package },
                { label: 'মোট রিভিউ', value: stats.totalReviews, icon: Star },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="aura-card p-4 rounded-2xl">
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className="text-[11px] font-semibold"
                        style={{ color: 'var(--theme-text-muted)' }}
                      >
                        {card.label}
                      </span>
                      <Icon className="w-4 h-4" style={{ color: 'var(--theme-accent)' }} />
                    </div>
                    <div className="text-lg font-extrabold tabular-nums">{card.value}</div>
                  </div>
                );
              })}
            </div>

            {/* Navigation Tabs */}
            <div
              className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl border"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-border)',
              }}
            >
              {[
                { id: 'orders', label: `অর্ডার ও ডেলিভারি (${orders.length})`, icon: Truck },
                { id: 'products', label: `প্রোডাক্ট ম্যানেজার (${watches.length})`, icon: Package },
                { id: 'reviews', label: `রিভিউ মডারেশন (${reviews.length})`, icon: Star },
                { id: 'theme', label: 'থিম ও স্টোর সেটিংস (১০ প্রিসেট)', icon: Palette },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all"
                    style={{
                      backgroundColor: active ? 'var(--theme-accent)' : 'transparent',
                      color: active ? 'var(--theme-btn-text)' : 'var(--theme-text-muted)',
                    }}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: ORDERS & DELIVERY MANAGER */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <input
                      type="text"
                      placeholder="অর্ডার কোড, নাম, ফোন বা সিরিয়াল দিয়ে খুঁজুন..."
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--theme-surface)',
                        borderColor: 'var(--theme-border)',
                        color: 'var(--theme-text)',
                      }}
                    />
                    <Search
                      className="w-4 h-4 absolute left-3 top-3"
                      style={{ color: 'var(--theme-text-muted)' }}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-2.5 rounded-xl border text-xs font-bold focus:outline-none"
                      style={{
                        backgroundColor: 'var(--theme-surface)',
                        borderColor: 'var(--theme-border)',
                        color: 'var(--theme-text)',
                      }}
                    >
                      <option value="all">সব স্ট্যাটাস</option>
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => void loadOrders()}
                      className="px-3.5 py-2.5 rounded-xl border text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--theme-surface)',
                        borderColor: 'var(--theme-border)',
                        color: 'var(--theme-accent)',
                      }}
                    >
                      রিফ্রেশ
                    </button>
                  </div>
                </div>

                {ordersLoading ? (
                  <div className="aura-card p-10 text-center rounded-2xl">
                    <Loader2
                      className="w-6 h-6 animate-spin mx-auto"
                      style={{ color: 'var(--theme-accent)' }}
                    />
                  </div>
                ) : (
                  <div className="aura-card rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr
                            className="border-b uppercase tracking-wider text-[10px]"
                            style={{
                              backgroundColor: 'var(--theme-surface-elevated)',
                              borderColor: 'var(--theme-border)',
                              color: 'var(--theme-text-muted)',
                            }}
                          >
                            <th className="p-3.5">অর্ডার ও সিরিয়াল</th>
                            <th className="p-3.5">গ্রাহকের তথ্য</th>
                            <th className="p-3.5">ঘড়ি ও কুরিয়ার</th>
                            <th className="p-3.5">মোট (COD)</th>
                            <th className="p-3.5">স্ট্যাটাস</th>
                            <th className="p-3.5 text-right">অ্যাকশন</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y" style={{ borderColor: 'var(--theme-border)' }}>
                          {filteredOrders.map((ord) => {
                            const waPhone = ord.phone.replace(/\D/g, '').replace(/^01/, '8801');
                            return (
                              <tr key={ord.id}>
                                <td className="p-3.5 align-top">
                                  <div className="font-mono font-extrabold text-sm">
                                    {ord.orderNumber}
                                  </div>
                                  <div
                                    className="font-mono text-[10px] mt-0.5"
                                    style={{ color: 'var(--theme-accent)' }}
                                  >
                                    {ord.warrantySerial}
                                  </div>
                                  <div
                                    className="text-[10px] mt-0.5"
                                    style={{ color: 'var(--theme-text-muted)' }}
                                  >
                                    {ord.orderDate}
                                  </div>
                                </td>

                                <td className="p-3.5 align-top max-w-xs">
                                  <div className="font-bold">{ord.customerName}</div>
                                  <div className="flex items-center gap-1.5 mt-1 font-mono text-[11px]">
                                    <span style={{ color: 'var(--theme-accent)' }}>{ord.phone}</span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        navigator.clipboard?.writeText(ord.phone);
                                        showToast('ফোন নম্বর কপি হয়েছে।');
                                      }}
                                      title="Copy phone"
                                      className="p-1 rounded border"
                                      style={{ borderColor: 'var(--theme-border)' }}
                                    >
                                      <Copy className="w-3 h-3" />
                                    </button>
                                    <a
                                      href={`tel:${ord.phone}`}
                                      className="p-1 rounded border"
                                      style={{ borderColor: 'var(--theme-border)' }}
                                      title="Call customer"
                                    >
                                      <Phone className="w-3 h-3" />
                                    </a>
                                    <a
                                      href={`https://wa.me/${waPhone}`}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="p-1 rounded border text-[#10B981]"
                                      style={{ borderColor: 'var(--theme-border)' }}
                                      title="WhatsApp customer"
                                    >
                                      <MessageCircle className="w-3 h-3" />
                                    </a>
                                  </div>
                                  <div
                                    className="text-[11px] mt-1 line-clamp-2"
                                    style={{ color: 'var(--theme-text-muted)' }}
                                  >
                                    {ord.address}
                                  </div>
                                </td>

                                <td className="p-3.5 align-top">
                                  <div className="font-bold">{ord.watchTitle}</div>
                                  <div
                                    className="text-[11px] mt-0.5"
                                    style={{ color: 'var(--theme-text-muted)' }}
                                  >
                                    পরিমাণ: {ord.quantity} ·{' '}
                                    {ord.location === 'inside' ? 'ঢাকা সিটি' : 'ঢাকার বাইরে'}
                                  </div>
                                  <div
                                    className="text-[10px] mt-0.5"
                                    style={{ color: 'var(--theme-accent)' }}
                                  >
                                    {ord.courierName || 'কুরিয়ার নির্ধারিত'}
                                  </div>
                                </td>

                                <td className="p-3.5 align-top font-extrabold tabular-nums">
                                  <span style={{ color: 'var(--theme-accent)' }}>
                                    {formatBDT(ord.grandTotal)}
                                  </span>
                                </td>

                                <td className="p-3.5 align-top">
                                  <select
                                    value={ord.status}
                                    onChange={(e) =>
                                      void handleStatusChange(
                                        ord.id,
                                        e.target.value as Order['status']
                                      )
                                    }
                                    className="px-2.5 py-1.5 rounded-lg border text-xs font-bold cursor-pointer focus:outline-none"
                                    style={{
                                      backgroundColor: 'var(--theme-bg)',
                                      borderColor: 'var(--theme-accent-35)',
                                      color: 'var(--theme-accent)',
                                    }}
                                  >
                                    {ORDER_STATUSES.map((st) => (
                                      <option key={st} value={st}>
                                        {st}
                                      </option>
                                    ))}
                                  </select>
                                </td>

                                <td className="p-3.5 align-top text-right">
                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => onViewMemo(ord)}
                                      className="p-1.5 rounded-lg border"
                                      style={{
                                        borderColor: 'var(--theme-border)',
                                        color: 'var(--theme-text)',
                                      }}
                                      title="ক্যাশ মেমো দেখুন"
                                    >
                                      <FileText className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setEditingOrder(ord)}
                                      className="p-1.5 rounded-lg border"
                                      style={{
                                        borderColor: 'var(--theme-accent-35)',
                                        color: 'var(--theme-accent)',
                                      }}
                                      title="অর্ডার ও ওয়ারেন্টি সিরিয়াল এডিট করুন"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setConfirmDelete({
                                          type: 'order',
                                          id: ord.id,
                                          label: `অর্ডার #${ord.orderNumber}`,
                                        })
                                      }
                                      className="p-1.5 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400"
                                      title="অর্ডার ডিলিট করুন"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                          {filteredOrders.length === 0 && (
                            <tr>
                              <td
                                colSpan={6}
                                className="p-8 text-center text-xs"
                                style={{ color: 'var(--theme-text-muted)' }}
                              >
                                কোনো অর্ডার পাওয়া যায়নি।
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: PRODUCTS MANAGER */}
            {activeTab === 'products' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <input
                      type="text"
                      placeholder="মডেলের নাম বা ক্যাটাগরি দিয়ে খুঁজুন..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--theme-surface)',
                        borderColor: 'var(--theme-border)',
                        color: 'var(--theme-text)',
                      }}
                    />
                    <Search
                      className="w-4 h-4 absolute left-3 top-3"
                      style={{ color: 'var(--theme-text-muted)' }}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsAddProductOpen((prev) => !prev)}
                    className="aura-btn-primary px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>নতুন ঘড়ি যোগ করুন</span>
                  </button>
                </div>

                {isAddProductOpen && (
                  <form
                    onSubmit={handleCreateProduct}
                    className="aura-card p-6 rounded-2xl space-y-4 text-xs animate-fade-in"
                    style={{ borderColor: 'var(--theme-accent-35)' }}
                  >
                    <div className="flex items-center justify-between pb-2 border-b">
                      <h3 className="text-sm font-bold">নতুন ঘড়ি স্টোরে যুক্ত করুন</h3>
                      <button
                        type="button"
                        onClick={() => setIsAddProductOpen(false)}
                        style={{ color: 'var(--theme-text-muted)' }}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="font-bold block mb-1">ঘড়ির নাম (Title)</label>
                        <input
                          type="text"
                          required
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="Aura Royal Chronograph"
                          className="w-full px-3 py-2 rounded-xl border"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text)',
                          }}
                        />
                      </div>
                      <div>
                        <label className="font-bold block mb-1">ক্যাটাগরি</label>
                        <select
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value as WatchCategory)}
                          className="w-full px-3 py-2 rounded-xl border"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text)',
                          }}
                        >
                          <option value="automatic">Automatic</option>
                          <option value="chronograph">Chronograph</option>
                          <option value="minimalist">Minimalist</option>
                          <option value="luxury-leather">Luxury Leather</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-bold block mb-1">বিক্রয় মূল্য (BDT)</label>
                        <input
                          type="number"
                          required
                          value={newPrice}
                          onChange={(e) => setNewPrice(Number(e.target.value))}
                          className="w-full px-3 py-2 rounded-xl border"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text)',
                          }}
                        />
                      </div>
                      <div>
                        <label className="font-bold block mb-1">পূর্বমূল্য / ডিসকাউন্ট বেজ (BDT)</label>
                        <input
                          type="number"
                          value={newOriginalPrice}
                          onChange={(e) => setNewOriginalPrice(Number(e.target.value))}
                          className="w-full px-3 py-2 rounded-xl border"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text)',
                          }}
                        />
                      </div>
                      <div>
                        <label className="font-bold block mb-1">স্টক সংখ্যা</label>
                        <input
                          type="number"
                          value={newStockCount}
                          onChange={(e) => setNewStockCount(Number(e.target.value))}
                          className="w-full px-3 py-2 rounded-xl border"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text)',
                          }}
                        />
                      </div>
                      <div>
                        <label className="font-bold block mb-1">স্টক স্ট্যাটাস</label>
                        <select
                          value={newStockStatus}
                          onChange={(e) =>
                            setNewStockStatus(e.target.value as Watch['stockStatus'])
                          }
                          className="w-full px-3 py-2 rounded-xl border"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text)',
                          }}
                        >
                          <option value="In Stock">In Stock</option>
                          <option value="Limited Edition">Limited Edition</option>
                          <option value="Few Left">Few Left</option>
                          <option value="Out of Stock">Out of Stock</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-bold block mb-1">কেস সাইজ</label>
                        <input
                          type="text"
                          value={newCaseDiameter}
                          onChange={(e) => setNewCaseDiameter(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text)',
                          }}
                        />
                      </div>
                      <div>
                        <label className="font-bold block mb-1">স্ট্র্যাপ ম্যাটেরিয়াল</label>
                        <input
                          type="text"
                          value={newStrapMaterial}
                          onChange={(e) => setNewStrapMaterial(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text)',
                          }}
                        />
                      </div>
                      <div>
                        <label className="font-bold block mb-1">গ্লাস ও মুভমেন্ট</label>
                        <input
                          type="text"
                          value={newMovement}
                          onChange={(e) => setNewMovement(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text)',
                          }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-bold block mb-1">ছবির URL বা প্রিসেট</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={newImage}
                            onChange={(e) => setNewImage(e.target.value)}
                            className="flex-1 px-3 py-2 rounded-xl border"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-border)',
                              color: 'var(--theme-text)',
                            }}
                          />
                          <select
                            value={newImage}
                            onChange={(e) => setNewImage(e.target.value)}
                            className="px-2 py-2 rounded-xl border"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-border)',
                              color: 'var(--theme-text)',
                            }}
                          >
                            {PRESET_WATCH_IMAGES.map((img) => (
                              <option key={img.value} value={img.value}>
                                {img.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="font-bold block mb-1">ওয়াটার রেজিস্ট্যান্স ও গ্লাস</label>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={newWaterResistance}
                            onChange={(e) => setNewWaterResistance(e.target.value)}
                            className="px-3 py-2 rounded-xl border"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-border)',
                              color: 'var(--theme-text)',
                            }}
                          />
                          <input
                            type="text"
                            value={newGlass}
                            onChange={(e) => setNewGlass(e.target.value)}
                            className="px-3 py-2 rounded-xl border"
                            style={{
                              backgroundColor: 'var(--theme-bg)',
                              borderColor: 'var(--theme-border)',
                              color: 'var(--theme-text)',
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-bold block mb-1">বাংলা বিবরণ</label>
                        <textarea
                          rows={3}
                          value={newDescriptionBn}
                          onChange={(e) => setNewDescriptionBn(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border resize-none"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text)',
                          }}
                        />
                      </div>
                      <div>
                        <label className="font-bold block mb-1">৩টি বিশেষ বৈশিষ্ট্য (প্রতি লাইনে ১টি)</label>
                        <textarea
                          rows={3}
                          value={newHighlightsText}
                          onChange={(e) => setNewHighlightsText(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border resize-none"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text)',
                          }}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={savingProduct}
                      className="aura-btn-primary px-6 py-2.5 rounded-xl font-bold flex items-center gap-2"
                    >
                      {savingProduct && <Loader2 className="w-4 h-4 animate-spin" />}
                      <span>স্টোরে যুক্ত করুন</span>
                    </button>
                  </form>
                )}

                <div className="aura-card rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr
                          className="border-b uppercase tracking-wider text-[10px]"
                          style={{
                            backgroundColor: 'var(--theme-surface-elevated)',
                            borderColor: 'var(--theme-border)',
                            color: 'var(--theme-text-muted)',
                          }}
                        >
                          <th className="p-3.5">মডেল</th>
                          <th className="p-3.5">ক্যাটাগরি</th>
                          <th className="p-3.5">দাম / পূর্বমূল্য</th>
                          <th className="p-3.5">স্টক</th>
                          <th className="p-3.5 text-right">অ্যাকশন</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y" style={{ borderColor: 'var(--theme-border)' }}>
                        {filteredProducts.map((watch) => (
                          <tr key={watch.id}>
                            <td className="p-3.5 flex items-center gap-3">
                              <img
                                src={resolveWatchImage(watch.image)}
                                alt={watch.title}
                                className="w-11 h-11 rounded-lg object-cover border shrink-0"
                                style={{ borderColor: 'var(--theme-border)' }}
                              />
                              <div>
                                <div className="font-bold">{watch.title}</div>
                                <div
                                  className="text-[10px]"
                                  style={{ color: 'var(--theme-text-muted)' }}
                                >
                                  {watch.caseDiameter} · {watch.movement}
                                </div>
                              </div>
                            </td>
                            <td className="p-3.5 capitalize">{watch.category}</td>
                            <td className="p-3.5 tabular-nums">
                              <div className="font-extrabold" style={{ color: 'var(--theme-accent)' }}>
                                {formatBDT(watch.price)}
                              </div>
                              {watch.originalPrice ? (
                                <div
                                  className="text-[10px] line-through"
                                  style={{ color: 'var(--theme-text-muted)' }}
                                >
                                  {formatBDT(watch.originalPrice)}
                                </div>
                              ) : null}
                            </td>
                            <td className="p-3.5">
                              <div className="font-bold tabular-nums">{watch.stockCount} টি</div>
                              <div
                                className="text-[10px]"
                                style={{ color: 'var(--theme-text-muted)' }}
                              >
                                {watch.stockStatus}
                              </div>
                            </td>
                            <td className="p-3.5 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setEditingProduct(watch)}
                                  className="p-1.5 rounded-lg border"
                                  style={{
                                    borderColor: 'var(--theme-accent-35)',
                                    color: 'var(--theme-accent)',
                                  }}
                                  title="এডিট করুন"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmDelete({
                                      type: 'product',
                                      id: watch.id,
                                      label: watch.title,
                                    })
                                  }
                                  className="p-1.5 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400"
                                  title="ডিলিট করুন"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: REVIEWS MODERATION */}
            {activeTab === 'reviews' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="aura-card p-5 rounded-2xl flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-bold text-sm">{rev.name}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            rev.verified ? 'aura-status-verified' : 'border'
                          }`}
                          style={
                            !rev.verified
                              ? {
                                  borderColor: 'var(--theme-border)',
                                  color: 'var(--theme-text-muted)',
                                }
                              : undefined
                          }
                        >
                          {rev.verified ? 'Verified' : 'Unverified'}
                        </span>
                      </div>
                      <div
                        className="text-[11px] font-bold mb-2"
                        style={{ color: 'var(--theme-accent)' }}
                      >
                        {rev.watchModel} · {rev.rating}★
                      </div>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: 'var(--theme-text-muted)' }}
                      >
                        "{rev.comment}"
                      </p>
                    </div>

                    <div
                      className="pt-3 border-t flex items-center justify-between gap-2"
                      style={{ borderColor: 'var(--theme-border)' }}
                    >
                      <button
                        type="button"
                        onClick={() => void handleToggleReviewVerified(rev)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg border text-[11px] font-bold"
                        style={{
                          borderColor: 'var(--theme-accent-35)',
                          color: 'var(--theme-accent)',
                        }}
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>{rev.verified ? 'Unverify' : 'Verify Buyer'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDelete({
                            type: 'review',
                            id: rev.id,
                            label: `${rev.name}-এর রিভিউ`,
                          })
                        }
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400 text-[11px] font-bold"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>ডিলিট</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 4: THEME SWITCHER & STORE SETTINGS */}
            {activeTab === 'theme' && (
              <div className="space-y-8">
                {/* 10 Luxury Theme Presets */}
                <div className="aura-card p-6 rounded-3xl space-y-5">
                  <div>
                    <h3 className="text-base font-extrabold flex items-center gap-2">
                      <Palette className="w-5 h-5" style={{ color: 'var(--theme-accent)' }} />
                      <span>১০টি লাক্সারি কালার থিম প্রিসেট (Full-Website Theme Engine)</span>
                    </h3>
                    <p
                      className="text-xs mt-1"
                      style={{ color: 'var(--theme-text-muted)' }}
                    >
                      যেকোনো থিম সিলেক্ট করলে পুরো ওয়েবসাইটের ব্যাকগ্রাউন্ড, কার্ড, বাটন ও টেক্সট সাথে সাথে পরিবর্তন হবে এবং Supabase-এ সংরক্ষিত থাকবে।
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                    {LUXURY_THEMES.map((theme) => {
                      const selected = theme.tag === activeTheme.tag;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => void onSelectTheme(theme.tag, true)}
                          className="p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-3"
                          style={{
                            backgroundColor: theme.surface,
                            borderColor: selected ? theme.accent : theme.border,
                            color: theme.text,
                            boxShadow: selected ? `0 0 0 2px ${theme.accent}` : undefined,
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className="text-[11px] font-mono font-bold px-2 py-0.5 rounded"
                              style={{ backgroundColor: theme.bg, color: theme.accent }}
                            >
                              {theme.tag}
                            </span>
                            {selected && (
                              <span
                                className="w-5 h-5 rounded-full flex items-center justify-center"
                                style={{ backgroundColor: theme.accent, color: theme.btnText }}
                              >
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </div>

                          <div>
                            <div className="text-xs font-extrabold leading-snug">{theme.name}</div>
                            <div className="text-[10px] mt-0.5" style={{ color: theme.textMuted }}>
                              {theme.nameBn}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 pt-1">
                            {[theme.bg, theme.surface, theme.accent, theme.secondary, theme.text].map(
                              (hex, idx) => (
                                <span
                                  key={idx}
                                  className="w-4 h-4 rounded-full border"
                                  style={{ backgroundColor: hex, borderColor: theme.border }}
                                />
                              )
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Storefront Settings & Delivery Charges */}
                <form
                  onSubmit={handleSaveSettings}
                  className="aura-card p-6 rounded-3xl space-y-4 text-xs"
                >
                  <h3 className="text-base font-extrabold flex items-center gap-2">
                    <Settings className="w-5 h-5" style={{ color: 'var(--theme-accent)' }} />
                    <span>স্টোর কনফিগারেশন, প্রমো কোড ও ডেলিভারি চার্জ</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="lg:col-span-3">
                      <label className="font-bold block mb-1">অ্যানাউন্সমেন্ট বার টেক্সট</label>
                      <input
                        type="text"
                        value={settingsForm.announcementText}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, announcementText: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border"
                        style={{
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-text)',
                        }}
                      />
                    </div>
                    <div>
                      <label className="font-bold block mb-1">হটলাইন / হোয়াটসঅ্যাপ</label>
                      <input
                        type="text"
                        value={settingsForm.hotlinePhone}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, hotlinePhone: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border"
                        style={{
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-text)',
                        }}
                      />
                    </div>
                    <div>
                      <label className="font-bold block mb-1">ঢাকা সিটি ডেলিভারি (BDT)</label>
                      <input
                        type="number"
                        value={settingsForm.insideCityFee}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            insideCityFee: Number(e.target.value),
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border"
                        style={{
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-text)',
                        }}
                      />
                    </div>
                    <div>
                      <label className="font-bold block mb-1">ঢাকার বাইরে ডেলিভারি (BDT)</label>
                      <input
                        type="number"
                        value={settingsForm.outsideCityFee}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            outsideCityFee: Number(e.target.value),
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border"
                        style={{
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-text)',
                        }}
                      />
                    </div>
                    <div>
                      <label className="font-bold block mb-1">সক্রিয় প্রমো কোড</label>
                      <input
                        type="text"
                        value={settingsForm.activePromoCode}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            activePromoCode: e.target.value.toUpperCase(),
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border uppercase font-mono"
                        style={{
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-text)',
                        }}
                      />
                    </div>
                    <div>
                      <label className="font-bold block mb-1">প্রমো ডিসকাউন্ট (%)</label>
                      <input
                        type="number"
                        min={0}
                        max={90}
                        value={settingsForm.promoDiscountPercent}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            promoDiscountPercent: Number(e.target.value),
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border"
                        style={{
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-text)',
                        }}
                      />
                    </div>
                    <div>
                      <label className="font-bold block mb-1">কন্টাক্ট ইমেইল</label>
                      <input
                        type="email"
                        value={settingsForm.contactEmail}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, contactEmail: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border"
                        style={{
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-text)',
                        }}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="aura-btn-primary px-6 py-3 rounded-xl font-bold flex items-center gap-2"
                  >
                    {savingSettings && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>সেটিংস সংরক্ষণ করুন</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Edit Order Modal */}
      {editingOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setEditingOrder(null)}
        >
          <form
            onSubmit={handleSaveOrderEdit}
            onClick={(e) => e.stopPropagation()}
            className="aura-card w-full max-w-lg rounded-3xl p-6 space-y-4 text-xs"
            style={{ borderColor: 'var(--theme-accent-35)' }}
          >
            <div className="flex items-center justify-between pb-2 border-b">
              <h3 className="text-sm font-extrabold">
                অর্ডার এডিট করুন · #{editingOrder.orderNumber}
              </h3>
              <button type="button" onClick={() => setEditingOrder(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold block mb-1">গ্রাহকের নাম</label>
                <input
                  type="text"
                  required
                  value={editingOrder.customerName}
                  onChange={(e) =>
                    setEditingOrder({ ...editingOrder, customerName: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>
              <div>
                <label className="font-bold block mb-1">মোবাইল নম্বর</label>
                <input
                  type="text"
                  required
                  value={editingOrder.phone}
                  onChange={(e) => setEditingOrder({ ...editingOrder, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border font-mono"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>
              <div>
                <label className="font-bold block mb-1">কুরিয়ার পার্টনার</label>
                <input
                  type="text"
                  value={editingOrder.courierName || ''}
                  onChange={(e) =>
                    setEditingOrder({ ...editingOrder, courierName: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>
              <div>
                <label className="font-bold block mb-1">ওয়ারেন্টি সিরিয়াল</label>
                <input
                  type="text"
                  required
                  value={editingOrder.warrantySerial}
                  onChange={(e) =>
                    setEditingOrder({ ...editingOrder, warrantySerial: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border font-mono"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>
              <div>
                <label className="font-bold block mb-1">সর্বমোট (BDT)</label>
                <input
                  type="number"
                  value={editingOrder.grandTotal}
                  onChange={(e) =>
                    setEditingOrder({ ...editingOrder, grandTotal: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>
              <div>
                <label className="font-bold block mb-1">স্ট্যাটাস</label>
                <select
                  value={editingOrder.status}
                  onChange={(e) =>
                    setEditingOrder({
                      ...editingOrder,
                      status: e.target.value as Order['status'],
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                >
                  {ORDER_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="font-bold block mb-1">ঠিকানা</label>
              <textarea
                rows={2}
                value={editingOrder.address}
                onChange={(e) => setEditingOrder({ ...editingOrder, address: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border resize-none"
                style={{
                  backgroundColor: 'var(--theme-bg)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text)',
                }}
              />
            </div>

            <div>
              <label className="font-bold block mb-1">নোট</label>
              <input
                type="text"
                value={editingOrder.notes || ''}
                onChange={(e) => setEditingOrder({ ...editingOrder, notes: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border"
                style={{
                  backgroundColor: 'var(--theme-bg)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text)',
                }}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingOrder(null)}
                className="px-4 py-2 rounded-xl border font-bold"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                বাতিল
              </button>
              <button
                type="submit"
                disabled={savingOrder}
                className="aura-btn-primary px-5 py-2 rounded-xl font-bold flex items-center gap-1.5"
              >
                {savingOrder && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>সেভ করুন</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
          onClick={() => setEditingProduct(null)}
        >
          <form
            onSubmit={handleSaveProductEdit}
            onClick={(e) => e.stopPropagation()}
            className="aura-card w-full max-w-2xl rounded-3xl p-6 space-y-4 text-xs my-8"
            style={{ borderColor: 'var(--theme-accent-35)' }}
          >
            <div className="flex items-center justify-between pb-2 border-b">
              <h3 className="text-sm font-extrabold">প্রোডাক্ট এডিট করুন · {editingProduct.title}</h3>
              <button type="button" onClick={() => setEditingProduct(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold block mb-1">ঘড়ির নাম</label>
                <input
                  type="text"
                  required
                  value={editingProduct.title}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, title: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>
              <div>
                <label className="font-bold block mb-1">ক্যাটাগরি</label>
                <select
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: e.target.value as Watch['category'],
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                >
                  <option value="automatic">Automatic</option>
                  <option value="chronograph">Chronograph</option>
                  <option value="minimalist">Minimalist</option>
                  <option value="luxury-leather">Luxury Leather</option>
                </select>
              </div>
              <div>
                <label className="font-bold block mb-1">বিক্রয় মূল্য (BDT)</label>
                <input
                  type="number"
                  required
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, price: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>
              <div>
                <label className="font-bold block mb-1">পূর্বমূল্য (Discount Base)</label>
                <input
                  type="number"
                  value={editingProduct.originalPrice || 0}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      originalPrice: Number(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>
              <div>
                <label className="font-bold block mb-1">স্টক সংখ্যা</label>
                <input
                  type="number"
                  value={editingProduct.stockCount}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, stockCount: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>
              <div>
                <label className="font-bold block mb-1">স্টক স্ট্যাটাস</label>
                <select
                  value={editingProduct.stockStatus}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      stockStatus: e.target.value as Watch['stockStatus'],
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Limited Edition">Limited Edition</option>
                  <option value="Few Left">Few Left</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="font-bold block mb-1">ছবির URL</label>
                <input
                  type="text"
                  value={editingProduct.image}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, image: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="font-bold block mb-1">বাংলা বিবরণ</label>
                <textarea
                  rows={2}
                  value={editingProduct.descriptionBn || ''}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, descriptionBn: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border resize-none"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2 rounded-xl border font-bold"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                বাতিল
              </button>
              <button
                type="submit"
                disabled={savingProduct}
                className="aura-btn-primary px-5 py-2 rounded-xl font-bold flex items-center gap-1.5"
              >
                {savingProduct && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>আপডেট সেভ করুন</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="aura-card w-full max-w-sm rounded-2xl p-6 space-y-4 text-center"
            style={{ borderColor: '#E11D48' }}
          >
            <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
            <h4 className="text-base font-extrabold">নিশ্চিত করুন</h4>
            <p className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
              আপনি কি নিশ্চিতভাবে <strong style={{ color: 'var(--theme-text)' }}>{confirmDelete.label}</strong> ডিলিট করতে চান?
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-xl border text-xs font-bold"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                না, রাখুন
              </button>
              <button
                type="button"
                onClick={() => void executeDelete()}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
              >
                হ্যাঁ, ডিলিট করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
