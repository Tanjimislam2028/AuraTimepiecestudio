import React from 'react';
import {
  X,
  Printer,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Truck,
  Package,
  QrCode,
  Copy,
  Check,
  Tag,
  MessageCircle,
} from 'lucide-react';
import { Order } from '../types/watch.ts';
import { formatBDT } from '../utils/shopCalculations.ts';

interface CashMemoModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  hotlinePhone?: string;
}

export const CashMemoModal: React.FC<CashMemoModalProps> = ({
  order,
  isOpen,
  onClose,
  hotlinePhone = '+8801861321806',
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen || !order) return null;

  const isFull = order.isFullReceipt !== false && Boolean(order.customerName);

  const handleCopySerial = () => {
    navigator.clipboard?.writeText(order.warrantySerial);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const steps = [
    { title: 'অর্ডার গৃহীত', titleEn: 'Order Placed', icon: Clock },
    { title: 'ভেরিফাইড', titleEn: 'Verified', icon: CheckCircle2 },
    { title: 'প্যাকেজিং সম্পন্ন', titleEn: 'Packed', icon: Package },
    { title: 'ডেলিভারিতে বের হয়েছে', titleEn: 'Out for Delivery', icon: Truck },
    { title: 'ডেলিভারি সম্পন্ন', titleEn: 'Delivered', icon: ShieldCheck },
  ];

  const currentStepIndex = steps.findIndex(
    (s) => s.titleEn === order.status || s.title === order.status
  );
  const activeIndex = currentStepIndex >= 0 ? currentStepIndex : 0;

  const waDigits = hotlinePhone.replace(/\D/g, '').replace(/^01/, '8801');
  const waText = encodeURIComponent(
    `Aura Timepiece Studio — অর্ডার কনফার্মেশন\nঅর্ডার কোড: ${order.orderNumber}\nমডেল: ${order.watchTitle}\nওয়ারেন্টি সিরিয়াল: ${order.warrantySerial}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="aura-card relative w-full max-w-2xl rounded-3xl my-8 overflow-hidden"
        style={{ borderColor: 'var(--theme-accent-35)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div
          className="p-4 sm:p-5 border-b flex items-center justify-between"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" style={{ color: 'var(--theme-accent)' }} />
            <span
              className="text-xs sm:text-sm font-bold tracking-wide"
              style={{ color: 'var(--theme-text)' }}
            >
              ডিজিটাল ক্যাশ মেমো ও ২ বছর ওয়ারেন্টি কার্ড
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-accent-35)',
                color: 'var(--theme-accent)',
              }}
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">প্রিন্ট করুন</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg transition-colors"
              style={{ color: 'var(--theme-text-muted)' }}
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Memo */}
        <div id="printable-memo" className="p-6 sm:p-8 space-y-6">
          <div
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-5 border-b"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            <div>
              <div
                className="font-['Outfit',sans-serif] text-xl font-extrabold uppercase"
                style={{ color: 'var(--theme-text)' }}
              >
                <span style={{ color: 'var(--theme-accent)' }}>AURA</span> TIMEPIECE STUDIO
              </div>
              <p className="text-[11px] mt-0.5" style={{ color: 'var(--theme-text-muted)' }}>
                অরা টাইমপিস স্টুডিও · লাক্সারি হরোলজি অ্যাটেলিয়ার, ঢাকা, বাংলাদেশ
              </p>
              <p className="text-[11px]" style={{ color: 'var(--theme-text-muted)' }}>
                হটলাইন:{' '}
                <span className="font-mono font-semibold" style={{ color: 'var(--theme-accent)' }}>
                  {hotlinePhone}
                </span>
              </p>
            </div>

            <div className="text-left sm:text-right">
              <span
                className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold inline-block border"
                style={{
                  backgroundColor: 'var(--theme-accent-15)',
                  borderColor: 'var(--theme-accent-35)',
                  color: 'var(--theme-accent)',
                }}
              >
                ORDER #{order.orderNumber}
              </span>
              {order.orderDate && (
                <p className="text-[11px] mt-1" style={{ color: 'var(--theme-text-muted)' }}>
                  তারিখ: <strong style={{ color: 'var(--theme-text)' }}>{order.orderDate}</strong>
                </p>
              )}
              <p className="text-[11px]" style={{ color: 'var(--theme-text-muted)' }}>
                স্ট্যাটাস: <strong className="text-[#10B981]">{order.status}</strong>
              </p>
            </div>
          </div>

          {isFull ? (
            <>
              {/* Customer Info */}
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs p-4 rounded-2xl border"
                style={{
                  backgroundColor: 'var(--theme-bg)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <div>
                  <span
                    className="text-[10px] uppercase tracking-wider font-semibold block mb-1"
                    style={{ color: 'var(--theme-text-muted)' }}
                  >
                    গ্রাহকের নাম ও ঠিকানা
                  </span>
                  <p className="text-sm font-bold" style={{ color: 'var(--theme-text)' }}>
                    {order.customerName}
                  </p>
                  <p className="font-mono mt-0.5" style={{ color: 'var(--theme-accent)' }}>
                    {order.phone}
                  </p>
                  <p className="mt-1 leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
                    {order.address}
                  </p>
                </div>

                <div className="sm:text-right flex flex-col justify-between">
                  <div>
                    <span
                      className="text-[10px] uppercase tracking-wider font-semibold block mb-1"
                      style={{ color: 'var(--theme-text-muted)' }}
                    >
                      পেমেন্ট ও ডেলিভারি
                    </span>
                    <p className="text-xs font-bold text-[#10B981]">{order.paymentMethod}</p>
                    <p className="text-[11px] mt-0.5" style={{ color: 'var(--theme-text-muted)' }}>
                      {order.location === 'inside'
                        ? 'ঢাকা সিটির ভেতরে (২৪ঘণ্টা এক্সপ্রেস)'
                        : 'ঢাকার বাইরে সারা বাংলাদেশ (কুরিয়ার COD)'}
                    </p>
                  </div>
                  {order.notes && (
                    <div className="mt-2 text-[11px]" style={{ color: 'var(--theme-text-muted)' }}>
                      নির্দেশনা: "{order.notes}"
                    </div>
                  )}
                </div>
              </div>

              {/* Item Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr
                      className="border-b uppercase tracking-wider text-[10px]"
                      style={{
                        borderColor: 'var(--theme-border)',
                        color: 'var(--theme-text-muted)',
                      }}
                    >
                      <th className="py-2.5 font-bold">ঘড়ির বিবরণ</th>
                      <th className="py-2.5 text-center font-bold">পরিমাণ</th>
                      <th className="py-2.5 text-right font-bold">একক মূল্য</th>
                      <th className="py-2.5 text-right font-bold">মোট</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ color: 'var(--theme-text)' }}>
                      <td className="py-3 pr-2">
                        <p className="font-bold text-xs">{order.watchTitle}</p>
                        <p className="text-[10px]" style={{ color: 'var(--theme-text-muted)' }}>
                          অরিজিনাল লাক্সারি বক্স ও ওয়ারেন্টি কার্ড সহ
                        </p>
                      </td>
                      <td className="py-3 text-center tabular-nums">{order.quantity}</td>
                      <td className="py-3 text-right tabular-nums">
                        {formatBDT(order.subtotal / Math.max(1, order.quantity))}
                      </td>
                      <td className="py-3 text-right font-bold tabular-nums">
                        {formatBDT(order.subtotal)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Totals */}
              <div className="flex justify-end">
                <div className="w-72 space-y-1.5 text-xs">
                  <div className="flex justify-between" style={{ color: 'var(--theme-text-muted)' }}>
                    <span>ঘড়ির মূল্য</span>
                    <span className="tabular-nums" style={{ color: 'var(--theme-text)' }}>
                      {formatBDT(order.subtotal)}
                    </span>
                  </div>
                  {order.discount > 0 && (
                    <div className="flex justify-between text-[#10B981] font-semibold">
                      <span className="flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        <span>ছাড় {order.couponCode ? `(${order.couponCode})` : ''}</span>
                      </span>
                      <span className="tabular-nums">-{formatBDT(order.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between" style={{ color: 'var(--theme-text-muted)' }}>
                    <span>ডেলিভারি চার্জ</span>
                    <span className="tabular-nums" style={{ color: 'var(--theme-text)' }}>
                      {formatBDT(order.shippingFee)}
                    </span>
                  </div>
                  <div
                    className="flex justify-between text-sm font-extrabold pt-2 border-t"
                    style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text)' }}
                  >
                    <span style={{ color: 'var(--theme-accent)' }}>সর্বমোট প্রদেয় (COD)</span>
                    <span className="font-['Outfit',sans-serif] text-base tabular-nums" style={{ color: 'var(--theme-accent)' }}>
                      {formatBDT(order.grandTotal)}
                    </span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div
              className="p-4 rounded-2xl border text-xs space-y-1.5"
              style={{
                backgroundColor: 'var(--theme-bg)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <p className="font-bold text-sm" style={{ color: 'var(--theme-text)' }}>
                মডেল: {order.watchTitle}
              </p>
              <p style={{ color: 'var(--theme-text-muted)' }}>
                কুরিয়ার পার্টনার:{' '}
                <strong style={{ color: 'var(--theme-accent)' }}>
                  {order.courierName ||
                    (order.location === 'inside'
                      ? 'অরা এক্সপ্রেস সিটি রাইডার'
                      : 'স্টেডফাস্ট কুরিয়ার এক্সপ্রেস')}
                </strong>
              </p>
              <p style={{ color: 'var(--theme-text-muted)' }}>
                ডেলিভারি এলাকা:{' '}
                <strong style={{ color: 'var(--theme-text)' }}>
                  {order.location === 'inside' ? 'ঢাকা সিটির ভেতরে' : 'ঢাকার বাইরে সারা বাংলাদেশ'}
                </strong>
              </p>
            </div>
          )}

          {/* Embedded 2-Year Digital Warranty Card */}
          <div
            className="rounded-2xl p-5 border space-y-3"
            style={{
              backgroundColor: 'var(--theme-bg)',
              borderColor: 'var(--theme-accent-35)',
            }}
          >
            <div
              className="flex items-center justify-between pb-3 border-b gap-2"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" style={{ color: 'var(--theme-accent)' }} />
                <span
                  className="text-xs font-bold uppercase tracking-wider font-['Outfit',sans-serif]"
                  style={{ color: 'var(--theme-text)' }}
                >
                  অফিসিয়াল ২ বছর আন্তর্জাতিক ওয়ারেন্টি কার্ড
                </span>
              </div>
              <span className="aura-status-verified text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                সক্রিয়
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-9 space-y-1.5 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span style={{ color: 'var(--theme-text-muted)' }}>সিরিয়াল নম্বর:</span>
                  <span
                    className="font-mono font-bold text-xs sm:text-sm px-2.5 py-1 rounded-lg border"
                    style={{
                      backgroundColor: 'var(--theme-surface)',
                      borderColor: 'var(--theme-accent-35)',
                      color: 'var(--theme-accent)',
                    }}
                  >
                    {order.warrantySerial}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySerial}
                    className="p-1.5 rounded-lg border"
                    style={{
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text-muted)',
                    }}
                    aria-label="Copy serial"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                <p className="text-[11px] leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
                  ক্রয়ের তারিখ থেকে ২৪ মাস পর্যন্ত মুভমেন্ট সার্ভিসিং ও সার্টিফাইড পার্টস রিপ্লেসমেন্ট ওয়ারেন্টির আওতায় ফ্রি সেবা প্রদান করা হবে।
                </p>
              </div>

              <div
                className="sm:col-span-3 flex flex-col items-center justify-center p-2.5 rounded-xl border text-center"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <QrCode className="w-10 h-10" style={{ color: 'var(--theme-accent)' }} />
                <span
                  className="text-[9px] mt-1 font-mono uppercase"
                  style={{ color: 'var(--theme-text-muted)' }}
                >
                  Verified ID
                </span>
              </div>
            </div>
          </div>

          {/* 5-Step Tracking Stepper */}
          <div className="space-y-3 pt-1">
            <h4
              className="text-xs font-bold uppercase tracking-wider flex items-center gap-2"
              style={{ color: 'var(--theme-text)' }}
            >
              <Truck className="w-4 h-4" style={{ color: 'var(--theme-accent)' }} />
              <span>পার্সেল ট্র্যাকিং স্ট্যাটাস</span>
            </h4>

            <div className="grid grid-cols-5 gap-1 pt-2">
              {steps.map((step, idx) => {
                const IconComponent = step.icon;
                const isPassed = idx <= activeIndex;
                const isCurrent = idx === activeIndex;
                return (
                  <div key={step.title} className="flex flex-col items-center text-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center mb-1.5 border transition-all ${
                        isCurrent ? 'scale-110' : ''
                      }`}
                      style={{
                        backgroundColor: isCurrent
                          ? 'var(--theme-accent)'
                          : isPassed
                          ? 'var(--theme-accent-15)'
                          : 'var(--theme-surface-elevated)',
                        borderColor: isPassed ? 'var(--theme-accent)' : 'var(--theme-border)',
                        color: isCurrent
                          ? 'var(--theme-btn-text)'
                          : isPassed
                          ? 'var(--theme-accent)'
                          : 'var(--theme-text-muted)',
                      }}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span
                      className="text-[10px] font-bold leading-tight line-clamp-1"
                      style={{
                        color: isPassed ? 'var(--theme-text)' : 'var(--theme-text-muted)',
                      }}
                    >
                      {step.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className="p-4 border-t flex flex-wrap items-center justify-between gap-3"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <a
            href={`https://wa.me/${waDigits}?text=${waText}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#10B981] text-slate-950 hover:brightness-110 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>হোয়াটসঅ্যাপে কপি পাঠান</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="aura-btn-primary px-5 py-2 rounded-xl font-bold text-xs"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
