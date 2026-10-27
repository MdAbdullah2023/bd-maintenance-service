import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, MessageCircle, Star } from "lucide-react";
import { ServiceItem } from "@/types/service";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Badge } from "@/components/ui/Badge";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";

interface ServiceCardProps {
  service: ServiceItem;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const whatsappUrl = getWhatsAppUrl(service.titleBn);
  const phoneUrl = getPhoneTelUrl();

  return (
    <div className="flex flex-col justify-between bg-white rounded-3xl border-2 border-slate-200/90 overflow-hidden shadow-soft hover:shadow-cardHover hover:border-brand-emerald hover:-translate-y-2 transition-all duration-300 group font-bengali">
      <div>
        {/* Card Header Image with Overlay */}
        <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-slate-100">
          <Image
            src={service.imageUrl}
            alt={service.imageAltBn}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

          {/* Floating Category Icon */}
          <div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-sm text-brand-emerald shadow-sm flex items-center justify-center">
            <ServiceIcon name={service.iconName} className="w-5 h-5" />
          </div>

          {/* Badge */}
          {service.badgeBn && (
            <div className="absolute top-3.5 right-3.5">
              <Badge variant="emerald" className="font-bold text-[11px] shadow-sm bg-white/95 text-emerald-800 border-none">
                {service.badgeBn}
              </Badge>
            </div>
          )}

          {/* Clear Price Tag on Image */}
          <div className="absolute bottom-3 left-3.5">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-brand-emerald text-white font-extrabold text-sm shadow-md">
              ৳ {service.startingPrice} {service.startingPriceUnitBn}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 pb-2">
          {/* Title */}
          <h3 className="text-xl font-bold text-brand-navy group-hover:text-brand-emerald transition-colors duration-150 mb-1.5 leading-snug">
            <Link href={`/services/${service.slug}`} className="focus:outline-none">
              {service.titleBn}
            </Link>
          </h3>

          {/* Customer Rating Indicator */}
          <div className="flex items-center gap-1.5 mb-2.5">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-slate-800 font-sans ml-1">4.9</span>
            </div>
            <span className="text-slate-300">•</span>
            <Link
              href={`/services/${service.slug}#reviews`}
              className="text-[11px] text-slate-500 hover:text-brand-emerald font-medium transition-colors"
            >
              রিভিউ ও রেটিং দিন →
            </Link>
          </div>

          {/* Short Description in Simple Words */}
          <p className="text-sm text-brand-text-secondary leading-relaxed mb-4 line-clamp-2">
            {service.shortDescBn}
          </p>
        </div>
      </div>

      {/* Ultra Simple Big Action Buttons */}
      <div className="p-5 sm:p-6 pt-0 space-y-2.5">
        <div className="grid grid-cols-2 gap-2">
          <a
            href={phoneUrl}
            className="inline-flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-brand-emerald hover:bg-brand-emerald-dark text-white text-xs sm:text-sm font-bold shadow-sm transition-all duration-150 active:scale-95 text-center"
          >
            <Phone className="w-4 h-4 fill-white flex-shrink-0 animate-pulse" />
            <span>কল দিন</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold shadow-sm transition-all duration-150 active:scale-95 text-center"
          >
            <MessageCircle className="w-4 h-4 fill-white flex-shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>

        <Link
          href={`/services/${service.slug}`}
          className="w-full text-center block text-xs font-semibold text-slate-500 hover:text-brand-emerald pt-1 underline-offset-4 hover:underline"
        >
          কাজের বিস্তারিত ও অন্যান্য তথ্য দেখুন →
        </Link>
      </div>
    </div>
  );
};
