import React, { useState } from 'react';
import {
  Search,
  Package,
  Clock,
  CheckCircle2,
  Truck,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { Order } from '../types/watch.ts';
import { AuraSupabase } from '../lib/supabase.ts';

interface ParcelTrackerSectionProps {
  onViewMemo: (order: Order) => void;
}

export const ParcelTrackerSection: React.FC<ParcelTrackerSectionProps> = ({
  onViewMemo,
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const runTrackingLookup = async (lookup: string) => {
    const clean = lookup.trim();
    if (!clean) return;
    setIsLoading(true);
    setHasSearched(true);
    setErrorMessage('');

    try {
      const result = await AuraSupabase.trackOrder(clean);
      if (result) {
        setFoundOrder({
          id: `track-${result.orderNumber}`,
          orderNumber: result.orderNumber,
          customerName: '',
          phone: '',
          address: '',
          watchTitle: result.watchTitle,
          watchId: '',
          quantity: 1,
          location: result.location,
          deliveryArea: result.deliveryArea,
          courierName: result.courierName,
          shippingFee: result.location === 'inside' ? 60 : 120,
          subtotal: 0,
          discount: 0,
          grandTotal: 0,
          paymentMethod: 'ক্যাশ অন ডেলিভারি (COD)',
          orderDate: result.orderDate,
          warrantySerial: result.warrantySerial,
          status: (result.status as Order['status']) || 'Order Placed',
          isFullReceipt: false,
        });
      } else {
        setFoundOrder(null);
      }
    } catch (err) {
      console.error('Track order lookup failed:', err);
      setFoundOrder(null);
      setErrorMessage('সার্ভারের সাথে সংযোগে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    void runTrackingLookup(searchInput);
  };

  const steps = [
    { title: 'অর্ডার গৃহীত', titleEn: 'Order Placed', icon: Clock },
    { title: 'ভেরিফাইড', titleEn: 'Verified', icon: CheckCircle2 },
    { title: 'প্যাকেজিং সম্পন্ন', titleEn: 'Packed', icon: Package },
    { title: 'ডেলিভারিতে বের হয়েছে', titleEn: 'Out for Delivery', icon: Truck },
    { title: 'ডেলিভারি সম্পন্ন', titleEn: 'Delivered', icon: ShieldCheck },
  ];

  const currentStepIndex = foundOrder
    ? steps.findIndex((s) => s.titleEn === foundOrder.status || s.title === foundOrder.status)
    : 0;
  const activeIndex = currentStepIndex >= 0 ? currentStepIndex : 0;

  return (
    <section id="parcel-tracker-section" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="aura-card rounded-3xl p-6 sm:p-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-1.5"
              style={{ color: 'var(--theme-accent)' }}
            >
              <Truck className="w-3.5 h-3.5" />
              <span>রিয়েল-টাইম কুরিয়ার ও ওয়ারেন্টি ট্র্যাকিং</span>
            </div>
            <h2
              className="text-2xl sm:text-3xl font-extrabold font-['Outfit',sans-serif]"
              style={{ color: 'var(--theme-text)' }}
            >
              আপনার পার্সেল ও ওয়ারেন্টি ট্র্যাক করুন
            </h2>
            <p
              className="text-xs sm:text-sm mt-1"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              অর্ডার কোড (যেমন:{' '}
              <button
                type="button"
                onClick={() => {
                  setSearchInput('ATS-8821');
                  void runTrackingLookup('ATS-8821');
                }}
                className="font-mono font-bold underline"
                style={{ color: 'var(--theme-accent)' }}
              >
                ATS-8821
              </button>
              ) অথবা অর্ডারকৃত ১১ ডিজিটের মোবাইল নম্বর লিখে স্ট্যাটাস দেখুন।
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="flex gap-2 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-72">
              <input
                type="text"
                placeholder="ATS-8821 বা মোবাইল নম্বর..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-9 pr-3 py-3 rounded-xl text-xs border focus:outline-none font-mono"
                style={{
                  backgroundColor: 'var(--theme-bg)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text)',
                }}
              />
              <Search
                className="w-4 h-4 absolute left-3 top-3.5"
                style={{ color: 'var(--theme-text-muted)' }}
              />
            </div>
            <button
              type="submit"
              disabled={isLoading || !searchInput.trim()}
              className="aura-btn-primary px-5 py-3 text-xs font-bold rounded-xl shrink-0 flex items-center gap-1.5 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>খোঁজা হচ্ছে</span>
                </>
              ) : (
                <span>ট্র্যাক করুন</span>
              )}
            </button>
          </form>
        </div>

        {/* Tracking Result */}
        {foundOrder ? (
          <div
            className="p-6 rounded-2xl border space-y-6 animate-fade-in"
            style={{
              backgroundColor: 'var(--theme-bg)',
              borderColor: 'var(--theme-accent-35)',
            }}
          >
            <div
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-extrabold" style={{ color: 'var(--theme-text)' }}>
                    অর্ডার #{foundOrder.orderNumber}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      foundOrder.status === 'Delivered'
                        ? 'aura-status-verified'
                        : 'border'
                    }`}
                    style={
                      foundOrder.status !== 'Delivered'
                        ? {
                            backgroundColor: 'var(--theme-accent-15)',
                            borderColor: 'var(--theme-accent-35)',
                            color: 'var(--theme-accent)',
                          }
                        : undefined
                    }
                  >
                    {foundOrder.status}
                  </span>
                </div>
                <p className="text-xs mt-1" style={{ color: 'var(--theme-text-muted)' }}>
                  মডেল:{' '}
                  <strong style={{ color: 'var(--theme-text)' }}>{foundOrder.watchTitle}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                  ওয়ারেন্টি সিরিয়াল:{' '}
                  <strong className="font-mono" style={{ color: 'var(--theme-accent)' }}>
                    {foundOrder.warrantySerial}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => onViewMemo(foundOrder)}
                  className="px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: 'var(--theme-surface)',
                    borderColor: 'var(--theme-accent-35)',
                    color: 'var(--theme-accent)',
                  }}
                >
                  ওয়ারেন্টি ও মেমো কার্ড দেখুন
                </button>
              </div>
            </div>

            {/* 5-Step Progress Tracker */}
            <div className="grid grid-cols-5 gap-2 pt-2">
              {steps.map((step, idx) => {
                const IconComponent = step.icon;
                const isPassed = idx <= activeIndex;
                const isCurrent = idx === activeIndex;
                return (
                  <div key={step.title} className="flex flex-col items-center text-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 border transition-all ${
                        isCurrent ? 'scale-110' : ''
                      }`}
                      style={{
                        backgroundColor: isCurrent
                          ? 'var(--theme-accent)'
                          : isPassed
                          ? 'var(--theme-accent-15)'
                          : 'var(--theme-surface)',
                        borderColor: isPassed ? 'var(--theme-accent)' : 'var(--theme-border)',
                        color: isCurrent
                          ? 'var(--theme-btn-text)'
                          : isPassed
                          ? 'var(--theme-accent)'
                          : 'var(--theme-text-muted)',
                      }}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span
                      className="text-[11px] sm:text-xs font-bold line-clamp-1"
                      style={{
                        color: isPassed ? 'var(--theme-text)' : 'var(--theme-text-muted)',
                      }}
                    >
                      {step.title}
                    </span>
                    <span
                      className="hidden sm:block text-[10px] mt-0.5"
                      style={{ color: 'var(--theme-text-muted)' }}
                    >
                      {step.titleEn}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Delivery & Courier Info */}
            <div
              className="flex flex-wrap items-center justify-between text-xs pt-3 border-t gap-2"
              style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}
            >
              <span>
                ডেলিভারি এলাকা:{' '}
                <strong style={{ color: 'var(--theme-text)' }}>
                  {foundOrder.location === 'inside'
                    ? 'ঢাকা সিটির ভেতরে (Inside City)'
                    : 'ঢাকার বাইরে (Outside City)'}
                </strong>
              </span>
              <span>
                কুরিয়ার পার্টনার:{' '}
                <strong style={{ color: 'var(--theme-accent)' }}>
                  {foundOrder.courierName ||
                    (foundOrder.location === 'inside'
                      ? 'অরা এক্সপ্রেস সিটি রাইডার'
                      : 'স্টেডফাস্ট কুরিয়ার এক্সপ্রেস')}
                </strong>
              </span>
            </div>
          </div>
        ) : hasSearched && !isLoading ? (
          <div className="p-6 text-center rounded-2xl border border-rose-500/35 bg-rose-500/10 flex items-center justify-center gap-2 text-xs text-rose-400">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>
              {errorMessage ||
                `"${searchInput}" দিয়ে কোনো অর্ডার খুঁজে পাওয়া যায়নি। অনুগ্রহ করে সঠিক অর্ডার কোড বা ১১ ডিজিটের মোবাইল নম্বর দিন।`}
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
};
