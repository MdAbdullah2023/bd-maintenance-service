import React from "react";
import { Check, X, Phone, MessageCircle, Info, Calendar } from "lucide-react";
import { PricingItem } from "@/types/pricing";
import { Badge } from "@/components/ui/Badge";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";

interface PricingCardProps {
  item: PricingItem;
}

export const PricingCard: React.FC<PricingCardProps> = ({ item }) => {
  const whatsappUrl = getWhatsAppUrl(item.nameBn);

  const priceLabel =
    item.price !== null
      ? item.priceType === "starting_at"
        ? `৳ ${item.price} থেকে শুরু`
        : `৳ ${item.price} (নির্ধারিত)`
      : "সরেজমিনে কোটেশন ভিত্তিক";

  return (
    <div className="bg-white rounded-3xl border-2 border-slate-200/80 p-6 shadow-soft hover:shadow-cardHover hover:border-brand-emerald hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between font-bengali">
      <div>
        {/* Category Tag & Badge */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
            {item.categoryNameBn}
          </span>
          <Badge variant="emerald" className="font-bold">
            {item.priceType === "fixed" ? "নির্ধারিত" : "শুরুর মূল্য"}
          </Badge>
        </div>

        {/* Service Name */}
        <h3 className="text-lg font-bold text-brand-navy mb-3">{item.nameBn}</h3>

        {/* Big Clear Pricing Display */}
        <div className="mb-4 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-emerald-900 font-semibold">খরচ:</span>
            <div className="text-right">
              <span className="text-2xl font-extrabold text-brand-emerald-dark">
                {priceLabel}
              </span>
              <span className="text-xs text-slate-500 block">
                {item.unitBn}
              </span>
            </div>
          </div>

          {/* Visit Fee Notice if applicable */}
          {item.visitFee !== null ? (
            <div className="mt-2 pt-2 border-t border-emerald-200/60 text-xs text-emerald-950 flex justify-between font-medium">
              <span>পরিদর্শন ফি:</span>
              <span className="font-bold">৳ {item.visitFee}</span>
            </div>
          ) : item.visitFeeNoteBn ? (
            <div className="mt-2 pt-2 border-t border-emerald-200/60 text-[11px] text-emerald-900">
              {item.visitFeeNoteBn}
            </div>
          ) : null}
        </div>

        {/* Includes & Excludes */}
        <div className="space-y-3 mb-4 text-xs">
          {item.includesBn.length > 0 && (
            <div>
              <span className="font-bold text-brand-navy block mb-1.5 flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-brand-emerald" /> অন্তর্ভুক্ত বিষয়:
              </span>
              <ul className="space-y-1 text-brand-text-secondary pl-4 list-disc">
                {item.includesBn.map((inc, i) => (
                  <li key={i}>{inc}</li>
                ))}
              </ul>
            </div>
          )}

          {item.excludesBn.length > 0 && (
            <div>
              <span className="font-bold text-brand-navy block mb-1.5 flex items-center gap-1">
                <X className="w-3.5 h-3.5 text-rose-500" /> বহির্ভূত বিষয়:
              </span>
              <ul className="space-y-1 text-slate-500 pl-4 list-disc">
                {item.excludesBn.map((exc, i) => (
                  <li key={i}>{exc}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Additional Notes */}
        <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-100 text-[11px] text-amber-950 leading-relaxed mb-4 flex items-start gap-1.5">
          <Info className="w-3.5 h-3.5 text-amber-700 flex-shrink-0 mt-0.5" />
          <span>{item.notesBn}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-2 grid grid-cols-2 gap-2">
        <a
          href={getPhoneTelUrl()}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl bg-brand-emerald hover:bg-brand-emerald-dark text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
        >
          <Phone className="w-4 h-4 fill-white" />
          <span>কল দিন</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
        >
          <MessageCircle className="w-4 h-4 fill-white" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
