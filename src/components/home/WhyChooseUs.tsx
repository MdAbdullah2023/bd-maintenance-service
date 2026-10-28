import React from "react";
import {
  FileText,
  PhoneCall,
  LayoutGrid,
  Users2,
  CheckCircle,
  Building2,
} from "lucide-react";

export const WhyChooseUs: React.FC = () => {
  const principles = [
    {
      icon: FileText,
      title: "স্বচ্ছ মূল্যতালিকা নীতি",
      desc: "কোনো গোপন চার্জ ছাড়া কাজের পরিধি ও সম্ভাব্য ব্যয়ের তথ্য কাজ শুরুর আগেই পরিষ্কারভাবে জানানো হয়।",
    },
    {
      icon: PhoneCall,
      title: "সরাসরি ফোন ও WhatsApp যোগাযোগ",
      desc: "জটিল অনলাইন ফর্ম বা রেজিস্ট্রেশন ছাড়াই সাধারণ এক কলেই আমাদের টিম আপনার সাথে কথা বলে ব্যবস্থা গ্রহণ করে।",
    },
    {
      icon: LayoutGrid,
      title: "10টিরও বেশি সার্ভিস ক্যাটাগরি",
      desc: "এসি, ইলেকট্রিক, গিজার, প্লাম্বিং, সোলার থেকে শুরু করে অফিস বা বাড়ির যেকোনো মেরামতে এক প্ল্যাটফর্ম থেকেই মিস্ত্রি সহায়তা।",
    },
    {
      icon: Users2,
      title: "দক্ষ টেকনিশিয়ান সমন্বয়",
      desc: "কাজের ধরন অনুযায়ী সংশ্লিষ্ট অভিজ্ঞ কারিগর নির্বাচন করে আপনার সুবিধাজনক সময়ে সেবার ব্যবস্থা করা হয়।",
    },
    {
      icon: CheckCircle,
      title: "কাজ শুরুর আগে নিশ্চিতকরণ",
      desc: "মিস্ত্রি উপস্থিত হয়ে সমস্যা পর্যবেক্ষণ করে চূড়ান্ত মূল্য ও যন্ত্রাংশের বিবরণ আপনার সাথে যাচাই করে কাজ শুরু করেন।",
    },
    {
      icon: Building2,
      title: "বাসা ও অফিস উভয়ের সাপোর্ট",
      desc: "আবাসিক ফ্ল্যাট হোক কিংবা করপোরেট অফিস বা দোকান—যেকোনো রক্ষণাবেক্ষণ কাজের জন্য সমন্বিত সাপোর্ট প্রদান।",
    },
  ];

  return (
    <section className="py-10 sm:py-16 lg:py-20 bg-transparent border-b border-slate-200/60 font-bengali">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14 space-y-2.5">
          <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
            আমাদের সেবার অঙ্গীকার
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            কেন আমাদের ওপর আস্থা রাখবেন?
          </h2>
          <p className="text-xs sm:text-base text-brand-text-secondary">
            কোনো কৃত্রিম দাবি বা অতিরঞ্জন নয়—আমরা কাজ করি সততা, স্বচ্ছতা ও নির্ভরযোগ্য সমন্বয়ের নীতিতে
          </p>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
          {principles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-4 sm:p-7 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:bg-white hover:border-emerald-200 hover:shadow-cardHover transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 text-brand-emerald flex items-center justify-center mb-3 sm:mb-4">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-brand-navy mb-1.5 sm:mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed">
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
