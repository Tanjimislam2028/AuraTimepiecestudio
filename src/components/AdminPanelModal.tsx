import React, { useState } from 'react';
import {
  Lock,
  Unlock,
  X,
  Package,
  DollarSign,
  ShoppingBag,
  Plus,
  Trash2,
  Edit2,
  Check,
  Truck,
  AlertCircle,
  Eye,
  RefreshCw,
} from 'lucide-react';
import { Watch, Order, WatchCategory } from '../types/watch.ts';
import { formatBDT } from '../utils/shopCalculations.ts';
import { AuraSupabase } from '../lib/supabase.ts';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  watches: Watch[];
  orders: Order[];
  onAddWatch: (newWatch: Watch) => void;
  onUpdateWatch: (updatedWatch: Watch) => void;
  onDeleteWatch: (watchId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  watches,
  orders,
  onAddWatch,
  onUpdateWatch,
  onDeleteWatch,
  onUpdateOrderStatus,
}) => {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Active Tab
  const [activeTab, setActiveTab] = useState<'inventory' | 'add' | 'orders'>('inventory');

  // Editing state for existing watch
  const [editingWatchId, setEditingWatchId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editStock, setEditStock] = useState<number>(0);

  // Add Watch Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<WatchCategory>('automatic');
  const [price, setPrice] = useState<number>(18500);
  const [caseDiameter, setCaseDiameter] = useState('42mm');
  const [strapMaterial, setStrapMaterial] = useState('316L Stainless Steel');
  const [glass, setGlass] = useState('Sapphire Crystal');
  const [movement, setMovement] = useState('Seiko Automatic NH35A');
  const [waterResistance, setWaterResistance] = useState('10 ATM (100m)');
  const [stockStatus, setStockStatus] = useState<Watch['stockStatus']>('In Stock');
  const [stockCount, setStockCount] = useState<number>(10);
  const [imageUrl, setImageUrl] = useState('/src/assets/images/watch_sapphire_chrono_1794224903453.jpg');
  const [description, setDescription] = useState('Exclusive luxury timepiece engineered with surgical-grade materials.');

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !passwordInput || authLoading) {
      setAuthError('Please enter your admin email and password.');
      return;
    }
    setAuthLoading(true);
    setAuthError('');
    try {
      await AuraSupabase.signInAdmin(emailInput.trim(), passwordInput);
      setIsAuthenticated(true);
      setPasswordInput('');
    } catch {
      setAuthError('Invalid admin email or password. Please use your Supabase Admin credentials.');
    } finally {
      setAuthLoading(false);
    }
  };

  const totalStockValue = watches.reduce((acc, w) => acc + w.price * w.stockCount, 0);

  const handleStartEdit = (watch: Watch) => {
    setEditingWatchId(watch.id);
    setEditPrice(watch.price);
    setEditStock(watch.stockCount);
  };

  const handleSaveEdit = (watch: Watch) => {
    onUpdateWatch({
      ...watch,
      price: editPrice,
      stockCount: editStock,
      stockStatus: editStock <= 0 ? 'Few Left' : editStock <= 5 ? 'Few Left' : 'In Stock',
    });
    setEditingWatchId(null);
  };

  const handleCreateWatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newWatch: Watch = {
      id: `ats-watch-${Date.now()}`,
      title: title.trim(),
      category: category === 'all' ? 'automatic' : (category as any),
      price: Number(price),
      originalPrice: Number(price) + 3000,
      image: imageUrl.trim(),
      caseDiameter: caseDiameter.trim(),
      strapMaterial: strapMaterial.trim(),
      glass: glass.trim(),
      movement: movement.trim(),
      waterResistance: waterResistance.trim(),
      warranty: '2-Year International Warranty',
      stockStatus,
      stockCount: Number(stockCount),
      rating: 5.0,
      reviewCount: 1,
      description: description.trim(),
      featured: false,
    };

    onAddWatch(newWatch);
    setActiveTab('inventory');
    setTitle('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div
        className="relative w-full max-w-5xl rounded-3xl bg-[#091124] border border-cyan-500/30 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_50px_-10px_rgba(56,189,248,0.25)] my-auto overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header Bar */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0d1738] via-[#091124] to-[#0d1738] border-b border-cyan-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-400">
              {isAuthenticated ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-['Outfit',sans-serif]">
                  Aura Timepiece Studio · Admin Inventory Control
                </h3>
                {isAuthenticated && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    Authenticated
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400">
                Authorized Personnel Only · Security Level 1
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close admin modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        {!isAuthenticated ? (
          /* Password Authentication Gate */
          <div className="p-8 sm:p-14 text-center max-w-md mx-auto my-auto space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-[#0c1633] border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto shadow-lg">
              <Lock className="w-8 h-8" />
            </div>

            <div>
              <h4 className="text-xl font-bold text-white font-['Outfit',sans-serif]">
                Admin Authentication
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Enter your administrative key to manage live inventory, edit pricing, add new watch models, and process COD orders.
              </p>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-3">
                <input
                  type="email"
                  required
                  placeholder="Admin Email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  autoFocus
                  className="w-full px-4 py-3 bg-[#0c1633] border border-cyan-500/30 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
                <input
                  type="password"
                  required
                  placeholder="Admin Password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0c1633] border border-cyan-500/30 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transition-all disabled:opacity-60"
              >
                {authLoading ? 'Verifying...' : 'Unlock Management Console'}
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard View */
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            
            {/* a) Inventory Statistics / Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#0c1633] border border-cyan-500/20 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
                    Active Catalog Items
                  </span>
                  <span className="text-2xl font-extrabold text-white mt-1 block tabular-nums">
                    {watches.length} Watches
                  </span>
                  <span className="text-[10px] text-cyan-400">Instant DOM Synchronized</span>
                </div>
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-400/20">
                  <ShoppingBag className="w-6 h-6" />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0c1633] border border-cyan-500/20 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
                    Active Customer Orders
                  </span>
                  <span className="text-2xl font-extrabold text-white mt-1 block tabular-nums">
                    {orders.length} Orders
                  </span>
                  <span className="text-[10px] text-emerald-400">Nationwide COD Tracking</span>
                </div>
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-400/20">
                  <Truck className="w-6 h-6" />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0c1633] border border-cyan-500/20 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
                    Total Inventory Value
                  </span>
                  <span className="text-2xl font-extrabold text-cyan-300 mt-1 block tabular-nums font-['Outfit',sans-serif]">
                    {formatBDT(totalStockValue)}
                  </span>
                  <span className="text-[10px] text-slate-400">Atelier Wholesale & Retail</span>
                </div>
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-400/20">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Sub-Navigation Tabs */}
            <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-2 text-xs">
              <button
                onClick={() => setActiveTab('inventory')}
                className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'inventory'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Watch Inventory List ({watches.length})
              </button>

              <button
                onClick={() => setActiveTab('add')}
                className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  activeTab === 'add'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New Watch</span>
              </button>

              <button
                onClick={() => setActiveTab('orders')}
                className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  activeTab === 'orders'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Customer Orders ({orders.length})</span>
              </button>
            </div>

            {/* TAB 1: Product List & Management Table */}
            {activeTab === 'inventory' && (
              <div className="space-y-4">
                <div className="overflow-x-auto rounded-2xl border border-cyan-500/20 bg-[#080e22]">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-cyan-500/20 text-slate-400 uppercase tracking-wider text-[10px] bg-[#0c1532]">
                        <th className="p-3.5">Watch Model</th>
                        <th className="p-3.5">Category</th>
                        <th className="p-3.5">Price (BDT)</th>
                        <th className="p-3.5">Stock</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 text-slate-200">
                      {watches.map((watch) => {
                        const isEditing = editingWatchId === watch.id;

                        return (
                          <tr key={watch.id} className="hover:bg-slate-800/30 transition-colors">
                            {/* Watch title & img */}
                            <td className="p-3.5 flex items-center gap-3">
                              <img
                                src={watch.image}
                                alt={watch.title}
                                className="w-10 h-10 rounded-lg object-cover bg-black shrink-0 border border-cyan-500/20"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <span className="font-bold text-white block">{watch.title}</span>
                                <span className="text-[10px] text-slate-400">
                                  {watch.caseDiameter} · {watch.glass}
                                </span>
                              </div>
                            </td>

                            {/* Category */}
                            <td className="p-3.5 capitalize text-slate-300 font-medium">
                              {watch.category.replace('-', ' ')}
                            </td>

                            {/* Price */}
                            <td className="p-3.5">
                              {isEditing ? (
                                <input
                                  type="number"
                                  value={editPrice}
                                  onChange={(e) => setEditPrice(Number(e.target.value))}
                                  className="w-24 px-2 py-1 bg-[#091124] border border-cyan-400 rounded text-cyan-300 text-xs font-bold"
                                />
                              ) : (
                                <span className="font-bold text-cyan-300 tabular-nums">
                                  {formatBDT(watch.price)}
                                </span>
                              )}
                            </td>

                            {/* Stock Count */}
                            <td className="p-3.5">
                              {isEditing ? (
                                <input
                                  type="number"
                                  value={editStock}
                                  onChange={(e) => setEditStock(Number(e.target.value))}
                                  className="w-16 px-2 py-1 bg-[#091124] border border-cyan-400 rounded text-white text-xs font-bold"
                                />
                              ) : (
                                <span className="tabular-nums font-semibold text-slate-200">
                                  {watch.stockCount} pcs
                                </span>
                              )}
                            </td>

                            {/* Status */}
                            <td className="p-3.5">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                                  watch.stockStatus === 'Limited Edition'
                                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                    : watch.stockStatus === 'Few Left'
                                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                }`}
                              >
                                {watch.stockStatus}
                              </span>
                            </td>

                            {/* Actions: Edit & Delete */}
                            <td className="p-3.5 text-right space-x-2">
                              {isEditing ? (
                                <button
                                  onClick={() => handleSaveEdit(watch)}
                                  className="p-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-colors"
                                  aria-label="Save changes"
                                  title="Save Changes"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleStartEdit(watch)}
                                  className="p-1.5 rounded-lg bg-[#0e1b40] text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-colors border border-cyan-500/30"
                                  aria-label={`Edit ${watch.title}`}
                                  title="Edit Price & Stock"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                              )}

                              <button
                                onClick={() => onDeleteWatch(watch.id)}
                                className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors border border-rose-500/30"
                                aria-label={`Delete ${watch.title}`}
                                title="Delete from Store"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>

                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 2: b) Add New Watch Form */}
            {activeTab === 'add' && (
              <form onSubmit={handleCreateWatch} className="p-6 rounded-2xl bg-[#080e22] border border-cyan-500/20 space-y-4 text-xs">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-cyan-500/15">
                  Register New Watch into Live Inventory
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">Watch Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Royal Tourbillon Chrono"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                    >
                      <option value="automatic">Automatic</option>
                      <option value="chronograph">Chronograph</option>
                      <option value="minimalist">Minimalist</option>
                      <option value="luxury-leather">Luxury Leather</option>
                      <option value="quartz">Quartz</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">Price in BDT (৳)</label>
                    <input
                      type="number"
                      required
                      value={price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      className="w-full px-3.5 py-2 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">Case Diameter</label>
                    <input
                      type="text"
                      value={caseDiameter}
                      onChange={(e) => setCaseDiameter(e.target.value)}
                      placeholder="e.g. 42mm"
                      className="w-full px-3.5 py-2 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">Strap Material</label>
                    <input
                      type="text"
                      value={strapMaterial}
                      onChange={(e) => setStrapMaterial(e.target.value)}
                      placeholder="e.g. 316L Stainless Steel"
                      className="w-full px-3.5 py-2 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">Movement</label>
                    <input
                      type="text"
                      value={movement}
                      onChange={(e) => setMovement(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">Stock Status</label>
                    <select
                      value={stockStatus}
                      onChange={(e) => setStockStatus(e.target.value as any)}
                      className="w-full px-3.5 py-2 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                    >
                      <option value="In Stock">In Stock</option>
                      <option value="Limited Edition">Limited Edition</option>
                      <option value="Few Left">Few Left</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">Stock Quantity</label>
                    <input
                      type="number"
                      value={stockCount}
                      onChange={(e) => setStockCount(Number(e.target.value))}
                      className="w-full px-3.5 py-2 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">Image URL / Preset</label>
                    <input
                      type="text"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-400 text-[11px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">Watch Description</label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-400 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl uppercase tracking-wider shadow-md"
                  >
                    Add Watch to Live Store
                  </button>
                </div>
              </form>
            )}

            {/* TAB 3: d) Order & Sales Overview */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="overflow-x-auto rounded-2xl border border-cyan-500/20 bg-[#080e22]">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-cyan-500/20 text-slate-400 uppercase tracking-wider text-[10px] bg-[#0c1532]">
                        <th className="p-3.5">Order / Serial</th>
                        <th className="p-3.5">Customer & Phone</th>
                        <th className="p-3.5">Watch Item</th>
                        <th className="p-3.5">Grand Total (COD)</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Update Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-200">
                      {orders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-slate-800/30 transition-colors">
                          <td className="p-3.5">
                            <span className="font-bold text-white font-mono block">{ord.orderNumber}</span>
                            <span className="text-[10px] text-cyan-400 font-mono">{ord.warrantySerial}</span>
                          </td>

                          <td className="p-3.5">
                            <span className="font-bold text-white block">{ord.customerName}</span>
                            <span className="text-[11px] text-slate-400 font-mono">{ord.phone}</span>
                            <span className="text-[10px] text-slate-500 block truncate max-w-[180px]">{ord.address}</span>
                          </td>

                          <td className="p-3.5">
                            <span className="text-white font-medium block">{ord.watchTitle}</span>
                            <span className="text-[10px] text-slate-400">Qty: {ord.quantity} · {ord.location === 'inside' ? 'Inside Dhaka' : 'Outside Dhaka'}</span>
                          </td>

                          <td className="p-3.5 font-bold text-cyan-300 tabular-nums">
                            {formatBDT(ord.grandTotal)}
                          </td>

                          <td className="p-3.5">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                              {ord.status}
                            </span>
                          </td>

                          <td className="p-3.5 text-right">
                            <select
                              value={ord.status}
                              onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value as any)}
                              className="px-2 py-1 bg-[#0c1633] border border-cyan-500/30 rounded text-cyan-300 text-xs font-semibold focus:outline-none cursor-pointer"
                            >
                              <option value="Order Placed">Order Placed</option>
                              <option value="Verified">Verified</option>
                              <option value="Packed">Packed</option>
                              <option value="Out for Delivery">Out for Delivery</option>
                              <option value="Delivered">Delivered</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>
        )}

        {/* Modal Footer */}
        <div className="p-4 bg-[#070c1e] border-t border-cyan-500/15 flex items-center justify-between text-xs text-slate-400">
          <span>Aura Timepiece Studio Inventory Operating System v2.6</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold uppercase tracking-wider"
          >
            Exit Panel
          </button>
        </div>

      </div>
    </div>
  );
};
