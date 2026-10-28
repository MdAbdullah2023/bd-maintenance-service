import React from "react";
import { constructMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/lib/site-config";

export const metadata = constructMetadata({
  title: "গোপনীয়তা নীতি (Privacy Policy)",
  description: `${siteConfig.brandName} এর গোপনীয়তা নীতি ও গ্রাহক তথ্য সুরক্ষার প্রতিশ্রুতি।`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="py-10 sm:py-14 font-bengali">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/90 backdrop-blur-sm p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-soft space-y-8">
          <Breadcrumbs items={[{ label: "গোপনীয়তা নীতি" }]} />

        <div className="space-y-3 border-b border-slate-200 pb-6">
          <h1 className="text-3xl font-extrabold text-brand-navy">
            গোপনীয়তা নীতি (Privacy Policy)
          </h1>
          <p className="text-sm text-brand-text-secondary">
            সর্বশেষ পরিমার্জন: 2026
          </p>
        </div>

        <div className="space-y-6 text-sm text-brand-text-secondary leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-brand-navy">1. ভূমিকা ও তথ্যের উদ্দেশ্য</h2>
            <p>
              {siteConfig.brandName} গ্রাহকদের ব্যক্তিগত তথ্যের গোপনীয়তাকে সর্বোচ্চ গুরুত্ব প্রদান করে। এই ওয়েবসাইটটি একটি তথ্যভিত্তিক সেবা প্ল্যাটফর্ম। আমরা কোনো অনলাইন রেজিস্ট্রেশন বা পাসওয়ার্ড সংরক্ষিত একাউন্ট তৈরি করি না।
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-brand-navy">2. কোন তথ্য সংগ্রহ করা হয়</h2>
            <p>
              আপনি যখন আমাদের ফোন হটলাইনে কল করেন কিংবা WhatsApp-এ বার্তা প্রেরণ করেন, তখন সেবা প্রদানের উদ্দেশ্যে আপনার নাম, ফোন নম্বর, সমস্যাগ্রস্ত যন্ত্রের বিবরণ এবং আপনার ঠিকানা সাময়িকভাবে নেওয়া হয়ে থাকে।
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-brand-navy">3. তথ্যের ব্যবহার</h2>
            <p>
              সংগৃহীত তথ্য কেবল উপযুক্ত মিস্ত্রি বা টেকনিশিয়ানের সাথে আপনার সরাসরি যোগাযোগের ব্যবস্থা করা এবং সার্ভিসের ফলোআপ গ্রহণের উদ্দেশ্যে ব্যবহার করা হয়। আমরা কখনোই আপনার ব্যক্তিগত তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রয় বা প্রচারণামূলক উদ্দেশ্যে শেয়ার করি না।
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-brand-navy">4. টেকনিশিয়ানের সাথে তথ্য বিনিময়</h2>
            <p>
              আপনার সম্মতি সাপেক্ষে আপনার ঠিকানায় মিস্ত্রি প্রেরণের সুবিধার্থে কেবল সংশ্লিষ্ট টেকনিশিয়ানের নিকট আপনার নাম, মোবাইল নম্বর ও অবস্থান শেয়ার করা হয় যাতে তিনি সরাসরি আপনার সাথে যোগাযোগ করে সেবা প্রদান করতে পারেন।
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-brand-navy">5. যোগাযোগ</h2>
            <p>
              গোপনীয়তা নীতি সম্পর্কে যেকোনো জিজ্ঞাসার জন্য আমাদের ফোন হটলাইনে ({siteConfig.phoneDisplay}) অথবা ইমেইলে যোগাযোগ করতে পারেন।
            </p>
          </section>
        </div>
      </div>
    </div>
  </div>
  );
}
