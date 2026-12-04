import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  Copy,
  Edit3,
  Lock,
  LogOut,
  MessageCircle,
  Package,
  Palette,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type { Session } from '@supabase/supabase-js';
import type {
  CustomerReview,
  OrderRecord,
  OrderStatus,
  SiteSettings,
  WatchCategory,
  WatchProduct,
  WatchStockStatus,
} from '../types/watch.ts';
import {
  deleteOrder,
  deleteProduct,
  deleteReview,
  fetchOrders,
  getCurrentSession,
  signInAdmin,
  signOutAdmin,
  subscribeToStorefrontChanges,
  updateOrder,
  updateReview,
  updateSiteSettings,
  upsertProduct,
} from '../lib/supabase.ts';
import { LUXURY_THEMES } from '../data/themes.ts';
import { BUNDLED_WATCH_IMAGES, resolveProductImage } from '../utils/imageResolver.ts';
import {
  ORDER_STATUS_STEPS,
  formatBDT,
  getOrderStatusLabelBn,
} from '../utils/shopCalculations.ts';

interface AdminPageProps {
  products: WatchProduct[];
  reviews: CustomerReview[];
  settings: SiteSettings;
  activeThemeId: string;
  onRefreshStorefront: () => Promise<void>;
  onSelectTheme: (themeId: string, persistToDb?: boolean) => Promise<void>;
  onNavigateHome: () => void;
}

type AdminTab = 'orders' | 'products' | 'reviews' | 'settings';

const IMAGE_PRESET_OPTIONS = [
  { label: 'Sapphire Chronograph', value: BUNDLED_WATCH_IMAGES.sapphireChrono },
  { label: 'Apex Skeleton Automatic', value: BUNDLED_WATCH_IMAGES.apexAutomatic },
  { label: 'Minimalist Silver Royale', value: BUNDLED_WATCH_IMAGES.minimalistSilver },
  { label: 'Heritage Vintage Leather', value: BUNDLED_WATCH_IMAGES.vintageLeather },
  { label: 'Executive Cyan Submariner', value: BUNDLED_WATCH_IMAGES.executiveCyan },
  { label: 'Obsidian Matte Stealth', value: BUNDLED_WATCH_IMAGES.hero },
];

export const AdminPage: React.FC<AdminPageProps> = ({
  products,
  reviews,
  settings,
  activeThemeId,
  onRefreshStorefront,
  onSelectTheme,
  onNavigateHome,
}) => {
  const [session, setSession] = useState<Session | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('orders');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Edit Order Modal state
  const [editingOrder, setEditingOrder] = useState<OrderRecord | null>(null);
  const [savingOrder, setSavingOrder] = useState(false);

  // Edit/Add Product Modal state
  const [editingProduct, setEditingProduct] = useState<WatchProduct | null>(null);
  const [highlightsInput, setHighlightsInput] = useState('');
  const [savingProduct, setSavingProduct] = useState(false);

  // Site Settings local form
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(settings);
  const [savingSettings, setSavingSettings] = useState(false);

  // Custom Delete Confirmation Modal
  const [confirmDelete, setConfirmDelete] = useState<{
    type: 'order' | 'product' | 'review';
    id: string;
    label: string;
  } | null>(null);

  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);

  const showNotice = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  }, []);

  const loadOrders = useCallback(async () => {
    setLoadingOrders(true);
    const { data, error } = await fetchOrders();
    setLoadingOrders(false);
    if (error) {
      showNotice(`অর্ডার লোড ত্রুটি: ${error}`);
      return;
    }
    setOrders(data);
  }, [showNotice]);

  useEffect(() => {
    let mounted = true;
    getCurrentSession().then((sess) => {
      if (!mounted) return;
      setSession(sess);
      setCheckingAuth(false);
      if (sess) {
        loadOrders();
      }
    });
    return () => {
      mounted = false;
    };
  }, [loadOrders]);

  useEffect(() => {
    if (!session) return;
    return subscribeToStorefrontChanges({
      includeOrders: true,
      onOrdersChange: () => {
        loadOrders();
      },
      onProductsChange: () => {
        onRefreshStorefront();
      },
      onReviewsChange: () => {
        onRefreshStorefront();
      },
      onSettingsChange: () => {
        onRefreshStorefront();
      },
    });
  }, [session, loadOrders, onRefreshStorefront]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSigningIn(true);
    const { session: newSess, error } = await signInAdmin(email, password);
    setSigningIn(false);
    if (error || !newSess) {
      setAuthError(error || 'ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।');
      return;
    }
    setSession(newSess);
    setPassword('');
    loadOrders();
  };

  const handleSignOut = async () => {
    await signOutAdmin();
    setSession(null);
    setOrders([]);
  };

  const stats = useMemo(() => {
    const pendingCount = orders.filter((o) => o.status === 'Order Placed').length;
    const deliveredCount = orders.filter((o) => o.status === 'Delivered').length;
    const totalRevenue = orders.reduce((sum, o) => sum + Number(o.grandTotal || 0), 0);
    return {
      totalOrders: orders.length,
      pendingCount,
      deliveredCount,
      totalRevenue,
      totalProducts: products.length,
      totalReviews: reviews.length,
    };
  }, [orders, products, reviews]);

  const filteredOrders = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return orders.filter((o) => {
      const matchesStatus = statusFilter === 'ALL' || o.status === statusFilter;
      const matchesQuery =
        !q ||
        o.orderCode.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.phone.toLowerCase().includes(q) ||
        o.watchModel.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [orders, searchTerm, statusFilter]);

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.movement.toLowerCase().includes(q)
    );
  }, [products, searchTerm]);

  const handleCopyPhone = async (id: string, phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      showNotice(`নম্বর: ${phone}`);
    }
  };

  const handleInstantOrderStatus = async (orderId: string, nextStatus: OrderStatus) => {
    const { data, error } = await updateOrder(orderId, { status: nextStatus });
    if (error || !data) {
      showNotice(`স্ট্যাটাস আপডেট ব্যর্থ: ${error || 'Error'}`);
      return;
    }
    setOrders((prev) => prev.map((o) => (o.id === orderId ? data : o)));
    showNotice(`অর্ডার ${data.orderCode} -> ${getOrderStatusLabelBn(nextStatus)}`);
  };

  const handleSaveEditedOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrder) return;
    setSavingOrder(true);
    const { data, error } = await updateOrder(editingOrder.id, {
      customerName: editingOrder.customerName,
      phone: editingOrder.phone,
      address: editingOrder.address,
      courierName: editingOrder.courierName,
      grandTotal: editingOrder.grandTotal,
      warrantySerial: editingOrder.warrantySerial,
      notes: editingOrder.notes,
      status: editingOrder.status,
    });
    setSavingOrder(false);
    if (error || !data) {
      showNotice(`অর্ডার আপডেট ত্রুটি: ${error || 'Error'}`);
      return;
    }
    setOrders((prev) => prev.map((o) => (o.id === data.id ? data : o)));
    setEditingOrder(null);
    showNotice('অর্ডার তথ্য সফলভাবে আপডেট হয়েছে।');
  };

  const openNewProductModal = () => {
    const fresh: WatchProduct = {
      id: `ats-watch-${Date.now().toString().slice(-4)}`,
      title: '',
      category: 'chronograph',
      price: 18500,
      originalPrice: 22000,
      image: BUNDLED_WATCH_IMAGES.sapphireChrono,
      caseDiameter: '৪২মিমি',
      strapMaterial: '৩১৬L সলিড স্টেইনলেস স্টিল',
      glass: 'স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল',
      movement: 'জাপানিজ অটোমেটিক / মেকা-কোয়ার্টজ',
      waterResistance: '১০ ATM (১০০ মিটার)',
      warranty: '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
      stockStatus: 'In Stock',
      stockCount: 10,
      rating: 5.0,
      reviewCount: 0,
      highlights: [
        'স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল গ্লাস',
        '৩১৬এল সলিড স্টেইনলেস স্টিল বডি',
        '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
      ],
      description: '',
      descriptionBn: '',
      featured: true,
    };
    setHighlightsInput(fresh.highlights.join('\n'));
    setEditingProduct(fresh);
  };

  const openEditProductModal = (prod: WatchProduct) => {
    setHighlightsInput(prod.highlights.join('\n'));
    setEditingProduct({ ...prod });
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    setSavingProduct(true);
    const parsedHighlights = highlightsInput
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const { error } = await upsertProduct({
      ...editingProduct,
      highlights: parsedHighlights.length > 0 ? parsedHighlights : editingProduct.highlights,
    });
    setSavingProduct(false);
    if (error) {
      showNotice(`প্রোডাক্ট সংরক্ষণ ব্যর্থ: ${error}`);
      return;
    }
    setEditingProduct(null);
    await onRefreshStorefront();
    showNotice('ঘড়ির তথ্য সফলভাবে সংরক্ষিত হয়েছে।');
  };

  const handleToggleReviewVerified = async (rev: CustomerReview) => {
    const { error } = await updateReview(rev.id, { verified: !rev.verified });
    if (error) {
      showNotice(`রিভিউ আপডেট ব্যর্থ: ${error}`);
      return;
    }
    await onRefreshStorefront();
    showNotice(rev.verified ? 'ভেরিফায়েড ব্যাজ সরানো হয়েছে।' : 'রিভিউ ভেরিফায়েড করা হয়েছে।');
  };

  const handleConfirmDelete = async () => {
    if (!confirmDelete) return;
    const { type, id } = confirmDelete;
    setConfirmDelete(null);

    if (type === 'order') {
      const { error } = await deleteOrder(id);
      if (error) {
        showNotice(`অর্ডার ডিলিট ত্রুটি: ${error}`);
        return;
      }
      setOrders((prev) => prev.filter((o) => o.id !== id));
      showNotice('অর্ডার ডিলিট করা হয়েছে।');
    } else if (type === 'product') {
      const { error } = await deleteProduct(id);
      if (error) {
        showNotice(`প্রোডাক্ট ডিলিট ত্রুটি: ${error}`);
        return;
      }
      await onRefreshStorefront();
      showNotice('প্রোডাক্ট ডিলিট করা হয়েছে।');
    } else if (type === 'review') {
      const { error } = await deleteReview(id);
      if (error) {
        showNotice(`রিভিউ ডিলিট ত্রুটি: ${error}`);
        return;
      }
      await onRefreshStorefront();
      showNotice('রিভিউ ডিলিট করা হয়েছে।');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    const { error } = await updateSiteSettings({
      ...settingsForm,
      activeTheme: activeThemeId,
    });
    setSavingSettings(false);
    if (error) {
      showNotice(`সেটিংস সেভ ব্যর্থ: ${error}`);
      return;
    }
    await onRefreshStorefront();
    showNotice('সাইট সেটিংস সফলভাবে আপডেট হয়েছে।');
  };

  if (checkingAuth) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-6"
        style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-text)' }}
      >
        <p className="text-sm font-medium">অ্যাডমিন সেশন যাচাই করা হচ্ছে...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center p-4"
        style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-text)' }}
      >
        <div
          className="w-full max-w-md rounded-2xl border p-6 sm:p-8 shadow-2xl"
          style={{
            backgroundColor: 'var(--theme-surface)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className="mb-5 inline-flex items-center gap-1.5 text-xs font-medium hover:underline cursor-pointer"
            style={{ color: 'var(--theme-text-muted)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>স্টোরফ্রন্টে ফিরে যান</span>
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl"
              style={{
                backgroundColor: 'var(--theme-accent)',
                color: 'var(--theme-btn-text)',
              }}
            >
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold">Aura Admin Portal</h1>
              <p className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                Supabase Auth দ্বারা সুরক্ষিত ম্যানেজমেন্ট ড্যাশবোর্ড
              </p>
            </div>
          </div>

          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold mb-1.5">
                অ্যাডমিন ইমেইল
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@auratimepiece.com"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: 'var(--theme-bg)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text)',
                }}
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold mb-1.5">
                পাসওয়ার্ড
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: 'var(--theme-bg)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text)',
                }}
              />
            </div>

            {authError && (
              <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-400">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full rounded-xl py-3 text-sm font-bold cursor-pointer disabled:opacity-50"
              style={{
                backgroundColor: 'var(--theme-accent)',
                color: 'var(--theme-btn-text)',
              }}
            >
              {signingIn ? 'লগইন হচ্ছে...' : 'অ্যাডমিন প্যানেলে প্রবেশ করুন'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen pb-16"
      style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-text)' }}
    >
      {/* Toast Notification */}
      {toastMsg && (
        <div
          className="fixed right-5 top-5 z-50 rounded-xl border px-4 py-3 text-xs font-semibold shadow-2xl"
          style={{
            backgroundColor: 'var(--theme-surface)',
            borderColor: 'var(--theme-accent)',
            color: 'var(--theme-text)',
          }}
        >
          {toastMsg}
        </div>
      )}

      {/* Admin Top Bar */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--theme-surface) 92%, transparent)',
          borderColor: 'var(--theme-border)',
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text)',
              }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>স্টোরফ্রন্ট</span>
            </button>
            <div>
              <h1 className="font-display text-base sm:text-lg font-bold flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" style={{ color: 'var(--theme-accent)' }} />
                <span>অরা অ্যাডমিন ড্যাশবোর্ড</span>
              </h1>
              <p className="text-[11px]" style={{ color: 'var(--theme-text-muted)' }}>
                {session.user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                loadOrders();
                onRefreshStorefront();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>রিফ্রেশ</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium text-rose-400 cursor-pointer"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>লগআউট</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 space-y-8">
        {/* Analytics Summary Cards */}
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'মোট অর্ডার', value: stats.totalOrders },
            { label: 'নতুন অর্ডার', value: stats.pendingCount },
            { label: 'ডেলিভার্ড', value: stats.deliveredCount },
            { label: 'মোট বিক্রি', value: formatBDT(stats.totalRevenue) },
            { label: 'মোট ঘড়ি', value: stats.totalProducts },
            { label: 'গ্রাহক রিভিউ', value: stats.totalReviews },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-xl border p-4"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <p className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                {card.label}
              </p>
              <p
                className="mt-1.5 font-mono-tabular text-xl font-bold"
                style={{ color: 'var(--theme-accent)' }}
              >
                {card.value}
              </p>
            </div>
          ))}
        </section>

        {/* Navigation Tabs + Search */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-1.5 rounded-xl border p-1.5"
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
            }}
          >
            {(
              [
                { id: 'orders', label: 'অর্ডার ম্যানেজমেন্ট', icon: ShoppingBag },
                { id: 'products', label: 'ঘড়ির ইনভেন্টরি', icon: Package },
                { id: 'reviews', label: 'রিভিউ মডারেশন', icon: Star },
                { id: 'settings', label: 'থিম ও সেটিংস', icon: Settings },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--theme-accent)' : 'transparent',
                    color: active ? 'var(--theme-btn-text)' : 'var(--theme-text-muted)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {(activeTab === 'orders' || activeTab === 'products') && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                  style={{ color: 'var(--theme-text-muted)' }}
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="অর্ডার কোড, নাম বা ঘড়ি খুঁজুন..."
                  className="w-full rounded-lg border py-2 pl-9 pr-3 text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--theme-surface)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>

              {activeTab === 'orders' && (
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'ALL' | OrderStatus)}
                  className="rounded-lg border px-3 py-2 text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--theme-surface)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                >
                  <option value="ALL">সব স্ট্যাটাস</option>
                  {ORDER_STATUS_STEPS.map((st) => (
                    <option key={st} value={st}>
                      {getOrderStatusLabelBn(st)} ({st})
                    </option>
                  ))}
                </select>
              )}

              {activeTab === 'products' && (
                <button
                  type="button"
                  onClick={openNewProductModal}
                  className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap cursor-pointer"
                  style={{
                    backgroundColor: 'var(--theme-accent)',
                    color: 'var(--theme-btn-text)',
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>নতুন ঘড়ি যোগ করুন</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* TAB 1: ORDERS */}
        {activeTab === 'orders' && (
          <section className="space-y-4">
            {loadingOrders ? (
              <div
                className="rounded-xl border p-8 text-center text-sm"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                অর্ডার তালিকা লোড হচ্ছে...
              </div>
            ) : filteredOrders.length === 0 ? (
              <div
                className="rounded-xl border p-10 text-center text-sm"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text-muted)',
                }}
              >
                কোনো অর্ডার পাওয়া যায়নি।
              </div>
            ) : (
              <div className="space-y-3">
                {filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-2xl border p-5"
                    style={{
                      backgroundColor: 'var(--theme-surface)',
                      borderColor: 'var(--theme-border)',
                    }}
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5 text-xs">
                          <span
                            className="font-mono-tabular text-sm font-bold"
                            style={{ color: 'var(--theme-accent)' }}
                          >
                            {order.orderCode}
                          </span>
                          <span style={{ color: 'var(--theme-text-muted)' }}>·</span>
                          <span className="font-semibold">{order.customerName}</span>
                          <span style={{ color: 'var(--theme-text-muted)' }}>·</span>
                          <span className="font-mono-tabular">{order.phone}</span>
                          <button
                            type="button"
                            onClick={() => handleCopyPhone(order.id, order.phone)}
                            title="নম্বর কপি করুন"
                            className="inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[11px] cursor-pointer"
                            style={{ borderColor: 'var(--theme-border)' }}
                          >
                            {copiedId === order.id ? (
                              <Check className="h-3 w-3 text-emerald-400" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </button>
                          <a
                            href={`tel:${order.phone}`}
                            title="কল করুন"
                            className="inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[11px]"
                            style={{ borderColor: 'var(--theme-border)' }}
                          >
                            <Phone className="h-3 w-3" />
                          </a>
                          <a
                            href={`https://wa.me/88${order.phone.replace(/\D/g, '').replace(/^88/, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="WhatsApp"
                            className="inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[11px] text-emerald-400"
                            style={{ borderColor: 'var(--theme-border)' }}
                          >
                            <MessageCircle className="h-3 w-3" />
                          </a>
                        </div>

                        <div className="text-sm font-semibold">
                          {order.watchModel} × {order.quantity} —{' '}
                          <span
                            className="font-mono-tabular"
                            style={{ color: 'var(--theme-accent)' }}
                          >
                            {formatBDT(order.grandTotal)}
                          </span>
                        </div>

                        <p className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                          ঠিকানা: {order.address} · কুরিয়ার: {order.courierName} · সিরিয়াল:{' '}
                          <span className="font-mono-tabular">{order.warrantySerial}</span>
                        </p>
                        {order.notes && (
                          <p className="text-xs italic" style={{ color: 'var(--theme-secondary)' }}>
                            নোট: {order.notes}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleInstantOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          aria-label="অর্ডার স্ট্যাটাস পরিবর্তন"
                          className="rounded-lg border px-3 py-2 text-xs font-semibold outline-none"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-accent)',
                            color: 'var(--theme-text)',
                          }}
                        >
                          {ORDER_STATUS_STEPS.map((st) => (
                            <option key={st} value={st}>
                              {getOrderStatusLabelBn(st)} ({st})
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => setEditingOrder({ ...order })}
                          className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer"
                          style={{
                            backgroundColor: 'var(--theme-bg)',
                            borderColor: 'var(--theme-border)',
                          }}
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          <span>এডিট</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDelete({
                              type: 'order',
                              id: order.id,
                              label: `অর্ডার ${order.orderCode}`,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-500/40 px-3 py-2 text-xs font-medium text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>ডিলিট</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: PRODUCTS */}
        {activeTab === 'products' && (
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="flex flex-col overflow-hidden rounded-2xl border"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b" style={{ borderColor: 'var(--theme-border)' }}>
                  <img
                    src={resolveProductImage(prod.image, prod.id)}
                    alt={prod.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4 space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                      <span>{prod.category}</span>
                      <span>স্টক: {prod.stockCount}</span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold">{prod.title}</h3>
                    <p className="font-mono-tabular text-sm font-bold mt-1" style={{ color: 'var(--theme-accent)' }}>
                      {formatBDT(prod.price)}{' '}
                      <span className="text-xs line-through opacity-60 font-normal">
                        {formatBDT(prod.originalPrice)}
                      </span>
                    </p>
                  </div>

                  <div className="mt-auto flex items-center gap-2 pt-2 border-t" style={{ borderColor: 'var(--theme-border)' }}>
                    <button
                      type="button"
                      onClick={() => openEditProductModal(prod)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border py-2 text-xs font-semibold cursor-pointer"
                      style={{
                        backgroundColor: 'var(--theme-bg)',
                        borderColor: 'var(--theme-border)',
                      }}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      এডিট
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({
                          type: 'product',
                          id: prod.id,
                          label: prod.title,
                        })
                      }
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-rose-500/40 px-3 py-2 text-xs font-semibold text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      ডিলিট
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* TAB 3: REVIEWS */}
        {activeTab === 'reviews' && (
          <section className="space-y-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-sm">{rev.name}</span>
                    <span style={{ color: 'var(--theme-text-muted)' }}>· {rev.city}</span>
                    <span style={{ color: 'var(--theme-accent)' }}>· {rev.watchModel}</span>
                    <span className="font-mono-tabular">· {rev.rating}/5 ★</span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
                    {rev.comment}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleReviewVerified(rev)}
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer"
                    style={{
                      backgroundColor: rev.verified ? 'rgba(16, 185, 129, 0.14)' : 'var(--theme-bg)',
                      borderColor: rev.verified ? '#10B981' : 'var(--theme-border)',
                      color: rev.verified ? '#10B981' : 'var(--theme-text-muted)',
                    }}
                  >
                    <BadgeCheck className="h-3.5 w-3.5" />
                    <span>{rev.verified ? 'ভেরিফায়েড' : 'ভেরিফাই করুন'}</span>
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
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-500/40 px-3 py-2 text-xs font-medium text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    ডিলিট
                  </button>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* TAB 4: THEMES & SETTINGS */}
        {activeTab === 'settings' && (
          <section className="space-y-8">
            {/* 10-Theme Full Website Switcher */}
            <div
              className="rounded-2xl border p-6"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Palette className="h-5 w-5" style={{ color: 'var(--theme-accent)' }} />
                <div>
                  <h2 className="font-display text-lg font-bold">
                    সম্পূর্ণ ওয়েবসাইট লাক্সারি থিম প্রিসেট (#১ – #১০)
                  </h2>
                  <p className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                    যেকোনো থিমে ক্লিক করলেই পুরো স্টোরের ব্যাকগ্রাউন্ড, সারফেস, বর্ডার ও অ্যাকসেন্ট কালার Supabase-এ সেভ হয়ে যাবে।
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {LUXURY_THEMES.map((preset) => {
                  const isActive = preset.id === activeThemeId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={async () => {
                        await onSelectTheme(preset.id, true);
                        showNotice(`থিম ${preset.id} (${preset.name}) সক্রিয় ও সেভ হয়েছে!`);
                      }}
                      className="rounded-xl border p-3.5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
                      style={{
                        backgroundColor: preset.surface,
                        borderColor: isActive ? preset.accent : preset.border,
                        color: preset.text,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono-tabular text-xs font-bold" style={{ color: preset.accent }}>
                          {preset.id}
                        </span>
                        {isActive && (
                          <span
                            className="rounded px-1.5 py-0.5 text-[10px] font-bold"
                            style={{ backgroundColor: preset.accent, color: preset.btnText }}
                          >
                            সক্রিয়
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="h-4 w-4 rounded-full border" style={{ backgroundColor: preset.bg, borderColor: preset.border }} />
                        <span className="h-4 w-4 rounded-full border" style={{ backgroundColor: preset.accent, borderColor: preset.border }} />
                        <span className="h-4 w-4 rounded-full border" style={{ backgroundColor: preset.secondary, borderColor: preset.border }} />
                      </div>
                      <p className="text-xs font-bold truncate">{preset.name}</p>
                      <p className="text-[11px] truncate opacity-75">{preset.nameBn}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Storefront Settings Form */}
            <form
              onSubmit={handleSaveSettings}
              className="rounded-2xl border p-6 space-y-4"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <h2 className="font-display text-lg font-bold">স্টোরফ্রন্ট ও ডেলিভারি সেটিংস</h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold mb-1">হটলাইন / হোয়াটসঅ্যাপ</label>
                  <input
                    type="text"
                    value={settingsForm.hotlinePhone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, hotlinePhone: e.target.value })}
                    className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text)',
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">যোগাযোগের ইমেইল</label>
                  <input
                    type="email"
                    value={settingsForm.contactEmail}
                    onChange={(e) => setSettingsForm({ ...settingsForm, contactEmail: e.target.value })}
                    className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text)',
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">টপ অ্যানাউন্সমেন্ট বার টেক্সট</label>
                <input
                  type="text"
                  value={settingsForm.announcementText}
                  onChange={(e) => setSettingsForm({ ...settingsForm, announcementText: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">ঢাকার ভেতরে ফি (৳)</label>
                  <input
                    type="number"
                    value={settingsForm.insideCityFee}
                    onChange={(e) => setSettingsForm({ ...settingsForm, insideCityFee: Number(e.target.value) })}
                    className="w-full rounded-lg border px-3 py-2 text-sm font-mono-tabular outline-none"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text)',
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">ঢাকার বাইরে ফি (৳)</label>
                  <input
                    type="number"
                    value={settingsForm.outsideCityFee}
                    onChange={(e) => setSettingsForm({ ...settingsForm, outsideCityFee: Number(e.target.value) })}
                    className="w-full rounded-lg border px-3 py-2 text-sm font-mono-tabular outline-none"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text)',
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">অ্যাক্টিভ প্রমো কোড</label>
                  <input
                    type="text"
                    value={settingsForm.activePromoCode}
                    onChange={(e) => setSettingsForm({ ...settingsForm, activePromoCode: e.target.value.toUpperCase() })}
                    className="w-full rounded-lg border px-3 py-2 text-sm font-mono-tabular uppercase outline-none"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text)',
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">প্রমো ডিসকাউন্ট (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={90}
                    value={settingsForm.promoDiscountPercent}
                    onChange={(e) => setSettingsForm({ ...settingsForm, promoDiscountPercent: Number(e.target.value) })}
                    className="w-full rounded-lg border px-3 py-2 text-sm font-mono-tabular outline-none"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text)',
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">SEO শিরোনাম (Title)</label>
                <input
                  type="text"
                  value={settingsForm.seoTitle}
                  onChange={(e) => setSettingsForm({ ...settingsForm, seoTitle: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">SEO মেটা বিবরণ</label>
                <textarea
                  rows={2}
                  value={settingsForm.seoDescription}
                  onChange={(e) => setSettingsForm({ ...settingsForm, seoDescription: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={savingSettings}
                className="rounded-xl px-6 py-3 text-sm font-bold cursor-pointer disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--theme-accent)',
                  color: 'var(--theme-btn-text)',
                }}
              >
                {savingSettings ? 'সেভ হচ্ছে...' : 'সেটিংস সংরক্ষণ করুন'}
              </button>
            </form>
          </section>
        )}
      </main>

      {/* EDIT ORDER MODAL */}
      {editingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
          <form
            onSubmit={handleSaveEditedOrder}
            className="w-full max-w-lg rounded-2xl border p-6 space-y-4"
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--theme-border)' }}>
              <h3 className="font-display text-base font-bold">
                অর্ডার এডিট করুন ({editingOrder.orderCode})
              </h3>
              <button type="button" onClick={() => setEditingOrder(null)} className="cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold mb-1">গ্রাহকের নাম</label>
                <input
                  type="text"
                  required
                  value={editingOrder.customerName}
                  onChange={(e) => setEditingOrder({ ...editingOrder, customerName: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">মোবাইল</label>
                <input
                  type="text"
                  required
                  value={editingOrder.phone}
                  onChange={(e) => setEditingOrder({ ...editingOrder, phone: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2 text-xs font-mono-tabular outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">ঠিকানা</label>
              <textarea
                rows={2}
                required
                value={editingOrder.address}
                onChange={(e) => setEditingOrder({ ...editingOrder, address: e.target.value })}
                className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold mb-1">কুরিয়ার সার্ভিস</label>
                <input
                  type="text"
                  value={editingOrder.courierName}
                  onChange={(e) => setEditingOrder({ ...editingOrder, courierName: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">সর্বমোট বিল (৳)</label>
                <input
                  type="number"
                  value={editingOrder.grandTotal}
                  onChange={(e) => setEditingOrder({ ...editingOrder, grandTotal: Number(e.target.value) })}
                  className="w-full rounded-lg border px-3 py-2 text-xs font-mono-tabular outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">নোটস</label>
              <input
                type="text"
                value={editingOrder.notes}
                onChange={(e) => setEditingOrder({ ...editingOrder, notes: e.target.value })}
                className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingOrder(null)}
                className="rounded-lg border px-4 py-2 text-xs font-semibold cursor-pointer"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                বাতিল
              </button>
              <button
                type="submit"
                disabled={savingOrder}
                className="rounded-lg px-4 py-2 text-xs font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-btn-text)' }}
              >
                {savingOrder ? 'সেভ হচ্ছে...' : 'আপডেট সেভ করুন'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD / EDIT PRODUCT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
          <form
            onSubmit={handleSaveProduct}
            className="my-6 w-full max-w-2xl rounded-2xl border p-6 space-y-4"
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--theme-border)' }}>
              <h3 className="font-display text-base font-bold">
                ঘড়ি যোগ / এডিট করুন ({editingProduct.id})
              </h3>
              <button type="button" onClick={() => setEditingProduct(null)} className="cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold mb-1">ঘড়ির নাম *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.title}
                  onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">ক্যাটাগরি</label>
                <select
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: e.target.value as Exclude<WatchCategory, 'all'>,
                    })
                  }
                  className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                >
                  <option value="chronograph">Chronograph</option>
                  <option value="automatic">Automatic</option>
                  <option value="minimalist">Minimalist</option>
                  <option value="luxury-leather">Luxury Leather</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold mb-1">বিক্রয় মূল্য (৳)</label>
                <input
                  type="number"
                  required
                  value={editingProduct.price}
                  onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                  className="w-full rounded-lg border px-3 py-2 text-xs font-mono-tabular outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">পূর্বমূল্য (৳)</label>
                <input
                  type="number"
                  value={editingProduct.originalPrice}
                  onChange={(e) => setEditingProduct({ ...editingProduct, originalPrice: Number(e.target.value) })}
                  className="w-full rounded-lg border px-3 py-2 text-xs font-mono-tabular outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">স্টক সংখ্যা</label>
                <input
                  type="number"
                  value={editingProduct.stockCount}
                  onChange={(e) => setEditingProduct({ ...editingProduct, stockCount: Number(e.target.value) })}
                  className="w-full rounded-lg border px-3 py-2 text-xs font-mono-tabular outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">স্টক স্ট্যাটাস</label>
                <select
                  value={editingProduct.stockStatus}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      stockStatus: e.target.value as WatchStockStatus,
                    })
                  }
                  className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Limited Edition">Limited Edition</option>
                  <option value="Few Left">Few Left</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold mb-1">ছবির URL অথবা প্রিসেট</label>
                <input
                  type="text"
                  value={editingProduct.image}
                  onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">স্টুডিও ছবি বাছুন</label>
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) {
                      setEditingProduct({ ...editingProduct, image: e.target.value });
                    }
                  }}
                  className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                >
                  <option value="">প্রিসেট ছবি নির্বাচন করুন...</option>
                  {IMAGE_PRESET_OPTIONS.map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold mb-1">মুভমেন্ট</label>
                <input
                  type="text"
                  value={editingProduct.movement}
                  onChange={(e) => setEditingProduct({ ...editingProduct, movement: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                  style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">কেস সাইজ ও ওয়াটার রেজিস্ট্যান্স</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={editingProduct.caseDiameter}
                    onChange={(e) => setEditingProduct({ ...editingProduct, caseDiameter: e.target.value })}
                    className="w-full rounded-lg border px-2.5 py-2 text-xs outline-none"
                    style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                  />
                  <input
                    type="text"
                    value={editingProduct.waterResistance}
                    onChange={(e) => setEditingProduct({ ...editingProduct, waterResistance: e.target.value })}
                    className="w-full rounded-lg border px-2.5 py-2 text-xs outline-none"
                    style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">হাইলাইটস (প্রতি লাইনে একটি)</label>
              <textarea
                rows={3}
                value={highlightsInput}
                onChange={(e) => setHighlightsInput(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">সংক্ষিপ্ত বিবরণ (বাংলা)</label>
              <textarea
                rows={2}
                value={editingProduct.description}
                onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="rounded-lg border px-4 py-2 text-xs font-semibold cursor-pointer"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                বাতিল
              </button>
              <button
                type="submit"
                disabled={savingProduct}
                className="rounded-lg px-4 py-2 text-xs font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-btn-text)' }}
              >
                {savingProduct ? 'সেভ হচ্ছে...' : 'প্রোডাক্ট সেভ করুন'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CUSTOM DELETE CONFIRMATION MODAL */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div
            className="w-full max-w-sm rounded-2xl border p-6 space-y-4"
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <h3 className="font-display text-base font-bold">নিশ্চিত করুন</h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
              আপনি কি নিশ্চিতভাবে <strong>{confirmDelete.label}</strong> স্থায়ীভাবে মুছে ফেলতে চান?
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="rounded-lg border px-4 py-2 text-xs font-semibold cursor-pointer"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                না, ফিরে যান
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-500 cursor-pointer"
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
