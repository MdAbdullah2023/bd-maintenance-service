import React from "react";
import { constructMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PricingDirectory } from "@/components/pricing/PricingDirectory";
import { pricingData } from "@/data/pricing";
import { TrustBanner } from "@/components/home/TrustBanner";
import { ShieldAlert, CheckCircle2 } from "lucide-react";

export const metadata = constructMetadata({
  title: "স্বচ্ছ মূল্যতালিকা ও সার্ভিস চার্জ নীতি",
  description:
    "এসি, গিজার, ইলেকট্রিক্যাল, প্লাম্বিং ও হোম মেইনটেন্যান্স কাজের বিস্তারিত সার্ভিস ক্যাটালগ ও খরচ নির্ধারণ নির্দেশিকা।",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      {/* Header Header */}
      <div className="bg-white border-b border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-bengali">
          <Breadcrumbs items={[{ label: "স্বচ্ছ মূল্যতালিকা" }]} />

          <div className="mt-4 max-w-3xl space-y-3">
            <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
              স্বচ্ছতা ও সততার নীতি
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">
              সার্ভিস মূল্যতালিকা ও খরচ নির্দেশিকা
            </h1>
            <p className="text-sm sm:text-base text-brand-text-secondary leading-relaxed">
              রাজশাহীর সম্মানিত গ্রাহকদের অপ্রয়োজনীয় বিভ্রান্তি বা লুকানো ফি থেকে মুক্ত রাখতে আমাদের প্রতিটি কাজের অন্তর্ভুক্ত ও বহির্ভূত বিষয়াদি এখানে স্বচ্ছভাবে উপস্থাপন করা হলো।
            </p>
          </div>
        </div>
      </div>

      {/* Directory Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <PricingDirectory items={pricingData} />
      </div>

      {/* Trust & Direct Contact Banner */}
      <TrustBanner />
    </>
  );
}
