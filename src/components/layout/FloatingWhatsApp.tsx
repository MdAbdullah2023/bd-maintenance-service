"use client";

import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/site-config";

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="hidden md:flex fixed bottom-6 right-5 z-40 items-end flex-col gap-2">
      {/* Friendly Notification Bubble on Desktop */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 bg-white text-brand-navy px-3.5 py-2 rounded-xl shadow-lg border border-slate-200 text-xs font-bengali animate-fade-in">
          <span>মিস্ত্রি প্রয়োজন? WhatsApp-এ জানান</span>
          <button
            type="button"
            onClick={() => setShowTooltip(false)}
            aria-label="বিজ্ঞপ্তি বন্ধ করুন"
            className="text-slate-400 hover:text-slate-600 ml-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="সরাসরি WhatsApp-এ কথা বলুন"
        className="group relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white"></span>
        </span>
        <MessageCircle className="w-7 h-7 fill-white text-white group-hover:scale-110 transition-transform" />
      </a>
    </div>
  );
};
