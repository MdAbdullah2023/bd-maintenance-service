"use client";

import React, { useState } from "react";
import { MessageCircle, Send, HelpCircle } from "lucide-react";
import { servicesData } from "@/data/services";
import { siteConfig } from "@/lib/site-config";

export const WhatsAppDirectCard: React.FC = () => {
  const [selectedService, setSelectedService] = useState("");
  const [problemDescription, setProblemDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let message = "";
    if (selectedService) {
      message = `আসসালামু আলাইকুম। আমি রাজশাহী থেকে "${selectedService}" সার্ভিস সম্পর্কে জানতে যোগাযোগ করছি। ${
        problemDescription.trim()
          ? `আমার সমস্যা: ${problemDescription.trim()}`
          : "আমার সমস্যাটি হলো: [এখানে সমস্যার বিবরণ লিখুন]"
      }। অনুগ্রহ করে আনুমানিক খরচ ও সার্ভিসের বিস্তারিত জানাবেন।`;
    } else {
      message = problemDescription.trim()
        ? `আসসালামু আলাইকুম। আমি রাজশাহী থেকে যোগাযোগ করছি। আমার সমস্যাটি হলো: ${problemDescription.trim()}। অনুগ্রহ করে আনুমানিক খরচ ও দক্ষ মিস্ত্রি পাঠাবেন।`
        : siteConfig.whatsappDefaultMessageBn;
    }

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft font-bengali">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-[#E7F6F1] text-[#25D366] flex items-center justify-center">
          <MessageCircle className="w-5 h-5 fill-[#25D366]" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-brand-navy">
            সরাসরি WhatsApp মেসেজ তৈরি করুন
          </h3>
          <p className="text-xs text-brand-text-secondary">
            সার্ভিস নির্বাচন করে এক ক্লিকে প্রয়োজনীয় বিবরণসহ WhatsApp-এ পাঠিয়ে দিন
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="service-select"
            className="block text-xs font-semibold text-brand-navy mb-1.5"
          >
            সার্ভিস ক্যাটাগরি বেছে নিন (ঐচ্ছিক):
          </label>
          <select
            id="service-select"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-emerald bg-slate-50/50"
          >
            <option value="">-- সাধারণ অনুসন্ধান / যেকোনো সার্ভিস --</option>
            {servicesData.map((s) => (
              <option key={s.id} value={s.titleBn}>
                {s.titleBn}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="problem-text"
            className="block text-xs font-semibold text-brand-navy mb-1.5"
          >
            আপনার সমস্যাটি সংক্ষেপে লিখুন (ঐচ্ছিক):
          </label>
          <textarea
            id="problem-text"
            rows={3}
            value={problemDescription}
            onChange={(e) => setProblemDescription(e.target.value)}
            placeholder="যেমন: এসিতে কুলিং হচ্ছে না / পানির পাম্প স্টার্ট নিচ্ছে না / বাথরুমে পাইপ লিক করছে..."
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-emerald bg-slate-50/50"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-base shadow-sm transition-all duration-150"
        >
          <Send className="w-4 h-4" />
          <span>WhatsApp-এ মেসেজ পাঠান</span>
        </button>

        <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1">
          <HelpCircle className="w-3.5 h-3.5" />
          বাটন চাপলে সরাসরি WhatsApp অ্যাপ্লিকেশন বা ওয়েবে চ্যাট ওপেন হবে।
        </p>
      </form>
    </div>
  );
};
