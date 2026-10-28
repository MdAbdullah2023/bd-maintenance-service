import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { ServiceCard } from "@/components/services/ServiceCard";

export const PopularServices: React.FC = () => {
  // Show popular services on home page
  const popularServices = servicesData.filter((s) => s.popular).slice(0, 6);

  return (
    <section className="py-10 sm:py-16 lg:py-20 bg-transparent border-b border-slate-200/60 font-bengali">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-3 sm:gap-4">
          <div className="space-y-1.5 sm:space-y-2 max-w-xl">
            <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
              সার্ভিস ক্যাটাগরি
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
              জনপ্রিয় রক্ষণাবেক্ষণ সার্ভিসসমূহ
            </h2>
            <p className="text-xs sm:text-base text-brand-text-secondary">
              রাজশাহী শহরের বাসা ও অফিসের নিত্যদিনের প্রয়োজনীয় মেরামত কাজের নির্ভরযোগ্য সেবা
            </p>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-xs sm:text-base font-bold text-brand-emerald hover:text-brand-emerald-dark transition-colors self-start md:self-auto"
          >
            <span>সকল 10টি সার্ভিস দেখুন</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {popularServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};
