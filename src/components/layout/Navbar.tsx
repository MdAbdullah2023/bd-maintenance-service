"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  ShieldCheck,
  MapPin,
  Home,
  Wrench,
  Receipt,
  Sparkles,
  Users2,
  HelpCircle,
  PhoneCall,
  Clock,
  ChevronRight,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  {
    href: "/",
    label: "হোম",
    subtitle: "মূল পাতা ও শীর্ষ সেবাসমূহ",
    icon: Home,
    color: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    href: "/services",
    label: "সার্ভিসসমূহ",
    subtitle: "১০টি প্রধান ক্যাটাগরি",
    badge: "১০টি সেবা",
    icon: Wrench,
    color: "bg-emerald-50 text-brand-emerald border-emerald-100",
  },
  {
    href: "/pricing",
    label: "মূল্যতালিকা",
    subtitle: "স্বচ্ছ ও সাশ্রয়ী চার্জের ধারণা",
    icon: Receipt,
    color: "bg-amber-50 text-amber-600 border-amber-100",
  },
  {
    href: "/how-it-works",
    label: "কাজের নিয়ম",
    subtitle: "সহজ ৪টি ধাপে মিস্ত্রি সেবা",
    icon: Sparkles,
    color: "bg-teal-50 text-teal-600 border-teal-100",
  },
  {
    href: "/about",
    label: "আমাদের সম্পর্কে",
    subtitle: "রাজশাহীতে বিশ্বস্ত সেবার অঙ্গীকার",
    icon: Users2,
    color: "bg-indigo-50 text-indigo-600 border-indigo-100",
  },
  {
    href: "/faqs",
    label: "প্রশ্নোত্তর",
    subtitle: "সাধারণ প্রশ্নের স্পষ্ট সমাধান",
    icon: HelpCircle,
    color: "bg-cyan-50 text-cyan-600 border-cyan-100",
  },
  {
    href: "/contact",
    label: "যোগাযোগ",
    subtitle: "হটলাইনে সরাসরি কথা বলুন",
    icon: PhoneCall,
    color: "bg-rose-50 text-rose-600 border-rose-100",
  },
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
        style={{ position: "sticky", top: 0 }}
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-200 border-b border-slate-200/80 bg-white",
          isScrolled ? "shadow-sm py-2 sm:py-2.5" : "py-2.5 sm:py-3"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo / Wordmark */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus:outline-none"
              aria-label={`${siteConfig.brandName} হোমপেজ`}
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-brand-navy flex items-center justify-center text-white shadow-sm border border-brand-navy/30 group-hover:scale-105 transition-transform duration-200 flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-brand-emerald-light" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-extrabold text-sm sm:text-base text-brand-navy tracking-tight leading-tight group-hover:text-brand-emerald transition-colors">
                  BD Maintenance
                </span>
                <span className="font-extrabold text-sm sm:text-base text-brand-navy tracking-tight leading-tight group-hover:text-brand-emerald transition-colors">
                  Service
                </span>
                <span className="text-[10px] sm:text-[11px] text-brand-emerald font-bold tracking-normal font-bengali mt-0.5">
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
                      "px-3 py-2 text-sm font-semibold rounded-xl transition-colors duration-150",
                      isActive
                        ? "text-brand-emerald bg-brand-emerald-surface font-bold shadow-xs"
                        : "text-brand-navy hover:text-brand-emerald hover:bg-slate-50"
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
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-bold text-emerald-900 bg-[#E7F6F1] hover:bg-[#d8f0e8] hover:scale-[1.02] active:scale-95 rounded-2xl transition-all duration-200 border border-emerald-300/80 shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-brand-emerald fill-brand-emerald" />
                <span className="font-bengali font-bold">WhatsApp</span>
              </a>

              {/* Direct Phone Call Button With Clear Big Label */}
              <a
                href={getPhoneTelUrl()}
                aria-label={`কল করুন: ${siteConfig.phoneDisplay}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-brand-emerald hover:bg-brand-emerald-dark hover:scale-[1.02] active:scale-95 rounded-2xl shadow-sm hover:shadow-emeraldGlow transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span className="font-bengali">মিস্ত্রি ডাকতে কল করুন</span>
              </a>
            </div>

            {/* Mobile Fast Call & Hamburger */}
            <div className="flex sm:hidden items-center gap-2">
              <a
                href={getPhoneTelUrl()}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-brand-emerald active:bg-brand-emerald-dark text-white text-xs font-bold font-bengali shadow-xs transition-transform active:scale-95 whitespace-nowrap"
                aria-label="সরাসরি কল করুন"
              >
                <Phone className="w-3.5 h-3.5 fill-white shrink-0" />
                <span className="whitespace-nowrap">কল দিন</span>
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
          <div className="lg:hidden absolute inset-x-0 top-full bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-2xl transition-all duration-200 z-50 animate-fade-in max-h-[calc(100vh-70px)] overflow-y-auto">
            <div className="px-4 py-4 space-y-2 font-bengali">
              {/* Drawer Sub-Header */}
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 px-1">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  মেনু নেভিগেশন
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-brand-emerald bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />
                  রাজশাহী সিটি
                </span>
              </div>

              {/* Rich Menu Links */}
              <div className="space-y-1.5 pt-1">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "group flex items-center justify-between p-2.5 sm:p-3 rounded-2xl border transition-all duration-200 active:scale-[0.99]",
                        isActive
                          ? "bg-emerald-50/90 border-emerald-200/90 shadow-xs"
                          : "bg-white/80 hover:bg-white active:bg-slate-50 border-slate-200/60 shadow-xs"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 border shadow-xs transition-transform duration-200 group-hover:scale-105",
                            link.color
                          )}
                        >
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="flex flex-col text-left">
                          <span
                            className={cn(
                              "text-sm font-bold leading-tight",
                              isActive
                                ? "text-brand-emerald"
                                : "text-brand-navy group-hover:text-brand-emerald transition-colors"
                            )}
                          >
                            {link.label}
                          </span>
                          <span className="text-[11px] text-slate-400 leading-tight mt-0.5">
                            {link.subtitle}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {link.badge && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200/60">
                            {link.badge}
                          </span>
                        )}
                        <ChevronRight
                          className={cn(
                            "w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5",
                            isActive ? "text-brand-emerald" : "text-slate-300 group-hover:text-brand-navy"
                          )}
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Service Info Strip */}
              <div className="mt-3 p-3 rounded-2xl bg-slate-50/90 border border-slate-200/70 flex items-center justify-between text-xs text-brand-text-secondary">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-brand-emerald flex items-center justify-center flex-shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-brand-navy text-[11px]">সার্ভিস সময়</span>
                    <span className="text-[10px] text-slate-500">{siteConfig.businessHoursBn}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-brand-emerald bg-white px-2 py-1 rounded-xl border border-slate-200/80 shadow-xs">
                  <MapPin className="w-3 h-3 text-brand-emerald" />
                  <span>সদর ও সংলগ্ন</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
