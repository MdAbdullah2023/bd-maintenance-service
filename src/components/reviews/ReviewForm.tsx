"use client";

import React, { useState } from "react";
import { Star, CheckCircle, MessageCircle, Send, Sparkles, MapPin, X } from "lucide-react";
import { StarRating } from "./StarRating";
import { siteConfig } from "@/lib/site-config";
import { saveCustomerReview } from "@/lib/reviews-storage";
import { ReviewItem } from "@/types/review";
import { servicesData } from "@/data/services";

interface ReviewFormProps {
  initialServiceSlug?: string;
  onReviewSubmitted?: (newReview: ReviewItem) => void;
  onClose?: () => void;
}

export const ReviewForm: React.FC<ReviewFormProps> = ({
  initialServiceSlug,
  onReviewSubmitted,
  onClose,
}) => {
  const [rating, setRating] = useState<number>(5);
  const [customerName, setCustomerName] = useState<string>("");
  const [location, setLocation] = useState<string>("সাহেব বাজার, রাজশাহী");
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialServiceSlug || servicesData[0].slug
  );
  const [feedback, setFeedback] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [lastSubmittedReview, setLastSubmittedReview] = useState<ReviewItem | null>(null);

  const selectedService =
    servicesData.find((s) => s.slug === selectedSlug) || servicesData[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName.trim() || !feedback.trim()) {
      alert("অনুগ্রহ করে আপনার নাম এবং অভিজ্ঞতার মন্তব্য লিখুন।");
      return;
    }

    const saved = saveCustomerReview({
      serviceSlug: selectedSlug,
      serviceNameBn: selectedService.titleBn,
      customerNameBn: customerName.trim(),
      locationBn: location,
      rating,
      feedbackBn: feedback.trim(),
    });

    setLastSubmittedReview(saved);
    setIsSubmitted(true);
    if (onReviewSubmitted) {
      onReviewSubmitted(saved);
    }
  };

  const getWhatsAppShareUrl = () => {
    if (!lastSubmittedReview) return "";
    const msg = `আসসালামু আলাইকুম। আমি আপনাদের সার্ভিস গ্রহণ করে একটি ${lastSubmittedReview.rating}-স্টার রিভিউ দিয়েছি।\n\nগ্রাহক: ${lastSubmittedReview.customerNameBn} (${lastSubmittedReview.locationBn})\nসার্ভিস: ${lastSubmittedReview.serviceNameBn}\nরেটিং: ${lastSubmittedReview.rating}/5 স্টার ★\nমন্তব্য: "${lastSubmittedReview.feedbackBn}"`;
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  if (isSubmitted && lastSubmittedReview) {
    return (
      <div className="p-6 sm:p-8 rounded-3xl bg-emerald-50 border-2 border-emerald-300 text-center font-bengali space-y-4 animate-fade-in relative">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-white"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="w-14 h-14 rounded-2xl bg-brand-emerald text-white flex items-center justify-center mx-auto shadow-md">
          <CheckCircle className="w-8 h-8" />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-xl sm:text-2xl font-extrabold text-brand-navy">
            ধন্যবাদ, {lastSubmittedReview.customerNameBn}!
          </h3>
          <p className="text-sm text-brand-emerald-dark font-medium">
            আপনার {lastSubmittedReview.rating}-স্টার রেটিং ও মূল্যবান মতামত সফলভাবে যুক্ত হয়েছে।
          </p>
        </div>

        {/* Display Submitted Preview */}
        <div className="p-4 rounded-2xl bg-white border border-emerald-200 text-left space-y-2 text-xs sm:text-sm shadow-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-brand-navy">
              {lastSubmittedReview.serviceNameBn}
            </span>
            <div className="flex items-center text-amber-500 font-bold font-sans">
              {"★".repeat(lastSubmittedReview.rating)}
            </div>
          </div>
          <p className="text-slate-600 italic leading-relaxed">
            &ldquo;{lastSubmittedReview.feedbackBn}&rdquo;
          </p>
          <span className="text-[11px] text-slate-400 block font-medium">
            {lastSubmittedReview.locationBn} • {lastSubmittedReview.date}
          </span>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={getWhatsAppShareUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md transition-all active:scale-95"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>WhatsApp-এ সরাসরি শেয়ার করুন</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setFeedback("");
              if (onClose) onClose();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white text-brand-navy font-bold text-sm border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            সম্পন্ন হয়েছে
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/90 shadow-soft font-bengali space-y-5 relative"
    >
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
          aria-label="ফর্ম বন্ধ করুন"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      <div className="space-y-1">
        <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100 uppercase tracking-wide">
          আপনার অভিজ্ঞতা জানান
        </span>
        <h3 className="text-xl sm:text-2xl font-extrabold text-brand-navy">
          সার্ভিসের রেটিং ও রিভিউ দিন
        </h3>
        <p className="text-xs sm:text-sm text-brand-text-secondary">
          আমাদের টেকনিশিয়ানের কাজ ও ব্যবহারের ওপর ভিত্তি করে আপনার মূল্যবান রেটিং ও মতামত দিন
        </p>
      </div>

      {/* Interactive Star Rating Selector */}
      <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/90 space-y-2">
        <label className="text-xs sm:text-sm font-bold text-brand-navy block">
          ১. রেটিং স্টার নির্বাচন করুন (চাপ দিয়ে স্টার দিন):
        </label>
        <StarRating
          rating={rating}
          interactive={true}
          size="lg"
          showLabel={true}
          onRatingChange={(newRating) => setRating(newRating)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Customer Name */}
        <div className="space-y-1.5">
          <label className="text-xs sm:text-sm font-bold text-brand-navy">
            ২. আপনার নাম <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="যেমন: তানভীর আহমেদ"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-emerald bg-slate-50/50"
          />
        </div>

        {/* Location / Area in Rajshahi */}
        <div className="space-y-1.5">
          <label className="text-xs sm:text-sm font-bold text-brand-navy">
            ৩. আপনার এলাকা (রাজশাহী)
          </label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-emerald bg-slate-50/50"
          >
            {siteConfig.serviceAreasBn.map((area, idx) => (
              <option key={idx} value={`${area}, রাজশাহী`}>
                {area}, রাজশাহী
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Service Category */}
      <div className="space-y-1.5">
        <label className="text-xs sm:text-sm font-bold text-brand-navy">
          ৪. কোন সার্ভিসের কাজ নিয়েছিলেন?
        </label>
        <select
          value={selectedSlug}
          onChange={(e) => setSelectedSlug(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-emerald bg-slate-50/50"
        >
          {servicesData.map((svc) => (
            <option key={svc.slug} value={svc.slug}>
              {svc.titleBn}
            </option>
          ))}
        </select>
      </div>

      {/* Feedback Textarea */}
      <div className="space-y-1.5">
        <label className="text-xs sm:text-sm font-bold text-brand-navy">
          ৫. কাজের অভিজ্ঞতা ও মন্তব্য <span className="text-red-500">*</span>
        </label>
        <textarea
          required
          rows={3}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="মিস্ত্রির কাজের মান, সময়মতো আসা ও ব্যবহার কেমন ছিল? আপনার অভিজ্ঞতা লিখুন..."
          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-emerald bg-slate-50/50 resize-none"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full py-3.5 px-6 rounded-2xl bg-brand-emerald hover:bg-brand-emerald-dark text-white font-extrabold text-base shadow-md hover:shadow-emeraldGlow transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
      >
        <Send className="w-5 h-5" />
        <span>রিভিউ ও রেটিং জমা দিন</span>
      </button>
    </form>
  );
};
