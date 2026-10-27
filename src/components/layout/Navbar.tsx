"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, Menu, X, ShieldCheck, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "হোম" },
  { href: "/services", label: "সার্ভিসসমূহ" },
  { href: "/pricing", label: "মূল্যতালিকা" },
  { href: "/how-it-works", label: "কাজের নিয়ম" },
  { href: "/about", label: "আমাদের সম্পর্কে" },
  { href: "/faqs", label: "প্রশ্নোত্তর" },
  { href: "/contact", label: "যোগাযোগ" },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top Friendly Call Helper Strip (Desktop / Tablet only) */}
      <div className="hidden sm:flex bg-brand-navy text-white text-xs sm:text-sm py-1.5 px-4 font-bengali text-center border-b border-brand-navy-light items-center justify-center gap-2">
        <MapPin className="w-3.5 h-3.5 text-brand-emerald-light" />
        <span>
          রাজশাহীতে বাসা বা অফিসের যেকোনো মেরামতে সরাসরি কল করুন:{" "}
          <a
            href={getPhoneTelUrl()}
            className="font-bold text-brand-emerald-light hover:underline font-sans ml-1 text-sm tracking-wide"
          >
            {siteConfig.phoneDisplay}
          </a>
        </span>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-200 border-b relative",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-slate-200/80 py-2 sm:py-2.5"
            : "bg-white border-slate-100 py-2.5 sm:py-3"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo / Wordmark */}
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none"
              aria-label={`${siteConfig.brandName} হোমপেজ`}
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-brand-navy to-brand-navy-light flex items-center justify-center text-white shadow-sm border border-brand-navy/20 group-hover:scale-105 transition-transform duration-200 flex-shrink-0">
                <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-brand-emerald-light" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base sm:text-xl text-brand-navy tracking-tight leading-tight group-hover:text-brand-emerald transition-colors">
                  {siteConfig.brandName}
                </span>
                <span className="text-[10px] sm:text-[11px] text-brand-emerald font-semibold tracking-normal font-bengali">
                  রাজশাহী সিটি সার্ভিস
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav
              aria-label="Main Navigation"
              className="hidden lg:flex items-center space-x-1 font-bengali"
            >
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-3 py-2 text-sm font-semibold rounded-lg transition-colors duration-150",
                      isActive
                        ? "text-brand-emerald bg-brand-emerald-surface/60 font-bold"
                        : "text-brand-text hover:text-brand-navy hover:bg-slate-50"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Direct Contact CTAs */}
            <div className="hidden sm:flex items-center gap-2.5">
              {/* WhatsApp CTA */}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp-এ মেসেজ পাঠান"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-emerald-900 bg-[#E7F6F1] hover:bg-[#d8f0e8] hover:scale-[1.02] active:scale-95 rounded-xl transition-all duration-200 border border-emerald-300 shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-brand-emerald fill-brand-emerald" />
                <span className="font-bengali font-bold">WhatsApp</span>
              </a>

              {/* Direct Phone Call Button With Clear Big Label */}
              <a
                href={getPhoneTelUrl()}
                aria-label={`কল করুন: ${siteConfig.phoneDisplay}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-brand-emerald hover:bg-brand-emerald-dark hover:scale-[1.02] active:scale-95 rounded-xl shadow-sm hover:shadow-emeraldGlow transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span className="font-bengali">মিস্ত্রি ডাকতে কল করুন</span>
              </a>
            </div>

            {/* Mobile Fast Call & Hamburger */}
            <div className="flex sm:hidden items-center gap-2">
              <a
                href={getPhoneTelUrl()}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-brand-emerald active:bg-brand-emerald-dark text-white text-xs font-bold font-bengali shadow-xs transition-transform active:scale-95"
                aria-label="সরাসরি কল করুন"
              >
                <Phone className="w-3.5 h-3.5 fill-white" />
                <span>কল দিন</span>
              </a>

              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl text-brand-navy hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
                aria-label={isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {isOpen && (
          <div className="lg:hidden absolute inset-x-0 top-full bg-white border-b border-slate-200 shadow-2xl transition-all duration-200 z-50 animate-fade-in max-h-[calc(100vh-70px)] overflow-y-auto">
            <div className="px-5 pt-4 pb-8 space-y-2 font-bengali">
              {/* Quick Prompt */}
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 text-center font-medium">
                কোনো কিছু বুঝতে সমস্যা হলে সরাসরি নিচের সবুজ বাটনে চাপ দিন
              </div>

              {/* Mobile Drawer Contact Buttons */}
              <div className="pt-2 pb-2 space-y-2.5">
                <a
                  href={getPhoneTelUrl()}
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-3.5 bg-brand-emerald text-white rounded-xl font-bold shadow-md text-base"
                >
                  <Phone className="w-5 h-5 fill-white animate-pulse" />
                  <span>ফোন করুন ({siteConfig.phoneDisplay})</span>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-3.5 bg-[#25D366] text-white rounded-xl font-bold shadow-sm text-base"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>WhatsApp-এ মেসেজ দিন</span>
                </a>
              </div>

              <div className="border-t border-slate-100 pt-3 space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "block px-4 py-3 rounded-lg text-base font-semibold transition-colors",
                        isActive
                          ? "bg-brand-emerald-surface text-brand-emerald"
                          : "text-brand-navy hover:bg-slate-50"
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <p className="text-xs text-center text-brand-text-secondary pt-3">
                রাজশাহী সিটি সার্ভিস সময়: {siteConfig.businessHoursBn}
              </p>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
