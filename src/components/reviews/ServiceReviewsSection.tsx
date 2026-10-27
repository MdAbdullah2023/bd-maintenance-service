"use client";

import React, { useState, useEffect } from "react";
import { Star, MessageSquarePlus, ShieldCheck, CheckCircle2, User, MapPin } from "lucide-react";
import { StarRating } from "./StarRating";
import { ReviewForm } from "./ReviewForm";
import { ReviewItem, ReviewStats } from "@/types/review";
import {
  getStoredReviews,
  getReviewsByService,
  getStatsForService,
} from "@/lib/reviews-storage";

interface ServiceReviewsSectionProps {
  serviceSlug: string;
  serviceTitleBn: string;
}

export const ServiceReviewsSection: React.FC<ServiceReviewsSectionProps> = ({
  serviceSlug,
  serviceTitleBn,
}) => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [stats, setStats] = useState<ReviewStats>({
    averageRating: 4.9,
    totalReviews: 8,
    ratingDistribution: { 5: 7, 4: 1, 3: 0, 2: 0, 1: 0 },
  });
  const [showReviewForm, setShowReviewForm] = useState<boolean>(false);

  useEffect(() => {
    const all = getStoredReviews();
    const serviceReviews = getReviewsByService(serviceSlug, all);
    // If no specific reviews exist for this service yet, fallback to general reviews so the page never looks empty
    const displayReviews = serviceReviews.length > 0 ? serviceReviews : all.slice(0, 3);
    setReviews(displayReviews);
    setStats(getStatsForService(serviceSlug, all));
  }, [serviceSlug]);

  const handleReviewSubmitted = (newReview: ReviewItem) => {
    const all = getStoredReviews();
    const serviceReviews = getReviewsByService(serviceSlug, all);
    setReviews(serviceReviews);
    setStats(getStatsForService(serviceSlug, all));
    setShowReviewForm(false);
  };

  return (
    <section id="reviews" className="mt-14 pt-10 border-t border-slate-200/80 font-bengali space-y-8 scroll-mt-24">
      {/* Section Header & Rating Stats Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Left: Overall Rating Score */}
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            {/* Modern Certified Rating Showcase */}
            <div className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-brand-navy via-[#142C4E] to-brand-navy text-white shadow-soft border border-slate-700/60 flex-shrink-0">
              <div className="flex flex-col items-center justify-center px-2 sm:px-3">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-black font-sans text-amber-400 tracking-tight leading-none">
                    {stats.averageRating}
                  </span>
                  <span className="text-xs text-slate-300 font-sans font-medium">/ 5.0</span>
                </div>
                <div className="flex items-center text-amber-400 mt-1.5 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <div className="border-l border-slate-700/80 pl-3 sm:pl-3.5 text-left pr-1">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-emerald-light uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" /> ভেরিফাইড
                </span>
                <span className="block text-xs font-bold text-white mt-0.5">
                  গ্রাহক রেটিং স্কোর
                </span>
                <span className="block text-[10px] text-slate-300 font-sans">
                  ({stats.totalReviews} টি সন্তুষ্ট রিভিউ)
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy">
                {serviceTitleBn} - গ্রাহক রিভিউ ও রেটিং
              </h2>
              <p className="text-xs sm:text-sm text-brand-text-secondary">
                রাজশাহীর সম্মানিত গ্রাহকদের সরাসরি অভিজ্ঞতা ও সন্তুষ্টির প্রতিফলন
              </p>
            </div>
          </div>

          {/* Right: Write Review Trigger Button */}
          <div className="flex-shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-emerald hover:bg-brand-emerald-dark text-white font-bold text-sm shadow-md hover:shadow-emeraldGlow transition-all duration-200 active:scale-95"
            >
              <MessageSquarePlus className="w-5 h-5" />
              <span>{showReviewForm ? "ফর্ম লুকান" : "আপনার রিভিউ ও রেটিং দিন"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Review Submission Form Dropdown */}
      {showReviewForm && (
        <div className="animate-fade-in">
          <ReviewForm
            initialServiceSlug={serviceSlug}
            onReviewSubmitted={handleReviewSubmitted}
            onClose={() => setShowReviewForm(false)}
          />
        </div>
      )}

      {/* Customer Reviews List */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-brand-navy flex items-center justify-between">
          <span>সম্মানিত গ্রাহকদের মন্তব্য ({reviews.length}টি)</span>
          <span className="text-xs text-slate-500 font-normal">সর্বশেষ আপডেট</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-soft hover:shadow-cardHover hover:border-emerald-200 transition-all space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                {/* Header: Customer Name, Area, Star */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 font-bold text-sm">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-navy text-sm">
                        {rev.customerNameBn}
                      </h4>
                      <span className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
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

                {/* Feedback Comment */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  &ldquo;{rev.feedbackBn}&rdquo;
                </p>
              </div>

              {/* Date & Service Badge */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span className="bg-slate-50 px-2 py-0.5 rounded text-slate-600 font-medium">
                  {rev.serviceNameBn}
                </span>
                <span>{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
