"use client";

import React, { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { ServiceItem } from "@/types/service";
import { ServiceCard } from "./ServiceCard";

interface ServiceListProps {
  services: ServiceItem[];
  showFilter?: boolean;
}

export const ServiceList: React.FC<ServiceListProps> = ({
  services,
  showFilter = true,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMode, setFilterMode] = useState<"all" | "popular">("all");

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesSearch =
        service.titleBn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.shortDescBn.toLowerCase().includes(searchQuery.toLowerCase());

      if (filterMode === "popular") {
        return matchesSearch && service.popular;
      }

      return matchesSearch;
    });
  }, [services, searchQuery, filterMode]);

  return (
    <div className="space-y-8 font-bengali">
      {/* Search and Category Filter Toolbar */}
      {showFilter && (
        <div className="bg-white p-4 sm:p-5 rounded-3xl border-2 border-slate-200/80 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="কাজের নাম লিখে খুঁজুন (যেমন: এসি, ফ্যান, গিজার, কল, মোটর)..."
              className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-emerald focus:border-brand-emerald bg-slate-50/60 font-medium"
            />
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <span className="text-xs text-brand-text-secondary hidden md:inline-flex items-center gap-1 font-medium">
              <SlidersHorizontal className="w-3.5 h-3.5" /> বাছাই করুন:
            </span>
            <button
              type="button"
              onClick={() => setFilterMode("all")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 hover:scale-[1.02] active:scale-95 ${
                filterMode === "all"
                  ? "bg-brand-emerald text-white shadow-xs"
                  : "bg-slate-100 text-brand-navy hover:bg-slate-200"
              }`}
            >
              সকল 10টি সার্ভিস
            </button>
            <button
              type="button"
              onClick={() => setFilterMode("popular")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 hover:scale-[1.02] active:scale-95 ${
                filterMode === "popular"
                  ? "bg-brand-emerald text-white shadow-xs"
                  : "bg-slate-100 text-brand-navy hover:bg-slate-200"
              }`}
            >
              জনপ্রিয় সার্ভিস
            </button>
          </div>
        </div>
      )}

      {/* Grid of Service Cards */}
      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 px-4 rounded-2xl bg-white border border-slate-200">
          <p className="text-lg font-semibold text-brand-navy mb-2">
            আপনার অনুসন্ধানের সাথে কোনো সার্ভিস মেলেনি
          </p>
          <p className="text-sm text-brand-text-secondary mb-4">
            অনুগ্রহ করে অন্য শব্দ লিখে চেষ্টা করুন অথবা আমাদের সরাসরি হটলাইনে কল করুন।
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-brand-navy rounded-lg text-xs font-semibold transition-colors"
          >
            সার্চ রিসেট করুন
          </button>
        </div>
      )}
    </div>
  );
};
