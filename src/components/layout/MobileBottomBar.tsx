"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Wrench, Phone, Receipt, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export const MobileBottomBar: React.FC = () => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile App Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-t border-slate-200/80 shadow-[0_-4px_25px_rgba(0,0,0,0.06)] px-2 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] font-bengali"
    >
      <div className="max-w-md mx-auto grid grid-cols-5 items-center">
        {/* Tab 1: Home */}
        <Link
          href="/"
          className={cn(
            "flex flex-col items-center justify-center py-1 rounded-xl transition-all duration-150 active:scale-95 group",
            pathname === "/"
              ? "text-brand-emerald"
              : "text-slate-400 hover:text-brand-navy"
          )}
        >
          <div className="relative">
            <Home
              className={cn(
                "w-5 h-5 transition-transform duration-150 group-hover:scale-105",
                pathname === "/" ? "stroke-[2.5]" : "stroke-[1.8]"
              )}
            />
            {pathname === "/" && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-emerald" />
            )}
          </div>
          <span
            className={cn(
              "text-[10px] mt-1 leading-none tracking-tight",
              pathname === "/" ? "font-bold text-brand-emerald" : "font-medium text-slate-500"
            )}
          >
            হোম
          </span>
        </Link>

        {/* Tab 2: Services */}
        <Link
          href="/services"
          className={cn(
            "flex flex-col items-center justify-center py-1 rounded-xl transition-all duration-150 active:scale-95 group",
            pathname.startsWith("/services")
              ? "text-brand-emerald"
              : "text-slate-400 hover:text-brand-navy"
          )}
        >
          <div className="relative">
            <Wrench
              className={cn(
                "w-5 h-5 transition-transform duration-150 group-hover:scale-105",
                pathname.startsWith("/services") ? "stroke-[2.5]" : "stroke-[1.8]"
              )}
            />
            {pathname.startsWith("/services") && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-emerald" />
            )}
          </div>
          <span
            className={cn(
              "text-[10px] mt-1 leading-none tracking-tight",
              pathname.startsWith("/services")
                ? "font-bold text-brand-emerald"
                : "font-medium text-slate-500"
            )}
          >
            সার্ভিস
          </span>
        </Link>

        {/* Tab 3: Center Elevated Direct Call Button */}
        <div className="flex items-center justify-center">
          <a
            href={getPhoneTelUrl()}
            aria-label={`সরাসরি কল করুন: ${siteConfig.phoneDisplay}`}
            className="group relative -top-3.5 flex flex-col items-center focus:outline-none"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-emerald to-emerald-400 text-white flex items-center justify-center shadow-[0_6px_20px_rgba(13,150,104,0.4)] border-3 border-white transition-transform active:scale-90 duration-150 ring-1 ring-emerald-200/80">
              <Phone className="w-5 h-5 fill-white animate-pulse" />
            </div>
            <span className="text-[10px] font-extrabold text-brand-emerald -mt-0.5 tracking-tight">
              কল দিন
            </span>
          </a>
        </div>

        {/* Tab 4: Pricing */}
        <Link
          href="/pricing"
          className={cn(
            "flex flex-col items-center justify-center py-1 rounded-xl transition-all duration-150 active:scale-95 group",
            pathname === "/pricing"
              ? "text-brand-emerald"
              : "text-slate-400 hover:text-brand-navy"
          )}
        >
          <div className="relative">
            <Receipt
              className={cn(
                "w-5 h-5 transition-transform duration-150 group-hover:scale-105",
                pathname === "/pricing" ? "stroke-[2.5]" : "stroke-[1.8]"
              )}
            />
            {pathname === "/pricing" && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-emerald" />
            )}
          </div>
          <span
            className={cn(
              "text-[10px] mt-1 leading-none tracking-tight",
              pathname === "/pricing"
                ? "font-bold text-brand-emerald"
                : "font-medium text-slate-500"
            )}
          >
            মূল্যতালিকা
          </span>
        </Link>

        {/* Tab 5: WhatsApp Direct Chat */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp-এ মেসেজ দিন"
          className="flex flex-col items-center justify-center py-1 rounded-xl transition-all duration-150 active:scale-95 group"
        >
          <div className="relative">
            <MessageCircle className="w-5 h-5 stroke-[1.8] text-[#25D366] transition-transform duration-150 group-hover:scale-105" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#25D366] ring-2 ring-white animate-pulse" />
          </div>
          <span className="text-[10px] mt-1 leading-none tracking-tight font-medium text-slate-500 group-hover:text-[#25D366]">
            WhatsApp
          </span>
        </a>
      </div>
    </nav>
  );
};
