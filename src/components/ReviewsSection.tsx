import React, { useState } from 'react';
import { Star, ShieldCheck, MessageSquarePlus, X, MapPin } from 'lucide-react';
import { Review, Watch } from '../types/watch.ts';

interface ReviewsSectionProps {
  reviews: Review[];
  watches: Watch[];
  onAddReview: (newReview: Review) => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  reviews,
  watches,
  onAddReview,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [watchModel, setWatchModel] = useState(watches[0]?.title || 'Aura Sapphire Chronograph');
  const [comment, setComment] = useState('');

  const averageRating = (
    reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)
  ).toFixed(1);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      name: name.trim(),
      city: city.trim() || 'ঢাকা, বাংলাদেশ (Dhaka)',
      rating,
      date: 'এইমাত্র (Just now)',
      watchModel,
      comment: comment.trim(),
      verified: true,
    };

    onAddReview(newRev);
    setIsModalOpen(false);
    setName('');
    setCity('');
    setComment('');
    setRating(5);
  };

  return (
    <section id="reviews-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header with Average Score Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-1.5">
            <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
            <span>ভেরিফাইড বাংলাদেশি ক্রেতাদের অভিজ্ঞতা · Verified Connoisseurs</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit',sans-serif]">
            গ্রাহকদের বাস্তব রিভিউ ও রেটিং (Customer Reviews)
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            সারা বাংলাদেশ থেকে ক্যাশ অন ডেলিভারিতে প্যাকেট চেক করে অরিজিনাল অরা টাইমপিস সংগ্রহ করা ক্রেতাদের মূল্যবান প্রতিক্রিয়া।
          </p>
        </div>

        {/* Rating Banner & Leave Review Trigger */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#0c1532] border border-cyan-500/20">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <div className="border-l border-slate-700 pl-2.5">
              <span className="text-sm font-bold text-white tabular-nums">{averageRating}</span>
              <span className="text-[10px] text-slate-400 block">/ ৫.০ গড় রেটিং</span>
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider shadow-md transition-all active:scale-95"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>রিভিউ দিন (Leave Review)</span>
          </button>
        </div>
      </div>

      {/* 3-Column Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="flex flex-col justify-between p-6 rounded-2xl bg-[#091124] border border-cyan-500/15 hover:border-cyan-400/40 transition-all shadow-lg"
          >
            <div>
              {/* Stars & Verified Badge */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current text-amber-400' : 'text-slate-700'}`}
                    />
                  ))}
                </div>

                {rev.verified && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/30">
                    <ShieldCheck className="w-3 h-3 text-cyan-400" />
                    <span>ভেরিফাইড ক্রেতা (Verified Buyer)</span>
                  </span>
                )}
              </div>

              {/* Watch model cited */}
              <div className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider mb-2">
                {rev.watchModel}
              </div>

              {/* Comment text */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                "{rev.comment}"
              </p>
            </div>

            {/* Author lockup */}
            <div className="pt-4 mt-4 border-t border-cyan-500/10 flex items-center justify-between text-xs">
              <div>
                <h4 className="font-bold text-white">{rev.name}</h4>
                <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-cyan-400" />
                  <span>{rev.city}</span>
                </p>
              </div>
              <span className="text-[10px] text-slate-500">{rev.date}</span>
            </div>

          </div>
        ))}
      </div>

      {/* Leave a Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div
            className="relative w-full max-w-lg rounded-3xl bg-[#091126] border border-cyan-500/30 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-white font-['Outfit',sans-serif] mb-1">
              আপনার অভিজ্ঞতা শেয়ার করুন (Share Your Review)
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              আপনার মতামত বাংলাদেশের অন্য ঘড়িপ্রেমীদের সঠিক সিদ্ধান্ত নিতে সহায়তা করবে।
            </p>

            <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
              
              {/* Star Rating Selector */}
              <div>
                <label className="text-slate-300 font-semibold uppercase tracking-wider block mb-1.5">
                  আপনার স্টার রেটিং (Overall Rating)
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 text-slate-600 hover:text-amber-400 transition-colors"
                      aria-label={`${star} star rating`}
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= rating ? 'fill-current text-amber-400' : 'text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-amber-400 ml-2">
                    ৫ স্টারের মধ্যে {rating} স্টার
                  </span>
                </div>
              </div>

              {/* Name & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="review-name" className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">
                    আপনার নাম (Full Name)
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    placeholder="যেমন: আসিফ মাহমুদ"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label htmlFor="review-city" className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">
                    শহর বা এলাকা (City / Location)
                  </label>
                  <input
                    id="review-city"
                    type="text"
                    placeholder="যেমন: ধানমন্ডি, ঢাকা"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* Watch Model */}
              <div>
                <label htmlFor="review-watch-model" className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">
                  কোন ঘড়িটি ক্রয় করেছেন? (Purchased Model)
                </label>
                <select
                  id="review-watch-model"
                  value={watchModel}
                  onChange={(e) => setWatchModel(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
                >
                  {watches.map((w) => (
                    <option key={w.id} value={w.title} className="bg-[#0c1633] text-white">
                      {w.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Review Comment */}
              <div>
                <label htmlFor="review-comment" className="text-slate-300 font-semibold uppercase tracking-wider block mb-1">
                  আপনার রিভিউ লিখুন (Your Comments & Experience)
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  required
                  placeholder="ঘড়ির ফিনিশিং, ডায়ালের সৌন্দর্য, ডেলিভারি স্পিড ও ক্যাশ অন ডেলিভারি সার্ভিস নিয়ে আপনার মতামত লিখুন..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0c1633] border border-cyan-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
                >
                  রিভিউ প্রকাশ করুন (Submit Review)
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </section>
  );
};
