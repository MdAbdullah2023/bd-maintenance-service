import React from "react";
import { constructMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Accordion } from "@/components/ui/Accordion";
import { faqsData } from "@/data/faqs";
import { TrustBanner } from "@/components/home/TrustBanner";

export const metadata = constructMetadata({
  title: "সাধারণ জিজ্ঞাসা ও প্রশ্নোত্তর (FAQs)",
  description:
    "মিস্ত্রি সমন্বয়, সার্ভিস খরচ, যন্ত্রাংশ মূল্য, সার্ভিস এরিয়া এবং জরুরি সেবা সম্পর্কিত সকল প্রয়োজনীয় প্রশ্নের উত্তর।",
  path: "/faqs",
});

export default function FaqsPage() {
  const accordionItems = faqsData.map((f) => ({
    id: f.id,
    title: f.questionBn,
    content: f.answerBn,
  }));

  return (
    <>
      <div className="bg-white border-b border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-bengali">
          <Breadcrumbs items={[{ label: "সাধারণ প্রশ্নোত্তর" }]} />

          <div className="mt-4 max-w-3xl space-y-3">
            <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
              সহায়তা কেন্দ্র
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">
              সচরাচর জিজ্ঞাসিত প্রশ্ন ও উত্তর
            </h1>
            <p className="text-sm sm:text-base text-brand-text-secondary leading-relaxed">
              আমাদের সার্ভিস গ্রহণ করার পূর্বে যেকোনো স্পষ্টতা বা তথ্যের জন্য নিচের প্রশ্নোত্তরগুলো পড়ে দেখতে পারেন।
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 font-bengali">
        <Accordion items={accordionItems} />
      </div>

      <TrustBanner />
    </>
  );
}
