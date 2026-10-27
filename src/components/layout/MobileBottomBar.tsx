"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";

export const MobileBottomBar: React.FC = () => {
  return (
    <aside
      aria-label="Mobile quick contact bar"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 px-3 py-2 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]"
    >
      <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
        {/* Quick Phone Call */}
        <a
          href={getPhoneTelUrl()}
          aria-label={`কল করুন: ${siteConfig.phoneDisplay}`}
          className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-brand-emerald active:bg-brand-emerald-dark text-white font-bold text-xs sm:text-sm shadow-sm transition-all active:scale-95 font-bengali ring-1 ring-emerald-300"
        >
          <Phone className="w-4 h-4 fill-white flex-shrink-0" />
          <span>সরাসরি কল দিন</span>
        </a>

        {/* Quick WhatsApp */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp-এ মেসেজ পাঠান"
          className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-[#25D366] active:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm shadow-sm transition-all active:scale-95 font-bengali ring-1 ring-green-300"
        >
          <MessageCircle className="w-4 h-4 fill-white flex-shrink-0" />
          <span>WhatsApp করুন</span>
        </a>
      </div>
    </aside>
  );
};
