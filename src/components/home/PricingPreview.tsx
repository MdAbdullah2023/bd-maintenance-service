import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowRight, Phone, MessageCircle } from "lucide-react";
import { PRICING_DISCLAIMER_BN, siteConfig } from "@/lib/site-config";
import { pricingData } from "@/data/pricing";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";

export const PricingPreview: React.FC = () => {
  const samplePricing = pricingData.slice(0, 4);

  return (
    <section className="py-10 sm:py-16 lg:py-20 bg-slate-50 border-b border-slate-200/60 font-bengali">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
            স্বচ্ছ মূল্য তালিকা
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            কাজের আগেই খরচের সহজ ধারণা
          </h2>
          <p className="text-xs sm:text-base text-brand-text-secondary">
            রাজশাহীতে কোনো অপ্রকাশিত গোপন চার্জ ছাড়াই কাজের আগেই খরচের আনুমানিক হিসাব দেখে নিন
          </p>
        </div>

        {/* Pricing Cards Grid Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 mb-8 sm:mb-10">
          {samplePricing.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 border-2 border-slate-200/80 shadow-soft flex flex-col justify-between hover:border-brand-emerald hover:-translate-y-1.5 transition-all duration-300 hover:shadow-cardHover"
            >
              <div>
                <span className="text-[11px] font-bold text-brand-emerald bg-emerald-50 px-2.5 py-0.5 rounded-full mb-2.5 inline-block">
                  {item.categoryNameBn}
                </span>
                <h3 className="font-bold text-brand-navy text-base mb-2">
                  {item.nameBn}
                </h3>
                <div className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-emerald-50/60 border border-emerald-100 text-xs mb-3">
                  <span className="text-emerald-800 font-medium block">আনুমানিক খরচ:</span>
                  <span className="font-extrabold text-brand-emerald-dark text-xl block my-0.5">
                    ৳ {item.price}
                  </span>
                  <span className="text-[11px] text-slate-500 block">
                    {item.priceType === "starting_at" ? "থেকে শুরু" : "নির্ধারিত"} ({item.unitBn})
                  </span>
                </div>
                <p className="text-xs text-brand-text-secondary line-clamp-2">
                  {item.notesBn}
                </p>
              </div>

              <div className="pt-3.5 mt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                <a
                  href={getPhoneTelUrl()}
                  className="font-bold text-brand-emerald hover:underline flex items-center gap-1 active:scale-95"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>কল দিন</span>
                </a>
                <Link
                  href="/pricing"
                  className="text-slate-500 font-semibold hover:text-brand-navy"
                >
                  বিস্তারিত →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer Banner & CTA */}
        <div className="rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-6 sm:p-8 border border-slate-200 shadow-soft flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="flex items-start gap-3 sm:gap-3.5 max-w-2xl">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-brand-emerald flex-shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed">
              <span className="font-bold text-brand-navy block mb-0.5">
                মূল্য সংক্রান্ত সতর্কতা:
              </span>
              {PRICING_DISCLAIMER_BN}
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end flex-shrink-0">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl sm:rounded-2xl bg-brand-navy hover:bg-brand-navy-light text-white text-xs sm:text-sm font-bold shadow-sm transition-colors w-full md:w-auto"
            >
              <span>সম্পূর্ণ মূল্যতালিকা দেখুন</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
