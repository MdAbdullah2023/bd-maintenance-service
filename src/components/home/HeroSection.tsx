import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MessageCircle,
  Star,
  Clock,
  Zap,
  CheckCircle2,
  Flame,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";

export const HeroSection: React.FC = () => {
  const quickCategories = [
    { title: "গিজার সার্ভিস", price: "৪০০", slug: "geyser-services", icon: "🔥", badge: "শীতের স্পেশাল" },
    { title: "ইলেকট্রিক কাজ", price: "১৫০", slug: "electrical-services", icon: "⚡" },
    { title: "প্লাম্বিং ও বাথরুম", price: "২০০", slug: "plumbing-sanitary", icon: "🚰" },
    { title: "পানির মোটর", price: "৩৫০", slug: "water-pump-repair", icon: "💧" },
    { title: "এসি সার্ভিস", price: "৫০০", slug: "ac-repair", icon: "❄️" },
    { title: "ফ্রিজ মেরামত", price: "৫০০", slug: "refrigerator-repair", icon: "🧊" },
    { title: "আইপিএস ও ব্যাটারি", price: "৩৫০", slug: "ips-ups-inverter", icon: "🔋" },
    { title: "ড্রিলিং ও ফিটিংস", price: "২০০", slug: "home-maintenance", icon: "🔨" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F0FDF4]/60 via-white/40 to-transparent pt-5 pb-10 sm:pt-8 sm:pb-16 lg:pt-12 lg:pb-20 border-b border-slate-200/70 font-bengali">
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 right-1/4 -mt-24 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 -ml-24 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Floating Live Badge */}
        <div className="flex justify-center lg:justify-start mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200/90 text-brand-navy text-xs sm:text-sm font-bold shadow-soft">
            <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-emerald" />
            </span>
            <span className="text-brand-emerald font-extrabold">রাজশাহী সিটি</span>
            <span className="text-slate-300">•</span>
            <span className="text-amber-700 flex items-center gap-1 font-bold">
              <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> শীতের গিজার ফিটিং ও হোম সার্ভিস
            </span>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Headline, Copy & High-Converting Action */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            {/* Catchy Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-[44px] font-extrabold text-brand-navy leading-tight sm:leading-[1.2] tracking-tight">
              শীতের গিজার লাগানো বা যেকোনো সমস্যায়,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 relative inline-block">
                নির্ভরযোগ্য দক্ষ মিস্ত্রি
              </span>{" "}
              এখন রাজশাহীতে হাতের নাগালে
            </h1>

            {/* Clear, Trustworthy Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              শীতের প্রস্তুতিতে গিজার ইনস্টলেশন ও মেরামত, ইলেকট্রিক ওয়্যারিং, স্যানিটারি, পানির পাম্প ও ফ্রিজ সার্ভিস। কোনো অনলাইন ফর্ম পূরণ নয় — সরাসরি কল করুন, কাজের আগেই সঠিক আনুমানিক খরচ জেনে নিন।
            </p>

            {/* Prominent Action Buttons — desktop only (mobile uses bottom dock) */}
            <div className="hidden sm:flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href={getPhoneTelUrl()}
                className="inline-flex items-center justify-center gap-2.5 py-3.5 px-6 sm:py-4 sm:px-7 rounded-2xl bg-brand-emerald hover:bg-brand-emerald-dark text-white font-extrabold text-base sm:text-lg shadow-lg hover:shadow-emeraldGlow transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ring-4 ring-emerald-100"
              >
                <Phone className="w-5 h-5 fill-white flex-shrink-0 animate-pulse" />
                <span>
                  মিস্ত্রি পেতে কল করুন:{" "}
                  <span className="font-sans font-bold text-white tracking-wide">
                    {siteConfig.phoneDisplay}
                  </span>
                </span>
              </a>

              <a
                href={getWhatsAppUrl("গিজার ও মেইনটেন্যান্স সার্ভিস")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 py-3.5 px-6 sm:py-4 sm:px-6 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-base shadow-md hover:shadow transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="w-5 h-5 fill-white flex-shrink-0" />
                <span>WhatsApp-এ কথা বলুন</span>
              </a>
            </div>

            {/* Micro Trust Indicators — desktop only */}
            <div className="hidden sm:flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 text-xs text-slate-600 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
                কোনো অগ্রিম ফি নেই
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
                কাজ শুরুর আগে নিশ্চিত খরচ
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
                রাজশাহীর সকল ওয়ার্ডে সেবা
              </span>
            </div>

            {/* Interactive Quick Service Selector Grid */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold text-brand-navy flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  আপনার কী সমস্যা? সরাসরি সার্ভিস বেছে নিন:
                </span>
                <Link
                  href="/services"
                  className="text-xs font-bold text-brand-emerald hover:underline"
                >
                  সবগুলো দেখুন →
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-left">
                {quickCategories.map((cat, idx) => (
                  <Link
                    key={idx}
                    href={`/services/${cat.slug}`}
                    className={`p-2 sm:p-2.5 rounded-xl border transition-all duration-200 shadow-xs hover:shadow-soft group flex items-center justify-between ${
                      cat.badge
                        ? "bg-amber-50/70 border-amber-300 hover:bg-amber-100/70"
                        : "bg-white hover:bg-emerald-50/80 border-slate-200/90 hover:border-emerald-300"
                    }`}
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <span className="text-base flex-shrink-0">{cat.icon}</span>
                      <div className="truncate">
                        <div className="flex items-center gap-1">
                          <span className="block text-xs font-bold text-brand-navy group-hover:text-brand-emerald transition-colors truncate">
                            {cat.title}
                          </span>
                        </div>
                        <span className="block text-[11px] text-slate-500 font-semibold font-sans">
                          ৳{cat.price} থেকে
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase with Geyser Focus */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Visual Image Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-2 border-slate-200/90 bg-white group">
                <div className="relative h-64 sm:h-80 lg:h-[390px] w-full overflow-hidden bg-slate-900">
                  <Image
                    src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1000&q=80"
                    alt="দক্ষ টেকনিশিয়ান গিজার ইনস্টলেশন ও গরম পানির পাইপলাইন ফিটিং করছেন"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 550px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out brightness-[0.95]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

                  {/* Overlaid Badges inside image (clean & never covers button) */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-brand-navy text-xs font-bold shadow-md">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>৪.৯ / ৫.০</span>
                      <span className="text-[10px] text-slate-500 font-normal hidden sm:inline">(৪৫০+ রিভিউ)</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold shadow-md">
                      <Zap className="w-3 h-3 fill-white" />
                      <span>৩০-৪৫ মিনিটে পৌঁছাবে</span>
                    </span>
                  </div>

                  {/* Overlaid Bottom Title */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-amber-500 text-white text-[11px] font-extrabold uppercase tracking-wide mb-1.5">
                      <Flame className="w-3 h-3 fill-white" /> শীতকালীন স্পেশাল গিজার সার্ভিস
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                      গিজার ফিটিং, হিটিং কয়েল ও গরম পানির পাইপলাইন মেরামত
                    </h3>
                  </div>
                </div>

                {/* Sub-strip with Direct Call Prompt — 100% CLEAN & UNOBSTRUCTED */}
                <div className="p-3.5 sm:p-4 bg-slate-50 flex items-center justify-between border-t border-slate-100 relative z-10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 text-brand-emerald flex items-center justify-center font-bold text-xs flex-shrink-0">
                      <Phone className="w-4 h-4 fill-brand-emerald" />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500 block leading-tight font-medium">
                        সরাসরি সার্ভিস হটলাইন:
                      </span>
                      <a
                        href={getPhoneTelUrl()}
                        className="text-xs sm:text-sm font-extrabold text-brand-navy hover:text-brand-emerald font-sans"
                      >
                        {siteConfig.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <a
                    href={getPhoneTelUrl()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-brand-emerald hover:bg-brand-emerald-dark text-white font-bold text-xs sm:text-sm shadow-sm active:scale-95 transition-all flex-shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5 fill-white" />
                    <span>কল দিন</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
