import React, { useState, useEffect } from 'react';
import {
  Star,
  ShieldCheck,
  MessageSquarePlus,
  X,
  MapPin,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { Review, Watch } from '../types/watch.ts';
import { AuraSupabase } from '../lib/supabase.ts';

interface ReviewsSectionProps {
  reviews: Review[];
  watches: Watch[];
  onReviewAdded: (newReview: Review) => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  reviews,
  watches,
  onReviewAdded,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [watchModel, setWatchModel] = useState(watches[0]?.title || 'Aura Sapphire Chronograph');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (watches.length > 0 && !watches.some((w) => w.title === watchModel)) {
      setWatchModel(watches[0].title);
    }
  }, [watches, watchModel]);

  const averageRating = (
    reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)
  ).toFixed(1);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError('');

    const revId =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? `rev-${crypto.randomUUID()}`
        : `rev-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;

    try {
      // RLS requires verified=false for public anonymous inserts; review renders immediately across all visitors
      const inserted = await AuraSupabase.insertReview({
        id: revId,
        name: name.trim(),
        city: city.trim() || 'ঢাকা, বাংলাদেশ',
        watchModel: watchModel || watches[0]?.title || 'Aura Sapphire Chronograph',
        rating,
        comment: comment.trim(),
        date: 'এইমাত্র',
        verified: false,
      });

      onReviewAdded(inserted);
      setIsModalOpen(false);
      setName('');
      setCity('');
      setComment('');
      setRating(5);
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'রিভিউ সেভ করতে সমস্যা হয়েছে।';
      console.error('Review submission error:', msg, err);
      setSubmitError(`রিভিউ প্রকাশ করা যায়নি (${msg})। অনুগ্রহ করে আবার চেষ্টা করুন।`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reviews-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header & Average Rating Summary */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-1.5"
            style={{ color: 'var(--theme-accent)' }}
          >
            <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
            <span>গ্রাহক মতামত · Live Customer Reviews</span>
          </div>
          <h2
            className="text-2xl sm:text-3xl font-extrabold font-['Outfit',sans-serif]"
            style={{ color: 'var(--theme-text)' }}
          >
            গ্রাহকদের বাস্তব রিভিউ ও রেটিং
          </h2>
          <p
            className="text-xs sm:text-sm mt-1"
            style={{ color: 'var(--theme-text-muted)' }}
          >
            সারা বাংলাদেশ থেকে ক্যাশ অন ডেলিভারিতে অরা টাইমপিস সংগ্রহ করা ক্রেতাদের সরাসরি প্রকাশিত মতামত।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <div
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border"
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <div className="border-l pl-2.5" style={{ borderColor: 'var(--theme-border)' }}>
              <span
                className="text-sm font-extrabold tabular-nums"
                style={{ color: 'var(--theme-text)' }}
              >
                {averageRating}
              </span>
              <span className="text-[10px] block" style={{ color: 'var(--theme-text-muted)' }}>
                / ৫.০ গড় রেটিং ({reviews.length})
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSubmitError('');
              setIsModalOpen(true);
            }}
            className="aura-btn-primary flex items-center gap-2 px-4 py-3 font-bold rounded-xl text-xs active:scale-95"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>রিভিউ দিন</span>
          </button>
        </div>
      </div>

      {/* 3-Column Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="aura-card aura-card-hover flex flex-col justify-between p-6 rounded-2xl"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < rev.rating ? 'fill-current text-amber-400' : 'opacity-25'
                      }`}
                    />
                  ))}
                </div>

                {rev.verified ? (
                  <span className="aura-status-verified inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    <ShieldCheck className="w-3 h-3" />
                    <span>ভেরিফাইড ক্রেতা</span>
                  </span>
                ) : (
                  <span
                    className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: 'var(--theme-accent-10)',
                      borderColor: 'var(--theme-accent-20)',
                      color: 'var(--theme-accent)',
                    }}
                  >
                    <span>গ্রাহক রিভিউ</span>
                  </span>
                )}
              </div>

              <div
                className="text-[11px] font-bold uppercase tracking-wider mb-2"
                style={{ color: 'var(--theme-accent)' }}
              >
                {rev.watchModel}
              </div>

              <p
                className="text-xs sm:text-sm leading-relaxed italic"
                style={{ color: 'var(--theme-text)' }}
              >
                "{rev.comment}"
              </p>
            </div>

            <div
              className="pt-4 mt-4 border-t flex items-center justify-between text-xs"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <div>
                <h4 className="font-bold" style={{ color: 'var(--theme-text)' }}>
                  {rev.name}
                </h4>
                <p
                  className="text-[11px] flex items-center gap-1 mt-0.5"
                  style={{ color: 'var(--theme-text-muted)' }}
                >
                  <MapPin className="w-3 h-3" style={{ color: 'var(--theme-accent)' }} />
                  <span>{rev.city}</span>
                </p>
              </div>
              <span className="text-[10px]" style={{ color: 'var(--theme-text-muted)' }}>
                {rev.date}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Leave Review Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="aura-card relative w-full max-w-lg rounded-3xl p-6 sm:p-8"
            style={{ borderColor: 'var(--theme-accent-35)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg"
              style={{ color: 'var(--theme-text-muted)' }}
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <h3
              className="text-xl font-extrabold font-['Outfit',sans-serif] mb-1"
              style={{ color: 'var(--theme-text)' }}
            >
              আপনার অভিজ্ঞতা শেয়ার করুন
            </h3>
            <p className="text-xs mb-5" style={{ color: 'var(--theme-text-muted)' }}>
              আপনার রিভিউটি সাবমিট করার সাথে সাথেই ওয়েবসাইটে লাইভ প্রকাশিত হবে।
            </p>

            {submitError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
              <div>
                <label
                  className="font-bold uppercase tracking-wider block mb-1.5"
                  style={{ color: 'var(--theme-text)' }}
                >
                  স্টার রেটিং
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 transition-colors"
                      aria-label={`${star} star rating`}
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= rating ? 'fill-current text-amber-400' : 'opacity-30'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-amber-400 ml-2">
                    ৫ এর মধ্যে {rating} স্টার
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="review-name"
                    className="font-bold uppercase tracking-wider block mb-1"
                    style={{ color: 'var(--theme-text)' }}
                  >
                    আপনার নাম
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    placeholder="যেমন: আসিফ মাহমুদ"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border focus:outline-none"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text)',
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="review-city"
                    className="font-bold uppercase tracking-wider block mb-1"
                    style={{ color: 'var(--theme-text)' }}
                  >
                    শহর বা এলাকা
                  </label>
                  <input
                    id="review-city"
                    type="text"
                    placeholder="যেমন: ধানমন্ডি, ঢাকা"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border focus:outline-none"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-text)',
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-watch-model"
                  className="font-bold uppercase tracking-wider block mb-1"
                  style={{ color: 'var(--theme-text)' }}
                >
                  কোন ঘড়িটি সংগ্রহ করেছেন?
                </label>
                <select
                  id="review-watch-model"
                  value={watchModel}
                  onChange={(e) => setWatchModel(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border focus:outline-none cursor-pointer"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                >
                  {watches.map((w) => (
                    <option
                      key={w.id}
                      value={w.title}
                      style={{
                        backgroundColor: 'var(--theme-surface)',
                        color: 'var(--theme-text)',
                      }}
                    >
                      {w.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="review-comment"
                  className="font-bold uppercase tracking-wider block mb-1"
                  style={{ color: 'var(--theme-text)' }}
                >
                  আপনার মতামত
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  required
                  placeholder="ঘড়ির মান, ডায়ালের ফিনিশিং ও ডেলিভারি অভিজ্ঞতা লিখুন..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border focus:outline-none resize-none"
                  style={{
                    backgroundColor: 'var(--theme-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text)',
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="aura-btn-primary w-full py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>প্রকাশ করা হচ্ছে...</span>
                  </>
                ) : (
                  <span>রিভিউ প্রকাশ করুন</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
