"use client";

import React, { useState, useEffect } from "react";
import { Star, MessageSquarePlus, ShieldCheck, CheckCircle2, User, MapPin } from "lucide-react";
import { StarRating } from "@/components/reviews/StarRating";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { ReviewItem, ReviewStats } from "@/types/review";
import { calculateReviewStats } from "@/data/reviews";
import { getStoredReviews } from "@/lib/reviews-storage";

export const CustomerReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [stats, setStats] = useState<ReviewStats>({
    averageRating: 4.9,
    totalReviews: 8,
    ratingDistribution: { 5: 7, 4: 1, 3: 0, 2: 0, 1: 0 },
  });
  const [showReviewForm, setShowReviewForm] = useState<boolean>(false);

  useEffect(() => {
    // Load stored reviews
    try {
      const raw = localStorage.getItem("rajshahi_maintenance_reviews_v1");
      const userReviews: ReviewItem[] = raw ? JSON.parse(raw) : [];
      const combined = [...userReviews, ...getStoredReviews()];
      // Deduplicate by ID
      const unique = Array.from(new Map(combined.map((item) => [item.id, item])).values());
      setReviews(unique);
      setStats(calculateReviewStats(unique));
    } catch {
      setReviews(getStoredReviews());
    }
  }, []);

  const handleReviewSubmitted = (newReview: ReviewItem) => {
    setReviews((prev) => [newReview, ...prev]);
    setStats((prev) => ({
      ...prev,
      totalReviews: prev.totalReviews + 1,
    }));
    setShowReviewForm(false);
  };

  return (
    <section id="reviews" className="py-10 sm:py-16 lg:py-20 bg-transparent border-b border-slate-200/60 font-bengali scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 sm:mb-12">
          <div className="space-y-2.5 text-center md:text-left max-w-2xl">
            <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
              গ্রাহকদের অভিজ্ঞতা ও রেটিং
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
              রাজশাহীর সম্মানিত গ্রাহকদের মতামত
            </h2>
            <p className="text-xs sm:text-base text-brand-text-secondary">
              আমাদের মিস্ত্রিদের সেবা নিয়ে বিভিন্ন এলাকার সম্মানিত গ্রাহকদের সরাসরি রিভিউ ও রেটিং
            </p>
          </div>

          {/* Overall Rating & Review Button */}
          <div className="flex items-center gap-4 flex-shrink-0 w-full sm:w-auto justify-between sm:justify-end">
            <div className="text-right">
              <div className="flex items-center gap-1.5 justify-end">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />
                <span className="text-xl sm:text-2xl font-extrabold text-brand-navy font-sans">
                  {stats.averageRating}
                </span>
                <span className="text-xs text-slate-400">/ 5.0</span>
              </div>
              <span className="text-[11px] sm:text-xs text-slate-500 font-semibold block">
                গড় রেটিং ({stats.totalReviews} টি)
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3.5 rounded-xl sm:rounded-2xl bg-brand-emerald hover:bg-brand-emerald-dark text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-emeraldGlow transition-all duration-200 active:scale-95"
            >
              <MessageSquarePlus className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>{showReviewForm ? "লুকান" : "রিভিউ দিন"}</span>
            </button>
          </div>
        </div>

        {/* Review Form Dropdown */}
        {showReviewForm && (
          <div className="mb-8 sm:mb-10 animate-fade-in">
            <ReviewForm
              onReviewSubmitted={handleReviewSubmitted}
              onClose={() => setShowReviewForm(false)}
            />
          </div>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {reviews.slice(0, 6).map((rev) => (
            <div
              key={rev.id}
              className="bg-[#F8FAFC] rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 shadow-soft hover:shadow-cardHover hover:border-emerald-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3.5">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 text-brand-emerald flex items-center justify-center font-bold text-sm border border-emerald-100">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-navy text-sm sm:text-base">
                        {rev.customerNameBn}
                      </h4>
                      <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                        <MapPin className="w-3 h-3 text-brand-emerald" />
                        {rev.locationBn}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end">
                    <StarRating rating={rev.rating} size="sm" />
                    {rev.verified && (
                      <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-0.5 mt-0.5">
                        <CheckCircle2 className="w-2.5 h-2.5 text-brand-emerald" /> ভেরিফাইড
                      </span>
                    )}
                  </div>
                </div>

                {/* Service Tag */}
                <div className="inline-block px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-brand-emerald">
                  {rev.serviceNameBn}
                </div>

                {/* Feedback Comment */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  &ldquo;{rev.feedbackBn}&rdquo;
                </p>
              </div>

              {/* Date */}
              <div className="pt-3 mt-3 border-t border-slate-200/60 text-[11px] text-slate-400">
                <span>রিভিউ প্রদানের তারিখ: {rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
