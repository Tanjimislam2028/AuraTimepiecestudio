import React from 'react';
import { X, Printer, ShieldCheck, CheckCircle2, Clock, Truck, Package, QrCode, Copy, Check, Tag } from 'lucide-react';
import { Order } from '../types/watch.ts';
import { formatBDT } from '../utils/shopCalculations.ts';

interface CashMemoModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CashMemoModal: React.FC<CashMemoModalProps> = ({
  order,
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen || !order) return null;

  const handleCopySerial = () => {
    navigator.clipboard.writeText(order.warrantySerial);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const steps = [
    { title: 'অর্ডার গৃহীত', titleEn: 'Order Placed', desc: 'Atelier সিস্টেমে যুক্ত হয়েছে', icon: Clock },
    { title: 'ভেরিফাইড', titleEn: 'Verified', desc: 'কনসিয়ার্জ টিম ভেরিফিকেশন', icon: CheckCircle2 },
    { title: 'প্যাকেজিং সম্পন্ন', titleEn: 'Packed', desc: 'কোয়ালিটি চেক ও সিল্ড বক্স', icon: Package },
    { title: 'ডেলিভারিতে বের হয়েছে', titleEn: 'Out for Delivery', desc: 'কুরিয়ার রাইডার পথে রয়েছে', icon: Truck },
    { title: 'সফলভাবে ডেলিভার্ড', titleEn: 'Delivered', desc: 'চেক করে ক্যাশ সংগ্রহ সম্পন্ন', icon: ShieldCheck },
  ];

  const currentStepIndex = steps.findIndex((s) => s.titleEn === order.status || s.title === order.status);
  const activeIndex = currentStepIndex >= 0 ? currentStepIndex : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div
        className="relative w-full max-w-2xl rounded-3xl bg-[#091126] border border-cyan-500/30 shadow-2xl my-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-5 border-b border-cyan-500/15 bg-[#070c1e] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider font-['Outfit',sans-serif]">
              ডিজিটাল ক্যাশ মেমো ও ২ বছর ওয়ারেন্টি সার্টিফিকেট
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0d1633] hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 text-xs font-semibold border border-cyan-500/30 transition-colors"
              aria-label="Print Invoice"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">প্রিন্ট মেমো (Print)</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Canvas Section */}
        <div id="printable-memo" className="p-6 sm:p-8 space-y-6">
          
          {/* Memo Header & Brand Lockup */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-cyan-500/15">
            <div>
              <div className="flex items-center gap-2 text-white font-['Outfit',sans-serif] text-xl font-extrabold uppercase">
                <span className="text-cyan-400">Aura</span> Timepiece Studio
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                অরা টাইমপিস স্টুডিও · লাক্সারি হরোলজি অ্যাটেলিয়ার, ঢাকা, বাংলাদেশ
              </p>
              <p className="text-[11px] text-slate-400">
                অফিসিয়াল হটলাইন ও হোয়াটসঅ্যাপ: <span className="text-cyan-300 font-mono">+880 1861-321806</span>
              </p>
            </div>

            <div className="text-left sm:text-right">
              <span className="px-2.5 py-1 rounded-md bg-cyan-500/20 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider inline-block">
                INVOICE #{order.orderNumber}
              </span>
              <p className="text-[11px] text-slate-400 mt-1">
                তারিখ: <strong className="text-slate-200">{order.orderDate}</strong>
              </p>
              <p className="text-[11px] text-slate-400">
                স্ট্যাটাস: <strong className="text-emerald-400">{order.status}</strong>
              </p>
            </div>
          </div>

          {/* Customer & Delivery Coordinates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#0c1530] p-4 rounded-2xl border border-cyan-500/15">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block mb-1">
                গ্রাহকের নাম ও ঠিকানা (Delivered To):
              </span>
              <p className="text-sm font-bold text-white">{order.customerName}</p>
              <p className="text-cyan-300 font-mono mt-0.5">{order.phone}</p>
              <p className="text-slate-300 mt-1 leading-relaxed">{order.address}</p>
            </div>

            <div className="sm:text-right flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block mb-1">
                  পেমেন্ট পদ্ধতি (Payment Method):
                </span>
                <p className="text-xs font-bold text-emerald-400">{order.paymentMethod}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  এলাকা: {order.location === 'inside' ? 'ঢাকা সিটির ভেতরে (২৪ঘণ্টা এক্সপ্রেস)' : 'ঢাকার বাইরে সারা বাংলাদেশ (কুরিয়ার COD)'}
                </p>
              </div>

              {order.notes && (
                <div className="mt-2 text-slate-400 text-[11px]">
                  নির্দেশনা: "{order.notes}"
                </div>
              )}
            </div>
          </div>

          {/* Order Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-cyan-500/20 text-slate-400 uppercase tracking-wider text-[10px]">
                  <th className="py-2.5 font-bold">ঘড়ির বিবরণ (Item Description)</th>
                  <th className="py-2.5 text-center font-bold">পরিমাণ</th>
                  <th className="py-2.5 text-right font-bold">একক মূল্য</th>
                  <th className="py-2.5 text-right font-bold">মোট টাকা</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-200">
                <tr>
                  <td className="py-3 pr-2">
                    <p className="font-bold text-white text-xs">{order.watchTitle}</p>
                    <p className="text-[10px] text-slate-400">অরিজিনাল লাক্সারি ভেলভেট বক্স ও ক্লিনিং কিট সহ</p>
                  </td>
                  <td className="py-3 text-center tabular-nums">{order.quantity}</td>
                  <td className="py-3 text-right tabular-nums">{formatBDT(order.subtotal / order.quantity)}</td>
                  <td className="py-3 text-right font-bold text-white tabular-nums">{formatBDT(order.subtotal)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pricing Totals */}
          <div className="flex justify-end pt-2">
            <div className="w-72 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>ঘড়ির মূল্য (Subtotal)</span>
                <span className="text-slate-200 tabular-nums">{formatBDT(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    <span>প্রমো কোড ছাড় {order.couponCode ? `(${order.couponCode})` : ''}</span>
                  </span>
                  <span className="tabular-nums">-{formatBDT(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>ডেলিভারি চার্জ (Delivery Fee)</span>
                <span className="text-slate-200 tabular-nums">{formatBDT(order.shippingFee)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-cyan-500/20">
                <span className="text-cyan-400">সর্বমোট প্রদেয় টাকা (COD)</span>
                <span className="text-cyan-300 font-['Outfit',sans-serif] text-base tabular-nums">
                  {formatBDT(order.grandTotal)}
                </span>
              </div>
            </div>
          </div>

          {/* Embedded 2-Year Digital Warranty Card */}
          <div className="relative rounded-2xl p-5 bg-gradient-to-r from-[#0d1c44] via-[#091535] to-[#0d1c44] border border-cyan-400/40 shadow-[0_0_25px_-5px_rgba(56,189,248,0.25)] space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase tracking-widest font-['Outfit',sans-serif]">
                  অফিসিয়াল ২ বছর আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি কার্ড
                </span>
              </div>
              <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                সক্রিয় ও রেজিস্টার্ড
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-9 space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 text-[11px]">রেজিস্টার্ড সিরিয়াল:</span>
                  <span className="font-mono text-cyan-300 font-bold text-xs sm:text-sm bg-[#060a18] px-2.5 py-1 rounded-md border border-cyan-500/30">
                    {order.warrantySerial}
                  </span>
                  <button
                    onClick={handleCopySerial}
                    className="p-1 rounded text-slate-400 hover:text-white"
                    aria-label="Copy serial"
                    title="Copy Warranty Serial"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="text-[11px] text-slate-200 pt-1">
                  ক্রয়ের তারিখ থেকে ২৪ মাস পর্যন্ত কার্যকর। স্বয়ংক্রিয় মেকানিক্যাল/কোয়ার্টজ মুভমেন্ট সার্ভিসিং, ব্যালেন্স হুইল টিউনিং ও সার্টিফাইড যন্ত্রাংশ প্রতিস্থাপন সম্পূর্ণ বিনামূল্যে প্রদান করা হয়।
                </p>
                <p className="text-[10px] text-slate-400">
                  ওয়ারেন্টি সাপোর্ট হটলাইন: +8801861321806 · atelier@auratimepiece.com
                </p>
              </div>

              <div className="sm:col-span-3 flex flex-col items-center justify-center p-2 rounded-xl bg-slate-950/60 border border-cyan-500/20 text-center">
                <QrCode className="w-10 h-10 text-cyan-400" />
                <span className="text-[9px] text-slate-400 mt-1 font-mono uppercase">Scan to Verify</span>
              </div>
            </div>
          </div>

          {/* Real-Time Parcel Tracking Stepper */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Truck className="w-4 h-4 text-cyan-400" />
              <span>রিয়েল-টাইম পার্সেল ট্র্যাকিং (Parcel Tracking Status)</span>
            </h4>

            <div className="grid grid-cols-5 gap-1 pt-2">
              {steps.map((step, idx) => {
                const IconComponent = step.icon;
                const isPassed = idx <= activeIndex;
                const isCurrent = idx === activeIndex;

                return (
                  <div key={step.title} className="flex flex-col items-center text-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center mb-1.5 transition-all ${
                        isCurrent
                          ? 'bg-cyan-500 text-slate-950 shadow-[0_0_12px_rgba(56,189,248,0.8)] scale-110'
                          : isPassed
                          ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/40'
                          : 'bg-slate-800 text-slate-500 border border-slate-700'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span
                      className={`text-[10px] font-semibold leading-tight line-clamp-1 ${
                        isPassed ? 'text-white' : 'text-slate-500'
                      }`}
                    >
                      {step.title}
                    </span>
                    <span className="hidden sm:block text-[9px] text-slate-400 mt-0.5 line-clamp-1">
                      {step.titleEn}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-cyan-500/15 bg-[#070c1e] flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            একটি ডিজিটাল কপি অরা টাইমপিস অ্যাটেলিয়ার সিস্টেমে সংরক্ষিত আছে।
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors"
          >
            বন্ধ করুন (Close)
          </button>
        </div>

      </div>
    </div>
  );
};
