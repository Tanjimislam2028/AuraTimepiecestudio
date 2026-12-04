import React, { useState } from 'react';
import { Search, Package, Clock, CheckCircle2, Truck, ShieldCheck, AlertCircle } from 'lucide-react';
import { Order } from '../types/watch.ts';

interface ParcelTrackerSectionProps {
  orders: Order[];
  onViewMemo: (order: Order) => void;
}

export const ParcelTrackerSection: React.FC<ParcelTrackerSectionProps> = ({
  orders,
  onViewMemo,
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [foundOrder, setFoundOrder] = useState<Order | null>(orders[0] || null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    const query = searchInput.trim().toUpperCase();
    if (!query) return;

    const match = orders.find(
      (o) =>
        o.orderNumber.toUpperCase() === query ||
        o.orderNumber.replace('ATS-', '') === query ||
        o.phone.includes(query) ||
        o.warrantySerial.toUpperCase().includes(query)
    );

    setFoundOrder(match || null);
  };

  const steps = [
    { title: 'অর্ডার গৃহীত', titleEn: 'Order Placed', desc: 'Atelier সিস্টেমে যুক্ত হয়েছে', icon: Clock },
    { title: 'ভেরিফাইড', titleEn: 'Verified', desc: 'কনসিয়ার্জ টিম ভেরিফিকেশন', icon: CheckCircle2 },
    { title: 'প্যাকেজিং সম্পন্ন', titleEn: 'Packed', desc: 'কোয়ালিটি চেক ও সিল্ড বক্স', icon: Package },
    { title: 'ডেলিভারিতে বের হয়েছে', titleEn: 'Out for Delivery', desc: 'কুরিয়ার রাইডার পথে রয়েছে', icon: Truck },
    { title: 'সফলভাবে ডেলিভার্ড', titleEn: 'Delivered', desc: 'চেক করে ক্যাশ সংগ্রহ সম্পন্ন', icon: ShieldCheck },
  ];

  const currentStepIndex = foundOrder
    ? steps.findIndex((s) => s.titleEn === foundOrder.status || s.title === foundOrder.status)
    : 0;
  const activeIndex = currentStepIndex >= 0 ? currentStepIndex : 0;

  return (
    <section id="parcel-tracker-section" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-[#091126] border border-cyan-500/20 p-6 sm:p-10 shadow-xl">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-1">
              <Truck className="w-3.5 h-3.5" />
              <span>রিয়েল-টাইম কুরিয়ার ও ওয়ারেন্টি ট্র্যাকিং</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit',sans-serif]">
              আপনার ঘড়ির ডেলিভারি ট্র্যাকিং (Track Order)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              অর্ডার কোড (যেমন: <strong className="text-cyan-300">ATS-8821</strong>) অথবা আপনার ১১ ডিজিটের মোবাইল নম্বর লিখুন।
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <input
                type="text"
                placeholder="ATS-8821 বা ফোন নম্বর লিখুন..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-[#0c1633] border border-cyan-500/25 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 uppercase font-mono"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-xl uppercase tracking-wider transition-colors shrink-0"
            >
              ট্র্যাক করুন
            </button>
          </form>
        </div>

        {/* Found Order Card */}
        {foundOrder ? (
          <div className="p-6 rounded-2xl bg-[#0c1532] border border-cyan-500/25 space-y-6">
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-cyan-500/15">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold text-white">অর্ডার {foundOrder.orderNumber}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    {foundOrder.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  মডেল: <strong className="text-slate-200">{foundOrder.watchTitle}</strong> ({foundOrder.quantity} টি)
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400">
                  ওয়ারেন্টি সিরিয়াল: <strong className="font-mono text-cyan-300">{foundOrder.warrantySerial}</strong>
                </span>
                <button
                  onClick={() => onViewMemo(foundOrder)}
                  className="px-3 py-1.5 rounded-lg bg-[#0e1b42] hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 text-xs font-bold border border-cyan-500/30 transition-colors uppercase tracking-wider"
                >
                  মেমো দেখুন (Cash Memo)
                </button>
              </div>
            </div>

            {/* Stepper */}
            <div className="grid grid-cols-5 gap-2 pt-2">
              {steps.map((step, idx) => {
                const IconComponent = step.icon;
                const isPassed = idx <= activeIndex;
                const isCurrent = idx === activeIndex;

                return (
                  <div key={step.title} className="flex flex-col items-center text-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all ${
                        isCurrent
                          ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.8)] scale-110'
                          : isPassed
                          ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/40'
                          : 'bg-slate-800 text-slate-500 border border-slate-700'
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className={`text-xs font-bold line-clamp-1 ${isPassed ? 'text-white' : 'text-slate-500'}`}>
                      {step.title}
                    </span>
                    <span className="hidden sm:block text-[10px] text-slate-400 mt-0.5">
                      {step.titleEn}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Details banner */}
            <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-800 gap-2">
              <span>ডেলিভারি ঠিকানা: <strong className="text-slate-300">{foundOrder.address}</strong></span>
              <span>
                কুরিয়ার পার্টনার:{' '}
                <strong className="text-cyan-300">
                  {foundOrder.location === 'inside' ? 'অরা এক্সপ্রেস সিটি রাইডার (Aura Express Dhaka)' : 'স্টেডফাস্ট কুরিয়ার এক্সপ্রেস (Steadfast Courier)'}
                </strong>
              </span>
            </div>

          </div>
        ) : hasSearched ? (
          <div className="p-6 text-center text-slate-400 bg-[#0c1532] rounded-2xl border border-rose-500/30 flex items-center justify-center gap-2 text-xs">
            <AlertCircle className="w-4 h-4 text-rose-400" />
            <span>"{searchInput}" দিয়ে কোনো অর্ডার পাওয়া যায়নি। অনুগ্রহ করে সঠিক অর্ডার কোড বা ফোন নম্বর দিন।</span>
          </div>
        ) : null}

      </div>
    </section>
  );
};
