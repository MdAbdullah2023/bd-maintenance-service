import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, Phone, Wrench } from "lucide-react";
import { getPhoneTelUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/site-config";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-4 font-bengali">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-brand-emerald flex items-center justify-center mx-auto text-2xl font-extrabold font-sans">
          404
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-brand-navy">
            পৃষ্ঠাটি খুঁজে পাওয়া যায়নি
          </h1>
          <p className="text-sm text-brand-text-secondary leading-relaxed">
            আপনি যে ঠিকানাটি খুঁজছেন তা হয়তো পরিবর্তিত হয়েছে অথবা সাময়িকভাবে অনুপলব্ধ রয়েছে।
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-emerald hover:bg-brand-emerald-dark text-white font-bold text-sm shadow-xs transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>মূল পাতায় ফিরে যান</span>
          </Link>

          <Link
            href="/services"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-brand-navy font-semibold text-sm transition-colors"
          >
            <Wrench className="w-4 h-4" />
            <span>সকল সার্ভিস দেখুন</span>
          </Link>
        </div>

        <div className="pt-4 border-t border-slate-100 text-xs text-brand-text-secondary">
          <span>জরুরি প্রয়োজনে কল করুন: </span>
          <a
            href={getPhoneTelUrl()}
            className="font-bold text-brand-emerald hover:underline"
          >
            {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
