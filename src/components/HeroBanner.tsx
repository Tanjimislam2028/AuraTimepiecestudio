import React from 'react';
import { ShieldCheck, Truck, Clock, Award, ArrowRight, MessageCircle } from 'lucide-react';
import { HERO_RESOLVED_IMAGE } from '../utils/imageResolver.ts';

interface HeroBannerProps {
  onExploreClick: () => void;
  onDirectOrderClick: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreClick,
  onDirectOrderClick,
}) => {
  return (
    <section
      className="relative overflow-hidden pt-8 pb-16 lg:py-20 border-b"
      style={{ borderColor: 'var(--theme-border)' }}
    >
      {/* Subtle theme ambient glow */}
      <div
        className="absolute top-1/4 -left-40 w-96 h-96 rounded-full blur-[150px] pointer-events-none opacity-25"
        style={{ backgroundColor: 'var(--theme-accent)' }}
      />
      <div
        className="absolute bottom-0 right-0 w-[26rem] h-[26rem] rounded-full blur-[160px] pointer-events-none opacity-15"
        style={{ backgroundColor: 'var(--theme-secondary)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold tracking-wide"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-accent-35)',
                color: 'var(--theme-accent)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: 'var(--theme-accent)' }}
              />
              <span>অফিসিয়াল ২০২৬ লাক্সারি কালেকশন · Official Luxury Horology</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.16] font-['Outfit',sans-serif] text-balance"
              style={{ color: 'var(--theme-text)' }}
            >
              সময়ের আভিজাত্যে{' '}
              <span style={{ color: 'var(--theme-accent)' }}>নিখুঁত কারুকার্য</span>
              <span
                className="block mt-2 text-2xl sm:text-3xl md:text-4xl font-bold"
                style={{ color: 'var(--theme-secondary)' }}
              >
                ১০০% অরিজিনাল সুইস ও জাপানিজ লাক্সারি টাইমপিস
              </span>
            </h1>

            <p
              className="text-base sm:text-lg leading-relaxed max-w-2xl"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              খাঁটি স্যাফায়ার ক্রিস্টাল গ্লাস, সার্জিক্যাল-গ্রেড ৩১৬L স্টেইনলেস স্টিল এবং সার্টিফাইড
              মেকানিক্যাল মুভমেন্টের রাজকীয় ঘড়ি। প্রতিটি ঘড়ির সাথে পাচ্ছেন{' '}
              <strong style={{ color: 'var(--theme-text)' }}>
                ২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি
              </strong>{' '}
              এবং সারা বাংলাদেশে{' '}
              <strong style={{ color: 'var(--theme-accent)' }}>
                প্যাকেট খুলে চেক করে ক্যাশ অন ডেলিভারি (COD)
              </strong>{' '}
              সুবিধা।
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreClick}
                className="aura-btn-primary flex items-center gap-2.5 px-7 py-3.5 font-bold rounded-xl text-sm tracking-wide active:scale-95"
              >
                <span>কালেকশন দেখুন (Explore)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onDirectOrderClick}
                className="flex items-center gap-2.5 px-6 py-3.5 font-semibold rounded-xl text-sm border transition-all hover:brightness-110"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-accent-35)',
                  color: 'var(--theme-text)',
                }}
              >
                <MessageCircle className="w-4 h-4 text-[#10B981]" />
                <span>সরাসরি ক্যাশ অন ডেলিভারি</span>
              </button>
            </div>

            {/* Micro assurances */}
            <div
              className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-5 text-xs"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              <div className="flex items-center gap-1.5">
                <ShieldCheck
                  className="w-4 h-4 shrink-0"
                  style={{ color: 'var(--theme-accent)' }}
                />
                <span>লেজার সিরিয়াল ভেরিফিকেশন</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock
                  className="w-4 h-4 shrink-0"
                  style={{ color: 'var(--theme-accent)' }}
                />
                <span>২৪ ঘণ্টায় এক্সপ্রেস ডেলিভারি</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck
                  className="w-4 h-4 shrink-0"
                  style={{ color: 'var(--theme-accent)' }}
                />
                <span>প্যাকেট খুলে দেখে পেমেন্ট</span>
              </div>
            </div>
          </div>

          {/* Right Column: Featured Hero Timepiece Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div
              className="aura-card relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden p-2.5 border"
              style={{ borderColor: 'var(--theme-accent-35)' }}
            >
              <div
                className="relative rounded-2xl overflow-hidden aspect-[16/10] sm:aspect-[4/3]"
                style={{ backgroundColor: 'var(--theme-bg)' }}
              >
                <img
                  src={HERO_RESOLVED_IMAGE}
                  alt="Aura Timepiece Studio flagship luxury chronograph with sapphire glass"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />

                <div
                  className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl backdrop-blur-md border flex items-center justify-between gap-3"
                  style={{
                    backgroundColor: 'var(--theme-header-bg)',
                    borderColor: 'var(--theme-accent-35)',
                  }}
                >
                  <div>
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider block"
                      style={{ color: 'var(--theme-accent)' }}
                    >
                      সেরা কালেকশন · Flagship Edition
                    </span>
                    <span
                      className="text-sm font-bold block mt-0.5"
                      style={{ color: 'var(--theme-text)' }}
                    >
                      Aura Chrono Royale · VK63
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className="text-xs block line-through tabular-nums"
                      style={{ color: 'var(--theme-text-muted)' }}
                    >
                      ৳২৪,০০০
                    </span>
                    <span
                      className="text-base font-extrabold tabular-nums"
                      style={{ color: 'var(--theme-accent)' }}
                    >
                      ৳১৮,৫০০
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Trust Strip */}
        <div
          className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          {[
            {
              icon: Award,
              title: '১০০% আসল পণ্য',
              sub: 'Authentic Swiss & Jpn Movement',
            },
            {
              icon: ShieldCheck,
              title: '২ বছর অফিসিয়াল ওয়ারেন্টি',
              sub: 'Digital Card & Free Service',
            },
            {
              icon: Truck,
              title: 'ক্যাশ অন ডেলিভারি (COD)',
              sub: 'প্যাকেট খুলে দেখে পেমেন্ট দিন',
            },
            {
              icon: Clock,
              title: 'দ্রুততম হোম ডেলিভারি',
              sub: 'ঢাকা ২৪ ঘণ্টা · সারা দেশ ৪৮–৭২ ঘণ্টা',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-4 rounded-2xl border flex items-center gap-3.5"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'var(--theme-accent-10)',
                    borderColor: 'var(--theme-accent-20)',
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: 'var(--theme-accent)' }} />
                </div>
                <div className="min-w-0">
                  <h4
                    className="text-xs font-bold tracking-wide truncate"
                    style={{ color: 'var(--theme-text)' }}
                  >
                    {item.title}
                  </h4>
                  <p
                    className="text-[11px] truncate mt-0.5"
                    style={{ color: 'var(--theme-text-muted)' }}
                  >
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
