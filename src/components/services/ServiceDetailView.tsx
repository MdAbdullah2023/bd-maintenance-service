import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  ShieldCheck,
  Clock,
  Wrench,
  MapPin,
} from "lucide-react";
import { ServiceItem } from "@/types/service";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { siteConfig, PRICING_DISCLAIMER_BN } from "@/lib/site-config";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";
import { servicesData } from "@/data/services";
import { ServiceReviewsSection } from "@/components/reviews/ServiceReviewsSection";
import { Star } from "lucide-react";

interface ServiceDetailViewProps {
  service: ServiceItem;
}

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({ service }) => {
  const whatsappUrl = getWhatsAppUrl(service.titleBn);
  const relatedServices = servicesData.filter((s) =>
    service.relatedServiceSlugs.includes(s.slug)
  );

  return (
    <article className="font-bengali pb-20">
      {/* Top Breadcrumb & Hero Banner */}
      <section className="bg-white border-b border-slate-200/80 pt-4 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "সার্ভিসসমূহ", href: "/services" },
              { label: service.titleBn },
            ]}
          />

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Headings & CTAs */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="emerald" className="font-semibold">
                  {service.titleEn}
                </Badge>
                <Badge variant="navy">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-brand-emerald" />
                    রাজশাহী সিটি সার্ভিস
                  </span>
                </Badge>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold font-sans">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>4.9</span>
                  <span className="font-bengali text-slate-500 font-normal">(গ্রাহক রেটিং)</span>
                </div>
                {service.badgeBn && (
                  <Badge variant="amber">{service.badgeBn}</Badge>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy leading-tight">
                {service.titleBn}
              </h1>

              <p className="text-base sm:text-lg text-brand-text-secondary leading-relaxed">
                {service.fullDescBn}
              </p>

              {/* Direct Conversion Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <a
                  href={getPhoneTelUrl()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-brand-emerald hover:bg-brand-emerald-dark text-white font-extrabold text-sm sm:text-base shadow-sm hover:shadow-emeraldGlow transition-all duration-200 active:scale-95 animate-pulse-subtle"
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
                  <span>মিস্ত্রি পেতে কল করুন ({siteConfig.phoneDisplay})</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm sm:text-base shadow-sm hover:shadow transition-all duration-200 active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
                  <span>WhatsApp-এ বিস্তারিত বলুন</span>
                </a>
              </div>
            </div>

            {/* Right Column: Featured Photography & Summary Card */}
            <div className="lg:col-span-5">
              <div className="group rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-card hover:shadow-cardHover transition-all duration-300">
                {/* Real Service Photography */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.imageUrl}
                    alt={service.imageAltBn}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                    <span className="font-semibold bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                      {service.titleEn}
                    </span>
                    <span className="text-emerald-300 font-medium">
                      রাজশাহী সদর ও সংলগ্ন
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-3.5 text-xs sm:text-sm">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <span className="text-slate-500 font-semibold">আনুমানিক খরচ:</span>
                    <span className="font-extrabold text-brand-emerald text-base">
                      ৳ {service.startingPrice} {service.startingPriceUnitBn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">মূল্য নির্ধারণ নীতি:</span>
                    <span className="font-bold text-brand-navy">সরেজমিনে যাচাই সাপেক্ষে</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">সার্ভিস এলাকা:</span>
                    <span className="font-semibold text-brand-navy">রাজশাহী সিটি ও সংলগ্ন</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">সমন্বয় প্রক্রিয়া:</span>
                    <span className="font-semibold text-brand-navy">সরাসরি ফোন/WhatsApp</span>
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-xs text-brand-text-secondary">
                    <span className="font-semibold text-brand-navy block mb-0.5">
                      স্বচ্ছতার প্রতিশ্রুতি:
                    </span>
                    কোনো অপ্রকাশিত গোপন চার্জ নেই। টেকনিশিয়ান পরিদর্শন শেষে চূড়ান্ত খরচ জানিয়ে আপনার সম্মতি নিয়ে কাজ করবেন।
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        {/* Section: Common Problems Addressed */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="p-2 rounded-lg bg-amber-50 text-amber-700">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-brand-navy">
                যেসব সাধারণ সমস্যার সমাধান দেওয়া হয়
              </h2>
              <p className="text-xs sm:text-sm text-brand-text-secondary">
                আপনার কি নিচের যেকোনো সমস্যাটি হচ্ছে? আমাদের টেকনিশিয়ানরা নিয়মিত এগুলো সমাধান করেন:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {service.commonProblemsBn.map((problem, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors"
              >
                <div className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  !
                </div>
                <span className="text-sm font-medium text-brand-navy leading-relaxed">
                  {problem}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Available Service Subtypes */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="p-2 rounded-lg bg-emerald-50 text-brand-emerald">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-brand-navy">
                উপলব্ধ সেবাসমূহ ও কাজের ধরন
              </h2>
              <p className="text-xs sm:text-sm text-brand-text-secondary">
                আমাদের অভিজ্ঞ টেকনিশিয়ানদের মাধ্যমে আপনি যেসব সেবা পেতে পারেন:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.serviceTypesBn.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-slate-50/60 border border-slate-200/70 hover:bg-white hover:border-emerald-300 transition-all duration-200"
              >
                <h3 className="font-bold text-base text-brand-navy mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-emerald"></span>
                  {item.titleBn}
                </h3>
                <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed mb-3">
                  {item.descriptionBn}
                </p>
                {item.estimatedCostBn && (
                  <span className="inline-block text-xs font-bold text-brand-emerald bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    আনুমানিক খরচ: {item.estimatedCostBn}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Section: Inclusions and Exclusions Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* What is Included */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-emerald-200/80 shadow-soft">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-brand-emerald" />
              <h3 className="text-lg font-bold text-brand-navy">
                সার্ভিস ফি-র অন্তর্ভুক্ত বিষয়সমূহ
              </h3>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-brand-text-secondary">
              {service.includesBn.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-emerald flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What is Excluded */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-soft">
            <div className="flex items-center gap-2 mb-4">
              <XCircle className="w-5 h-5 text-slate-400" />
              <h3 className="text-lg font-bold text-brand-navy">
                সার্ভিস ফি-র বহির্ভূত বিষয়সমূহ
              </h3>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-brand-text-secondary">
              {service.excludesBn.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section: Customer Guidance */}
        <section className="bg-emerald-50/50 rounded-2xl p-6 sm:p-8 border border-emerald-200/70">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-6 h-6 text-brand-emerald flex-shrink-0 mt-1" />
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-brand-navy">
                গ্রাহকের জন্য বিশেষ সতর্কতা ও যত্নশীল পরামর্শ
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-brand-text-secondary list-disc pl-4">
                {service.customerGuidanceBn.map((guidance, idx) => (
                  <li key={idx}>{guidance}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Official Bengali Pricing Disclaimer Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs sm:text-sm text-amber-900 leading-relaxed flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block mb-1">মূল্য সতর্কতা ও নীতি:</span>
            {PRICING_DISCLAIMER_BN}
          </div>
        </div>

        {/* Customer Reviews & Rating System for This Service */}
        <ServiceReviewsSection
          serviceSlug={service.slug}
          serviceTitleBn={service.titleBn}
        />

        {/* Section: Related Services with Images */}
        {relatedServices.length > 0 && (
          <section className="space-y-6 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-brand-navy">
                  সম্পর্কিত অন্যান্য সেবা
                </h2>
                <p className="text-xs sm:text-sm text-brand-text-secondary">
                  আপনার বাড়ি বা অফিসের সুরক্ষায় হয়তো এগুলোরও প্রয়োজন হতে পারে:
                </p>
              </div>
              <Link
                href="/services"
                className="text-xs sm:text-sm font-semibold text-brand-emerald hover:underline"
              >
                সকল সার্ভিস দেখুন →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <div
                  key={rel.id}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-soft hover:shadow-cardHover transition-all flex flex-col justify-between group"
                >
                  <div className="relative h-36 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={rel.imageUrl}
                      alt={rel.imageAltBn}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-3 text-white text-xs font-semibold">
                      {rel.titleBn}
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <p className="text-xs text-brand-text-secondary leading-relaxed line-clamp-2">
                      {rel.shortDescBn}
                    </p>
                    <Link
                      href={`/services/${rel.slug}`}
                      className="text-xs font-semibold text-brand-emerald hover:underline inline-flex items-center gap-1 pt-1"
                    >
                      বিস্তারিত দেখুন →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Contact Callout */}
        <section className="rounded-2xl bg-brand-navy text-white p-8 sm:p-10 text-center space-y-5 shadow-card">
          <h2 className="text-2xl sm:text-3xl font-extrabold max-w-xl mx-auto leading-snug">
            এই মুহূর্তে রাজশাহীতে {service.titleBn} সেবা প্রয়োজন?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            আমাদের হটলাইনে ফোন করে সরাসরি কথা বলুন অথবা WhatsApp-এ মেসেজ দিয়ে দ্রুত মিস্ত্রি নিশ্চিত করুন।
          </p>

          <div className="hidden sm:flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={getPhoneTelUrl()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-emerald hover:bg-brand-emerald-dark text-white font-bold text-base shadow-sm transition-colors"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>সরাসরি কল করুন ({siteConfig.phoneDisplay})</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-base shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp-এ লিখুন</span>
            </a>
          </div>

          {/* Mobile helper notice (no duplicate stacked buttons) */}
          <p className="sm:hidden text-xs text-brand-emerald-light font-semibold pt-1">
            মিস্ত্রি বুক করতে নিচে স্থায়ী কল বা WhatsApp বাটনে চাপ দিন
          </p>
        </section>
      </div>
    </article>
  );
};
