import React from "react";
import { Zap, ShieldCheck, UserCheck, PhoneCall, MapPin } from "lucide-react";

export const TrustHighlights: React.FC = () => {
  const highlights = [
    {
      icon: Zap,
      iconColor: "text-amber-500 bg-amber-50",
      title: "৩০-৪৫ মিনিটে রেসপন্স",
      desc: "রাজশাহীর যেকোনো ওয়ার্ড বা এলাকা থেকে ফোন করলেই দ্রুত মিস্ত্রি সমন্বয়।",
    },
    {
      icon: ShieldCheck,
      iconColor: "text-brand-emerald bg-emerald-50",
      title: "স্বচ্ছ ও ন্যায্য মূল্য",
      desc: "কোনো গোপন চার্জ নেই। কাজ শুরুর পূর্বেই সম্ভাব্য খরচ নিশ্চিত করা হয়।",
    },
    {
      icon: UserCheck,
      iconColor: "text-blue-600 bg-blue-50",
      title: "যাচাইকৃত অভিজ্ঞ মিস্ত্রি",
      desc: "প্রতিটি কাজের জন্য সংশ্লিষ্ট কাজে দক্ষ ও দায়িত্বশীল টেকনিশিয়ান প্রেরণ।",
    },
    {
      icon: PhoneCall,
      iconColor: "text-emerald-700 bg-emerald-50",
      title: "সরাসরি এক কলেই সেবা",
      desc: "জটিল অনলাইন ফর্ম পূরণ ছাড়াই ফোন বা WhatsApp-এ সরাসরি কথা বলুন।",
    },
  ];

  return (
    <section className="bg-transparent border-b border-slate-200/60 py-6 sm:py-8 font-bengali">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-white/85 hover:bg-white border border-slate-200/80 hover:border-emerald-200 transition-all duration-300 hover:shadow-soft flex items-start gap-3.5 group"
              >
                <div
                  className={`w-11 h-11 rounded-xl ${item.iconColor} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200 shadow-xs`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-brand-navy text-sm sm:text-base group-hover:text-brand-emerald transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
