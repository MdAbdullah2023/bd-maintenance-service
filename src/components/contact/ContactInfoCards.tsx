import React from "react";
import {
  Phone,
  MessageCircle,
  Clock,
  MapPin,
  Mail,
  ShieldCheck,
  Facebook,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getWhatsAppUrl, getPhoneTelUrl } from "@/lib/whatsapp";

export const ContactInfoCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-bengali">
      {/* Phone Call Card */}
      <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/80 shadow-soft hover:shadow-cardHover transition-all flex flex-col justify-between">
        <div className="space-y-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-brand-emerald flex items-center justify-center">
            <Phone className="w-6 h-6" />
          </div>
          <span className="text-xs font-semibold text-brand-emerald block uppercase tracking-wider">
            সরাসরি টেলিফোন হটলাইন
          </span>
          <h3 className="text-xl font-bold text-brand-navy">
            {siteConfig.phoneDisplay}
          </h3>
          <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed">
            যেকোনো জরুরি মেরামত কিংবা টেকনিশিয়ান পরামর্শের জন্য আমাদের কাস্টমার সাপোর্ট টিমে কল করুন।
          </p>
        </div>

        <div className="pt-5 mt-4 border-t border-slate-100">
          <a
            href={getPhoneTelUrl()}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-emerald hover:bg-brand-emerald-dark text-white font-semibold text-sm shadow-xs transition-colors"
          >
            <Phone className="w-4 h-4 fill-white" />
            <span>সরাসরি ডায়াল করুন</span>
          </a>
        </div>
      </div>

      {/* WhatsApp Card */}
      <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/80 shadow-soft hover:shadow-cardHover transition-all flex flex-col justify-between">
        <div className="space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[#E7F6F1] text-[#25D366] flex items-center justify-center">
            <MessageCircle className="w-6 h-6 fill-[#25D366]" />
          </div>
          <span className="text-xs font-semibold text-emerald-700 block uppercase tracking-wider">
            অফিসিয়াল WhatsApp চ্যাট
          </span>
          <h3 className="text-xl font-bold text-brand-navy">
            {siteConfig.whatsappDisplay}
          </h3>
          <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed">
            সমস্যার ছবি বা ভিডিও পাঠাতে এবং টেকনিশিয়ান সমন্বয় করতে WhatsApp-এ মেসেজ দিন।
          </p>
        </div>

        <div className="pt-5 mt-4 border-t border-slate-100">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm shadow-xs transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>WhatsApp-এ মেসেজ লিখুন</span>
          </a>
        </div>
      </div>

      {/* Operating Hours & Emergency */}
      <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/80 shadow-soft space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-brand-navy flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-brand-navy">
            কার্যক্রমের সময়সূচী
          </h3>
        </div>

        <div className="space-y-2 text-xs sm:text-sm text-brand-text-secondary">
          <div className="flex justify-between py-1 border-b border-slate-100">
            <span>সাপোর্ট সময়:</span>
            <span className="font-semibold text-brand-navy">{siteConfig.businessHoursBn}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-100">
            <span>জরুরি সহায়তা:</span>
            <span className="font-semibold text-brand-navy">প্রাপ্যতা সাপেক্ষে জরুরি সমন্বয়</span>
          </div>
        </div>

        <p className="text-xs text-slate-500 pt-1">
          {siteConfig.emergencySupportBn}
        </p>
      </div>

      {/* Coverage Areas */}
      <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/80 shadow-soft space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-brand-navy flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-brand-navy">
            নিশ্চিত সার্ভিস এলাকা
          </h3>
        </div>

        <p className="text-xs text-brand-text-secondary">
          বর্তমানে আমাদের সার্ভিস শুধুমাত্র রাজশাহী সিটি কর্পোরেশন ও সংলগ্ন এলাকায় চালু রয়েছে:
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {siteConfig.serviceAreasBn.map((area, idx) => (
            <span
              key={idx}
              className="text-xs bg-slate-100 text-brand-navy px-2.5 py-1 rounded-lg border border-slate-200 font-medium"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
