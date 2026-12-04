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

  return (
    <section id="faq-section" className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold mb-2"
          style={{
            backgroundColor: 'var(--theme-accent-10)',
            borderColor: 'var(--theme-accent-35)',
            color: 'var(--theme-accent)',
          }}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>গ্রাহক সহায়তা · Frequently Asked Questions</span>
        </div>
        <h2
          className="text-2xl sm:text-3xl font-extrabold font-['Outfit',sans-serif]"
          style={{ color: 'var(--theme-text)' }}
        >
          সাধারণ জিজ্ঞাসা ও প্রশ্নোত্তর (FAQ)
        </h2>
        <p className="text-xs sm:text-sm mt-2" style={{ color: 'var(--theme-text-muted)' }}>
          ঘড়ির আসল হওয়ার নিশ্চয়তা, ওয়াটার রেজিস্ট্যান্স, ২ বছরের ওয়ারেন্টি ও ক্যাশ অন ডেলিভারি সংক্রান্ত তথ্য।
        </p>
      </div>

      <div className="relative max-w-xl mx-auto mb-8">
        <input
          type="text"
          placeholder="প্রশ্ন খুঁজুন (যেমন: ওয়ারেন্টি, ডেলিভারি, ওয়াটারপ্রুফ, COD)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-16 py-3 border rounded-2xl text-xs sm:text-sm focus:outline-none"
          style={{
            backgroundColor: 'var(--theme-surface)',
            borderColor: 'var(--theme-border)',
            color: 'var(--theme-text)',
          }}
        />
        <Search
          className="w-4 h-4 absolute left-3.5 top-3.5"
          style={{ color: 'var(--theme-accent)' }}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-3.5 text-xs font-bold hover:underline"
            style={{ color: 'var(--theme-accent)' }}
          >
            মুছুন
          </button>
        )}
      </div>

      {filteredFaqs.length > 0 ? (
        <div className="space-y-3.5">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border transition-all duration-200 overflow-hidden"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: isOpen ? 'var(--theme-accent)' : 'var(--theme-border)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenId((prev) => (prev === faq.id ? null : faq.id))}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: 'var(--theme-accent)' }}
                    />
                    <div>
                      <span
                        className="text-[10px] font-bold uppercase tracking-widest block mb-0.5"
                        style={{ color: 'var(--theme-accent)' }}
                      >
                        {faq.category}
                      </span>
                      <h3
                        className="text-sm sm:text-base font-bold leading-snug"
                        style={{ color: 'var(--theme-text)' }}
                      >
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  <div
                    className={`p-1.5 rounded-xl border transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    style={{
                      backgroundColor: isOpen ? 'var(--theme-accent-15)' : 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-accent)',
                    }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    className="px-5 pb-5 pt-2 text-xs sm:text-sm leading-relaxed border-t space-y-2 whitespace-pre-line"
                    style={{
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text-muted)',
                    }}
                  >
                    <p>{faq.answer}</p>
                    {faq.category.includes('Warranty') && (
                      <div
                        className="inline-flex items-center gap-1.5 text-xs font-bold pt-1"
                        style={{ color: 'var(--theme-accent)' }}
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>প্রতিটি ঘড়িতে ডিজিটাল ওয়ারেন্টি কোড সক্রিয় থাকে।</span>
                      </div>
                    )}
                    {faq.category.includes('Water') && (
                      <div
                        className="inline-flex items-center gap-1.5 text-xs font-bold pt-1"
                        style={{ color: 'var(--theme-accent)' }}
                      >
                        <Droplets className="w-3.5 h-3.5" />
                        <span>পানিতে নেওয়ার আগে ক্রাউন শক্ত করে আটকানো নিশ্চিত করুন।</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="aura-card p-8 text-center rounded-2xl">
          <p className="text-sm font-bold" style={{ color: 'var(--theme-text)' }}>
            "{searchQuery}" সম্পর্কিত কোনো প্রশ্ন মেলেনি
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="aura-btn-primary mt-3 px-4 py-2 rounded-xl text-xs font-bold"
          >
            সার্চ রিসেট করুন
          </button>
        </div>
      )}
    </section>
  );
};
