import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Facebook,
} from "lucide-react";
import { siteConfig, PRICING_DISCLAIMER_BN } from "@/lib/site-config";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-slate-300 py-12 sm:pt-16 sm:pb-12 border-t-4 border-brand-emerald">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 pb-12 border-b border-slate-700/60 font-bengali">
          {/* Column 1: Brand Info */}
          <div className="space-y-4 max-w-lg">
            <Link href="/" className="flex items-center gap-2.5 inline-block group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-emerald to-brand-emerald-dark flex items-center justify-center text-white shadow-md">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-white tracking-tight leading-tight group-hover:text-brand-emerald-light transition-colors">
                  {siteConfig.brandName}
                </span>
                <span className="text-xs text-slate-400 font-sans">
                  Home & Office Maintenance
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed font-bengali">
              {siteConfig.brandDescriptionBn}
            </p>

            <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-300 leading-normal">
              <span className="text-brand-emerald-light font-semibold block mb-1">
                স্বচ্ছ সেবা নীতি:
              </span>
              আমরা গ্রাহক ও দক্ষ টেকনিশিয়ানদের সরাসরি সমন্বয় করি। কোনো অতিরিক্ত লুকানো চার্জ ছাড়াই আগে থেকেই খরচের ধারণা প্রদান করা হয়।
            </div>

            {/* Social Links (only working configured ones) */}
            {siteConfig.facebookPageUrl && (
              <div className="pt-2">
                <span className="text-xs text-slate-400 block mb-2 font-sans uppercase tracking-wider font-semibold">
                  কানেক্ট থাকুন
                </span>
                <a
                  href={siteConfig.facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs transition-colors border border-slate-700"
                  aria-label="ফেসবুক পেজ ভিজিট করুন"
                >
                  <Facebook className="w-4 h-4 text-[#1877F2]" />
                  <span>Facebook Page</span>
                </a>
              </div>
            )}
          </div>

          {/* Column 2: Contact & Operations */}
          <div className="space-y-4">
            <h3 className="text-white text-base font-bold mb-4 font-bengali flex items-center gap-2">
              <span className="w-1.5 h-4 bg-brand-emerald rounded-full"></span>
              সরাসরি যোগাযোগ
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={getPhoneTelUrl()}
                  className="flex items-start gap-2.5 hover:text-white group transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-emerald-light mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="text-xs text-slate-400 block">হটলাইন কল</span>
                    <span className="text-white font-medium">{siteConfig.phoneDisplay}</span>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-white group transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="text-xs text-slate-400 block">WhatsApp সাপোর্ট</span>
                    <span className="text-white font-medium">{siteConfig.whatsappDisplay}</span>
                  </div>
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-emerald-light mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-xs text-slate-400 block">সার্ভিস সময়সূচী</span>
                  <span className="text-slate-200 text-xs leading-relaxed">
                    {siteConfig.businessHoursBn}
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-emerald-light mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-xs text-slate-400 block">সার্ভিস এরিয়া</span>
                  <span className="text-slate-200 text-xs leading-relaxed">
                    রাজশাহী (সাহেব বাজার, লক্ষ্মীপুর, উপশহর, মতিহার ও সংলগ্ন এলাকা)
                  </span>
                </div>
              </li>

              {siteConfig.email && (
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-brand-emerald-light mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs text-slate-400 block">ইমেইল</span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-slate-200 text-xs hover:text-brand-emerald-light font-sans"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Pricing Disclaimer Note */}
        <div className="py-6 border-b border-slate-800 text-xs text-slate-400 font-bengali leading-relaxed">
          <p className="max-w-4xl mx-auto text-center">
            <span className="font-semibold text-slate-300">মূল্য সংক্রান্ত সতর্কতা: </span>
            {PRICING_DISCLAIMER_BN}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4 font-bengali">
          <p>
            © {currentYear} {siteConfig.brandName}। সর্বস্বত্ব সংরক্ষিত।
          </p>
          <div className="flex items-center space-x-6">
            <Link
              href="/privacy-policy"
              className="hover:text-slate-200 transition-colors underline-offset-4 hover:underline"
            >
              গোপনীয়তা নীতি (Privacy Policy)
            </Link>
            <span className="text-slate-600">|</span>
            <Link
              href="/terms"
              className="hover:text-slate-200 transition-colors underline-offset-4 hover:underline"
            >
              ব্যবহারের শর্তাবলী (Terms of Service)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
