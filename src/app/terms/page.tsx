import React from "react";
import { constructMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig, PRICING_DISCLAIMER_BN } from "@/lib/site-config";

export const metadata = constructMetadata({
  title: "ব্যবহারের শর্তাবলী (Terms of Service)",
  description: `${siteConfig.brandName} এর সেবা গ্রহণের নিয়ম ও নির্দেশিকা।`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="py-10 sm:py-14 font-bengali">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/90 backdrop-blur-sm p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-soft space-y-8">
          <Breadcrumbs items={[{ label: "শর্তাবলী" }]} />

        <div className="space-y-3 border-b border-slate-200 pb-6">
          <h1 className="text-3xl font-extrabold text-brand-navy">
            ব্যবহারের শর্তাবলী (Terms of Service)
          </h1>
          <p className="text-sm text-brand-text-secondary">
            সর্বশেষ পরিমার্জন: 2026
          </p>
        </div>

        <div className="space-y-6 text-sm text-brand-text-secondary leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-brand-navy">1. সেবার প্রকৃতি ও সমন্বয় ভূমিকা</h2>
            <p>
              {siteConfig.brandName} একটি স্বাধীন সেবা সমন্বয়কারী প্ল্যাটফর্ম। আমরা গ্রাহকদের প্রয়োজনের প্রেক্ষিতে উপযুক্ত ও অভিজ্ঞ পেশাদার টেকনিশিয়ানদের সাথে সংযোগ স্থাপন করে দিই।
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-brand-navy">2. খরচ ও মূল্য নির্ধারণ নীতি</h2>
            <p>
              ওয়েবসাইটে বা ফোনে প্রাথমিকভাবে প্রদত্ত মূল্য কেবল ধারণামূলক প্রাক্কলন। {PRICING_DISCLAIMER_BN} কাজ শুরুর পূর্বে মিস্ত্রি সরাসরি সমস্যা নিরীক্ষা করে গ্রাহকের সাথে আলোচনা করে চূড়ান্ত মূল্য নির্ধারণ করবেন।
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-brand-navy">3. অতিরিক্ত যন্ত্রাংশ ও মালামাল</h2>
            <p>
              কাজের জন্য প্রয়োজনীয় যেকোনো নতুন খুচরা যন্ত্রাংশ বা হার্ডওয়্যার সামগ্রী (যেমন: তার, কপার পাইপ, গ্যাস, সিল, কয়েল ইত্যাদি) সার্ভিস ফির অন্তর্ভুক্ত নয়। গ্রাহক নিজ দায়িত্বে তা ক্রয় করবেন অথবা টেকনিশিয়ানকে দিয়ে ক্রয়ের পূর্বে মূল্য নির্ধারণ নিশ্চিত করবেন।
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-brand-navy">4. কাজের সমাপ্তি ও পারিশ্রমিক পরিশোধ</h2>
            <p>
              কাজ সন্তোষজনকভাবে সম্পন্ন হওয়ার পর গ্রাহক সরাসরি নির্ধারিত সার্ভিস ফি টেকনিশিয়ানকে পরিশোধ করবেন। কোনো অনিষ্পন্ন সমস্যা থাকলে তাৎক্ষণিকভাবে আমাদের হটলাইনে অবহিত করতে অনুরোধ করা হচ্ছে।
            </p>
          </section>
        </div>
      </div>
    </div>
  </div>
  );
}
