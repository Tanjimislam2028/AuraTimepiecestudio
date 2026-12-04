import React from 'react';
import { ShieldCheck, Truck, Clock, Award, ArrowRight, MessageCircle } from 'lucide-react';
import { HERO_IMAGE } from '../data/initialData.ts';

interface HeroBannerProps {
  onExploreClick: () => void;
  onDirectOrderClick: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreClick,
  onDirectOrderClick,
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 border-b border-cyan-500/10">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-cyan-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline and CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d1733] border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-[0_0_15px_-3px_rgba(56,189,248,0.2)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>অফিসিয়াল ২০২৬ লাক্সারি কালেকশন · Official Luxury Horology</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-white tracking-tight leading-[1.15] font-['Outfit',sans-serif] text-balance">
              Timeless Elegance & Precision Craftsmanship
              <span className="block mt-2 bg-gradient-to-r from-cyan-400 via-sky-300 to-slate-200 bg-clip-text text-transparent">
                ১০০% অরিজিনাল লাক্সারি টাইমপিস
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
              খাঁটি স্যাফায়ার ক্রিস্টাল গ্লাস, সার্জিক্যাল-গ্রেড ৩১৬L স্টেইনলেস স্টিল এবং সার্টিফাইড সুইস ও জাপানিজ মেকানিক্যাল মুভমেন্টের রাজকীয় ঘড়ি। আমাদের{' '}
              <strong className="text-cyan-300 font-medium">২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি</strong>,{' '}
              <strong className="text-cyan-300 font-medium">ফ্রি এক্সপ্রেস হোম ডেলিভারি</strong> এবং সমগ্র বাংলাদেশে{' '}
              <strong className="text-cyan-300 font-medium">প্যাকেট খুলে চেক করে ক্যাশ অন ডেলিভারি (COD)</strong> সুবিধা।
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-cyan-500 via-sky-400 to-cyan-500 hover:brightness-110 text-slate-950 font-bold rounded-xl text-sm uppercase tracking-wider shadow-[0_0_25px_-5px_rgba(56,189,248,0.5)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>কালেকশন দেখুন (Explore)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onDirectOrderClick}
                className="flex items-center gap-2.5 px-6 py-3.5 bg-[#0e1732] hover:bg-[#131f44] text-slate-200 hover:text-cyan-300 font-semibold rounded-xl text-sm border border-cyan-500/30 hover:border-cyan-400/60 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>সরাসরি ক্যাশ অন ডেলিভারি (COD)</span>
              </button>
            </div>

            {/* Micro assurances */}
            <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>লেজার সিরিয়াল ভেরিফিকেশন</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>২৪ ঘণ্টায় এক্সপ্রেস ডেলিভারি</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>প্যাকেট খুলে দেখে পেমেন্ট</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Asset Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden p-2.5 bg-gradient-to-b from-cyan-500/20 via-slate-800/40 to-cyan-500/5 border border-cyan-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_40px_-10px_rgba(56,189,248,0.25)]">
              
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] sm:aspect-[4/3] bg-[#080d21]">
                <img
                  src={HERO_IMAGE}
                  alt="Aura Timepiece Studio flagship luxury chronograph with sapphire glass"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Floating Highlight Tag */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl backdrop-blur-md bg-[#070c1dd9] border border-cyan-500/30 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-widest block">
                      সেরা কালেকশন · Featured Masterpiece
                    </span>
                    <span className="text-sm font-semibold text-white">
                      Aura Chrono Royale · Calibre VK63
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 block line-through">৳২৪,০০০</span>
                    <span className="text-sm font-bold text-cyan-300 tabular-nums">৳১৮,৫০০</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* 4-Column Trust Strip */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-cyan-500/15">
          <div className="p-4 rounded-xl bg-[#091128]/70 border border-cyan-500/15 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">১০০% আসল পণ্য</h4>
              <p className="text-[11px] text-slate-400">Authentic Swiss/Jpn Movement</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#091128]/70 border border-cyan-500/15 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">২ বছর অফিসিয়াল ওয়ারেন্টি</h4>
              <p className="text-[11px] text-slate-400">Digital Card & Free Service</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#091128]/70 border border-cyan-500/15 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">ক্যাশ অন ডেলিভারি (COD)</h4>
              <p className="text-[11px] text-slate-400">প্যাকেট খুলে দেখে পেমেন্ট দিন</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#091128]/70 border border-cyan-500/15 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">দ্রুততম হোম ডেলিভারি</h4>
              <p className="text-[11px] text-slate-400">ঢাকা ২৪ ঘণ্টা · সারা বাংলাদেশ ৪৮-৭২ ঘণ্টা</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
