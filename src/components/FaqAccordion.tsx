import React, { useState, useMemo } from 'react';
import { ChevronDown, HelpCircle, Search, ShieldCheck, Droplets } from 'lucide-react';
import { FAQItem } from '../types/watch.ts';

interface FaqAccordionProps {
  faqs: FAQItem[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ faqs }) => {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return faqs;
    const q = searchQuery.toLowerCase().trim();
    return faqs.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
    );
  }, [faqs, searchQuery]);

  const toggleAccordion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq-section" className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>গ্রাহক সহায়তা ও নির্দেশিকা · Knowledge Base</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit',sans-serif]">
          সাধারণ জিজ্ঞাসা ও প্রশ্নোত্তর (FAQs)
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2">
          ঘড়ির ১০০% আসল হওয়ার নিশ্চয়তা, ওয়াটার রেজিস্ট্যান্স রেটিং, ২ বছরের আন্তর্জাতিক ওয়ারেন্টি এবং প্যাকেট খুলে ক্যাশ অন ডেলিভারি সম্পর্কিত সকল তথ্য।
        </p>
      </div>

      {/* Live Search Bar for Quick Questions */}
      <div className="relative max-w-xl mx-auto mb-8">
        <input
          type="text"
          placeholder="প্রশ্ন বা বিষয় খুঁজুন (যেমন: ওয়ারেন্টি, ডেলিভারি, ওয়াটারপ্রুফ, COD, রিটার্ন)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-16 py-3 bg-[#0a1228] border border-cyan-500/25 rounded-2xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 shadow-lg"
        />
        <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-3.5" />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-3.5 text-xs text-cyan-400 hover:underline"
          >
            মুছুন (Clear)
          </button>
        )}
      </div>

      {/* Collapsible Accordion List */}
      {filteredFaqs.length > 0 ? (
        <div className="space-y-3.5">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-[#0b142e] border-cyan-400/40 shadow-[0_4px_25px_-5px_rgba(56,189,248,0.15)]'
                    : 'bg-[#080f22]/80 border-cyan-500/15 hover:border-cyan-500/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block mb-0.5">
                        {faq.category}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  <div
                    className={`p-1.5 rounded-xl border border-cyan-500/20 text-cyan-300 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 bg-cyan-500/20' : 'bg-[#0d1633]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-cyan-500/10 space-y-2 whitespace-pre-line">
                    <p>{faq.answer}</p>
                    {faq.category.includes('Warranty') && (
                      <div className="inline-flex items-center gap-1.5 text-xs text-cyan-300 font-semibold pt-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                        <span>প্রতিটি ঘড়িতে ডিজিটাল ওয়ারেন্টি কোড স্বয়ংক্রিয়ভাবে একটিভ থাকে।</span>
                      </div>
                    )}
                    {faq.category.includes('Water') && (
                      <div className="inline-flex items-center gap-1.5 text-xs text-cyan-300 font-semibold pt-1">
                        <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                        <span>পানিতে নেওয়ার পূর্বে ক্রাউন শক্ত করে লাগানো আছে কিনা যাচাই করুন।</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-8 text-center text-slate-400 bg-[#080f22] rounded-2xl border border-cyan-500/15">
          <p className="text-sm font-semibold text-white">"{searchQuery}" সম্পর্কিত কোনো প্রশ্ন মেলেনি</p>
          <p className="text-xs text-slate-400 mt-1">নিচে বাম পাশের AI অ্যাসিস্ট্যান্টকে প্রশ্ন করুন অথবা আমাদের হোয়াটসঅ্যাপে যোগাযোগ করুন।</p>
          <button
            onClick={() => setSearchQuery('')}
            className="mt-3 px-4 py-1.5 bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 rounded-lg text-xs font-semibold"
          >
            সার্চ রিসেট করুন (Reset)
          </button>
        </div>
      )}

    </section>
  );
};
