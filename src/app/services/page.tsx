import React from "react";
import { constructMetadata } from "@/lib/seo";
import { servicesData } from "@/data/services";
import { ServiceList } from "@/components/services/ServiceList";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TrustBanner } from "@/components/home/TrustBanner";
import { ShieldCheck } from "lucide-react";
import { PRICING_DISCLAIMER_BN } from "@/lib/site-config";

export const metadata = constructMetadata({
  title: "সকল সার্ভিস ডিরেক্টরি",
  description:
    "এসি, গিজার, ইলেকট্রিক, প্লাম্বিং, সোলার, পানির মোটর, আইপিএস, ওয়াশিং মেশিন ও রেফ্রিজারেটর মেরামতের সম্পূর্ণ সেবা তালিকা।",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <div className="bg-white border-b border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-bengali">
          <Breadcrumbs items={[{ label: "সকল সার্ভিসসমূহ" }]} />

          <div className="mt-4 max-w-3xl space-y-3">
            <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
              সার্ভিস ক্যাটালগ
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">
              রাজশাহীতে বাড়ি ও অফিসের সকল মেইনটেন্যান্স সার্ভিস
            </h1>
            <p className="text-sm sm:text-base text-brand-text-secondary leading-relaxed">
              রাজশাহী শহরের বাসা বা অফিসের জন্য প্রয়োজনীয় কাজের ধরন নির্বাচন করে বিস্তারিত জানুন। প্রতিটি সার্ভিসে স্বচ্ছ মূল্য নীতি ও দক্ষ টেকনিশিয়ান সমন্বয় নিশ্চিত করা হয়।
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Transparent Pricing Disclaimer Pill */}
        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs sm:text-sm text-amber-900 flex items-start gap-3 font-bengali">
          <ShieldCheck className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block mb-0.5">মূল্য নির্ধারণ নীতি:</span>
            {PRICING_DISCLAIMER_BN}
          </div>
        </div>

        {/* Live Filterable Service List */}
        <ServiceList services={servicesData} showFilter={true} />
      </div>

      {/* Direct Contact Banner */}
      <TrustBanner />
    </>
  );
}
