import React from "react";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TrustBanner } from "@/components/home/TrustBanner";
import {
  ShieldCheck,
  Target,
  HeartHandshake,
  Wrench,
  CheckCircle2,
  FileText,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata = constructMetadata({
  title: "আমাদের পরিচিতি ও সেবার লক্ষ্য",
  description:
    "রাজশাহীতে বাসা ও অফিসের জন্য নির্ভরযোগ্য মিস্ত্রি খোঁজার ভোগান্তি দূরীকরণে আমাদের উদ্যোগ ও মূল্য স্বচ্ছতা নীতি।",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <div className="bg-white border-b border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-bengali">
          <Breadcrumbs items={[{ label: "আমাদের সম্পর্কে" }]} />

          <div className="mt-4 max-w-3xl space-y-3">
            <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
              আমাদের উদ্যোগ
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">
              বিশ্বস্ত মিস্ত্রি ও স্বচ্ছ সেবার নিশ্চয়তা
            </h1>
            <p className="text-sm sm:text-base text-brand-text-secondary leading-relaxed">
              রাজশাহীতে বাসাবাড়ি বা অফিসে টেকনিশিয়ান খুঁজতে গিয়ে গ্রাহকদের যে ধরনের অনিশ্চয়তা ও অতিরিক্ত খরচের মুখে পড়তে হয়, তা দূর করাই আমাদের লক্ষ্য।
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 font-bengali space-y-12">
        {/* The Problem We Solve */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-soft space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-brand-navy">
              আমরা যে সমস্যার বাস্তব সমাধান দিচ্ছি
            </h2>
          </div>
          <p className="text-sm sm:text-base text-brand-text-secondary leading-relaxed">
            রাজশাহী শহরে এসি মেরামত ও ফিটিং, গিজার সার্ভিস, ইলেকট্রিক্যাল ফল্ট, স্যানিটারি লিকেজ কিংবা পানির মোটরের মতো জরুরি প্রয়োজনে তাৎক্ষণিকভাবে দক্ষ ও সৎ মিস্ত্রি পাওয়া একটি বড় চ্যালেঞ্জ। অধিকাংশ ক্ষেত্রে গ্রাহকরা জানেন না কাজের সঠিক ও যৌক্তিক চার্জ কত হওয়া উচিত। ফলে কাজের শেষে অনাকাঙ্ক্ষিত দরদামের বিতর্ক ও অসন্তোষের সৃষ্টি হয়।
          </p>
          <p className="text-sm sm:text-base text-brand-text-secondary leading-relaxed">
            {siteConfig.brandName} এই সমস্যার সমাধান করে একটি স্বচ্ছ প্ল্যাটফর্মের মাধ্যমে। আমরা প্রতিটি সেবার পরিধি আগে থেকেই ব্যাখ্যা করি এবং গ্রাহকের সাথে দক্ষ টেকনিশিয়ানদের সরাসরি সমন্বয় ঘটিয়ে একটি বিশ্বস্ত সেবার পরিবেশ তৈরি করি।
          </p>
        </section>

        {/* Core Principles Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-soft space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-brand-emerald flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-brand-navy">
              স্বচ্ছ মূল্য নির্ধারণ
            </h3>
            <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed">
              কোনো অযৌক্তিক ফিক্সড রেটের প্রতিশ্রুতি না দিয়ে, সমস্যা পর্যবেক্ষণ করে কাজ শুরুর আগেই খরচ স্পষ্ট করা হয়।
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-soft space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-brand-emerald flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-brand-navy">
              সরাসরি মানুষের সমন্বয়
            </h3>
            <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed">
              স্বয়ংক্রিয় কৃত্রিম রোবট নয়—আমাদের টিম সরাসরি ফোনে বা WhatsApp-এ গ্রাহকের কথা শুনে উপযুক্ত মিস্ত্রি পাঠায়।
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-soft space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-brand-emerald flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-brand-navy">
              দায়িত্বশীল আচরণ
            </h3>
            <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed">
              কাজের প্রতিটি ধাপে স্বচ্ছ যোগাযোগ বজায় রাখা এবং গ্রাহকের নিরাপত্তা ও সন্তুষ্টিকে প্রাধান্য দেওয়া হয়।
            </p>
          </div>
        </section>

        {/* Service Categories Overview */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-soft space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-brand-navy flex items-center gap-2">
            <Wrench className="w-5 h-5 text-brand-emerald" />
            আমাদের সেবার পরিধি
          </h2>
          <p className="text-sm text-brand-text-secondary leading-relaxed">
            আমরা বাসা ও অফিসের জন্য 10টিরও বেশি প্রয়োজনীয় রক্ষণাবেক্ষণ সেবা সমন্বয় করে থাকি:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2 text-xs sm:text-sm">
            {[
              "এসি ইনস্টলেশন ও মেরামত",
              "গিজার ইনস্টলেশন ও মেরামত",
              "ইলেকট্রিক্যাল সার্ভিস ও ওয়্যারিং",
              "প্লাম্বিং ও স্যানিটারি সার্ভিস",
              "সোলার সিস্টেম ইনস্টলেশন ও সার্ভিস",
              "ওয়াটার পাম্প ও মোটর মেরামত",
              "আইপিএস ও ইনভার্টার সার্ভিস",
              "ওয়াশিং মেশিন মেরামত",
              "রেফ্রিজারেটর / ফ্রিজ মেরামত",
              "জেনারেল হ্যান্ডিম্যান ও ড্রিলিং",
            ].map((cat, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2 text-brand-navy font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-brand-emerald flex-shrink-0" />
                <span>{cat}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link
              href="/services"
              className="text-sm font-bold text-brand-emerald hover:underline inline-flex items-center gap-1"
            >
              সকল সার্ভিসের বিস্তারিত ক্যাটালগ দেখুন →
            </Link>
          </div>
        </section>
      </div>

      <TrustBanner />
    </>
  );
}
