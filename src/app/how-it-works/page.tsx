import React from "react";
import { constructMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { TrustBanner } from "@/components/home/TrustBanner";
import { AlertCircle } from "lucide-react";
import { PRICING_DISCLAIMER_BN } from "@/lib/site-config";

export const metadata = constructMetadata({
  title: "কাজের নিয়ম ও সেবা গ্রহণ প্রক্রিয়া",
  description:
    "কীভাবে আমাদের মাধ্যমে মিস্ত্রি পাবেন? মাত্র 4টি সহজ ধাপে ফোন বা WhatsApp-এ সমস্যা জানিয়ে দক্ষ টেকনিশিয়ান সমন্বয় করুন।",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <div className="bg-white border-b border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-bengali">
          <Breadcrumbs items={[{ label: "কাজের নিয়ম" }]} />

          <div className="mt-4 max-w-3xl space-y-3">
            <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
              সহজ সমাধান
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">
              মিস্ত্রি সমন্বয়ের সহজ ও নিরাপদ 4টি ধাপ
            </h1>
            <p className="text-sm sm:text-base text-brand-text-secondary leading-relaxed">
              বাসা বা অফিসের রক্ষণাবেক্ষণে কীভাবে আমরা দক্ষ মিস্ত্রি আপনার কাছে পৌঁছে দিই এবং কাজের স্বচ্ছতা নিশ্চিত করি তার বিস্তারিত রূপরেখা।
            </p>
          </div>
        </div>
      </div>

      {/* 4 Steps Section */}
      <HowItWorks />

      {/* Deep-dive Manual Coordination Explainer */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 font-bengali space-y-8">
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-soft space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold text-brand-navy">
            আমাদের সার্ভিস নীতি ও গ্রাহক সুরক্ষা
          </h2>
          <div className="space-y-4 text-sm text-brand-text-secondary leading-relaxed">
            <p>
              আমরা কোনো জটিল অনলাইন পেমেন্ট বা অপ্রয়োজনীয় অ্যাপ ছাড়া সরাসরি ফোন ও WhatsApp-এর মাধ্যমে সার্ভিস সমন্বয় করি। এতে আপনি সরাসরি মানুষের সাথে কথা বলে সমস্যার গভীরতা বোঝাতে পারেন এবং সঠিক সময়ে টেকনিশিয়ান বুক করতে পারেন।
            </p>
            <p>
              মিস্ত্রি সরেজমিনে এসে কাজের পরিধি, সম্ভাব্য সময় ও যন্ত্রাংশের মূল্য যাচাই করবেন। আপনার সম্পূর্ণ সম্মতির পরই মূল মেরামত কাজ শুরু হবে।
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 leading-relaxed flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block mb-0.5">জরুরি জ্ঞাতব্য:</span>
              {PRICING_DISCLAIMER_BN}
            </div>
          </div>
        </div>
      </div>

      <TrustBanner />
    </>
  );
}
