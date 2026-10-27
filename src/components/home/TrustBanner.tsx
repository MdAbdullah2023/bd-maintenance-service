import React from "react";
import { Phone, MessageCircle, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";

export const TrustBanner: React.FC = () => {
  return (
    <section className="py-10 sm:py-16 bg-gradient-to-br from-brand-navy via-brand-navy-light to-brand-navy text-white font-bengali relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4 sm:space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-brand-emerald-light text-xs font-semibold border border-slate-700">
          <ShieldCheck className="w-4 h-4" />
          <span>পেশাদার মিস্ত্রি সমন্বয় সার্ভিস</span>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold max-w-2xl mx-auto leading-snug">
          রাজশাহীতে বাসা বা অফিসের মেরামত নিয়ে আর কোনো দুশ্চিন্তা নয়
        </h2>

        <p className="text-xs sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
          রাজশাহীর যেকোনো এলাকা থেকে আপনার সমস্যাটি জানাতে এখনি সরাসরি ফোন করুন অথবা WhatsApp-এ মেসেজ পাঠান। আমরা দ্রুত নির্ভরযোগ্য মিস্ত্রির ব্যবস্থা করব।
        </p>

        <div className="hidden sm:flex flex-row items-center justify-center gap-3 sm:gap-4 pt-1 sm:pt-2">
          <a
            href={getPhoneTelUrl()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-emerald hover:bg-brand-emerald-dark text-white font-bold text-sm sm:text-base shadow-md hover:shadow-emeraldGlow active:scale-95 transition-all duration-200"
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
            <span>সরাসরি কল করুন ({siteConfig.phoneDisplay})</span>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-emerald-800 border-2 border-emerald-400 font-bold text-sm sm:text-base shadow-sm active:scale-95 transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-brand-emerald fill-brand-emerald" />
            <span>WhatsApp-এ মেসেজ দিন</span>
          </a>
        </div>

        {/* Mobile helper notice (no duplicate stacked buttons) */}
        <p className="sm:hidden text-xs text-brand-emerald-light font-semibold pt-1">
          সরাসরি কথা বলতে নিচের কল বা WhatsApp বাটনে চাপ দিন
        </p>
      </div>
    </section>
  );
};
