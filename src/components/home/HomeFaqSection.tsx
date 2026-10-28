import React from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import { faqsData } from "@/data/faqs";
import { Accordion } from "@/components/ui/Accordion";

export const HomeFaqSection: React.FC = () => {
  const previewFaqs = faqsData.slice(0, 5).map((f) => ({
    id: f.id,
    title: f.questionBn,
    content: f.answerBn,
  }));

  return (
    <section className="py-16 lg:py-20 bg-transparent border-b border-slate-200/60 font-bengali">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
            সাধারণ জিজ্ঞাসা
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
            সচরাচর জিজ্ঞাসিত প্রশ্নসমূহ
          </h2>
          <p className="text-sm sm:text-base text-brand-text-secondary">
            আমাদের সেবা ও মিস্ত্রি সমন্বয় প্রক্রিয়া সম্পর্কে গুরুত্বপূর্ণ তথ্যাবলী
          </p>
        </div>

        <Accordion items={previewFaqs} />

        <div className="mt-8 text-center">
          <Link
            href="/faqs"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-emerald hover:text-brand-emerald-dark transition-colors"
          >
            <span>সকল প্রশ্নোত্তর দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
