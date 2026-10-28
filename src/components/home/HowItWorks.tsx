import React from "react";
import { MessageSquare, Calculator, UserCheck, ShieldCheck } from "lucide-react";

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: "01",
      icon: MessageSquare,
      title: "সমস্যা জানান",
      desc: "ফোন বা WhatsApp-এ আপনার সমস্যাটি আমাদের জানান। কোনো ফর্ম পূরণ করতে হবে না।",
    },
    {
      number: "02",
      icon: Calculator,
      title: "খরচ সম্পর্কে জানুন",
      desc: "সার্ভিসের ধরন অনুযায়ী আনুমানিক খরচ ও প্রয়োজনীয় তথ্য সহজেই জেনে নিন।",
    },
    {
      number: "03",
      icon: UserCheck,
      title: "মিস্ত্রির ব্যবস্থা করুন",
      desc: "আমরা আপনার প্রয়োজন অনুযায়ী উপযুক্ত ও দক্ষ মিস্ত্রির সঙ্গে সরাসরি যোগাযোগের ব্যবস্থা করব।",
    },
    {
      number: "04",
      icon: ShieldCheck,
      title: "মূল্য নিশ্চিত করে কাজ শুরু",
      desc: "মিস্ত্রি এসে কাজের অবস্থা যাচাই করে চূড়ান্ত মূল্য নিশ্চিত করে কাজ শুরু করবেন।",
    },
  ];

  return (
    <section className="py-10 sm:py-16 lg:py-20 bg-transparent border-b border-slate-200/60 font-bengali">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
            সহজ ও ঝঞ্ঝাটহীন নিয়ম
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            কীভাবে সেবা গ্রহণ করবেন?
          </h2>
          <p className="text-xs sm:text-base text-brand-text-secondary">
            কোনো জটিলতা ছাড়াই মাত্র 4টি সাধারণ ধাপে আমরা রাজশাহীতে দক্ষ টেকনিশিয়ান পাঠাই
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-7 border border-slate-200/80 shadow-soft hover:shadow-cardHover hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between relative group"
              >
                <div>
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between mb-3.5 sm:mb-5">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-50 text-brand-emerald flex items-center justify-center group-hover:bg-brand-emerald group-hover:text-white transition-colors duration-200">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span className="text-xl sm:text-2xl font-extrabold text-slate-300 group-hover:text-brand-emerald/40 transition-colors font-sans">
                      {step.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base sm:text-lg font-bold text-brand-navy mb-1.5 sm:mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs text-brand-emerald font-bold">
                  <span>ধাপ {step.number}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
