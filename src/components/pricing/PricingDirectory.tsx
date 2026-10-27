"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  AlertCircle,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
  Phone,
  MessageCircle,
} from "lucide-react";
import { PricingItem } from "@/types/pricing";
import { PricingCard } from "./PricingCard";
import { PRICING_DISCLAIMER_BN, siteConfig } from "@/lib/site-config";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";

interface PricingDirectoryProps {
  items: PricingItem[];
}

const CATEGORIES = [
  { id: "all", nameBn: "সকল ক্যাটাগরি" },
  { id: "ac", nameBn: "এসি সার্ভিস" },
  { id: "geyser", nameBn: "গিজার" },
  { id: "electrical", nameBn: "ইলেকট্রিক" },
  { id: "plumbing", nameBn: "প্লাম্বিং ও বাথরুম" },
  { id: "pump", nameBn: "পানির মোটর" },
  { id: "ips", nameBn: "আইপিএস" },
  { id: "solar", nameBn: "সোলার" },
  { id: "refrigerator", nameBn: "ফ্রিজ" },
  { id: "washing-machine", nameBn: "ওয়াশিং মেশিন" },
  { id: "maintenance", nameBn: "ড্রিলিং ও ফিটিংস" },
];

export const PricingDirectory: React.FC<PricingDirectoryProps> = ({ items }) => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Category filter
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchesName = item.nameBn.toLowerCase().includes(query);
        const matchesCat = item.categoryNameBn.toLowerCase().includes(query);
        return matchesName || matchesCat;
      }

      return true;
    });
  }, [items, selectedCategory, searchQuery]);

  return (
    <div className="font-bengali space-y-8">
      {/* Super Easy Help Banner for Non-Tech Users */}
      <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-emerald text-white flex items-center justify-center flex-shrink-0">
            <Phone className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="font-bold text-base text-brand-navy">
              খরচ বুঝতে সমস্যা হচ্ছে?
            </h4>
            <p className="text-xs sm:text-sm text-brand-text-secondary">
              কোনো চিন্তা নেই! সরাসরি আমাদের ফোন দিন, আমরা সহজে আপনার কাজের আনুমানিক খরচ বুঝিয়ে দেব।
            </p>
          </div>
        </div>

        <a
          href={getPhoneTelUrl()}
          className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-brand-emerald hover:bg-brand-emerald-dark text-white font-bold text-xs sm:text-sm shadow-sm hover:shadow-emeraldGlow active:scale-95 transition-all duration-300 w-auto flex-shrink-0"
        >
          <Phone className="w-4 h-4 fill-white" />
          <span>সরাসরি কল দিন ({siteConfig.phoneDisplay})</span>
        </a>
      </div>

      {/* Official Bengali Pricing Disclaimer Notice Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-950 flex items-start gap-3 shadow-xs">
        <ShieldCheck className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-sm sm:text-base text-amber-900">
            কাজের মূল্য সম্পর্কিত জরুরি কথা:
          </h4>
          <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
            {PRICING_DISCLAIMER_BN}
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-4">
        {/* Simple Search Box */}
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="কাজের নাম লিখে খুঁজুন (যেমন: ফ্যান, কল, এসি, মোটর, সুইচ)..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-emerald bg-slate-50/60"
          />
        </div>

        {/* Category Pills */}
        <div className="pt-2 border-t border-slate-100 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs text-brand-text-secondary whitespace-nowrap font-medium flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> ক্যাটাগরি:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 hover:scale-[1.02] active:scale-95 ${
                selectedCategory === cat.id
                  ? "bg-brand-emerald text-white shadow-xs"
                  : "bg-slate-100 text-brand-navy hover:bg-slate-200"
              }`}
            >
              {cat.nameBn}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing Items Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <PricingCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 max-w-md mx-auto space-y-3">
          <p className="font-bold text-brand-navy">এই নামে কোনো সার্ভিস পাওয়া যায়নি</p>
          <p className="text-xs text-brand-text-secondary">
            সরাসরি কল করে আপনার সমস্যার কথা জানান, আমরা সাহায্য করব।
          </p>
          <a
            href={getPhoneTelUrl()}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-emerald text-white text-xs font-bold rounded-xl"
          >
            <Phone className="w-4 h-4 fill-white" />
            <span>সরাসরি কল দিন</span>
          </a>
        </div>
      )}
    </div>
  );
};
