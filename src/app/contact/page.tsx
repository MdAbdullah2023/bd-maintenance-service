import React from "react";
import { constructMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactInfoCards } from "@/components/contact/ContactInfoCards";
import { WhatsAppDirectCard } from "@/components/contact/WhatsAppDirectCard";
import { siteConfig } from "@/lib/site-config";
import { ShieldCheck, PhoneCall } from "lucide-react";

export const metadata = constructMetadata({
  title: "যোগাযোগ ও হটলাইন সহায়তা",
  description:
    "বাড়ি বা অফিসের যে কোনো মেরামতের জন্য সরাসরি কল বা WhatsApp-এ যোগাযোগ করুন। দ্রুত নির্ভরযোগ্য টেকনিশিয়ান সমন্বয়।",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <div className="bg-white/50 backdrop-blur-sm border-b border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-bengali">
          <Breadcrumbs items={[{ label: "যোগাযোগ" }]} />

          <div className="mt-4 max-w-3xl space-y-3">
            <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
              সরাসরি যোগাযোগ
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">
              আমাদের সাথে যোগাযোগের উপায়
            </h1>
            <p className="text-sm sm:text-base text-brand-text-secondary leading-relaxed">
              কোনো জটিল অনলাইন বুকিং নেই। সাধারণ একটি ফোন কল বা WhatsApp বার্তার মাধ্যমেই আপনার কাঙ্ক্ষিত টেকনিশিয়ান বুক করুন।
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        {/* Contact Info Cards */}
        <ContactInfoCards />

        {/* Interactive WhatsApp Composer */}
        <div className="max-w-3xl mx-auto">
          <WhatsAppDirectCard />
        </div>

        {/* Trust & Transparency Note */}
        <div className="max-w-3xl mx-auto p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-brand-text-secondary text-center font-bengali space-y-1">
          <span className="font-bold text-brand-navy block">
            সরাসরি সমন্বয় মডেল সম্পর্কিত নোট:
          </span>
          <p>
            আমাদের টিম গ্রাহকের সমস্যা শুনে উপযুক্ত টেকনিশিয়ানকে দায়িত্ব প্রদান করে। টেকনিশিয়ান আপনার ঠিকানায় উপস্থিত হয়ে কাজ পর্যবেক্ষণ করে চূড়ান্ত মূল্য নিশ্চিত করবেন।
          </p>
        </div>
      </div>
    </>
  );
}
