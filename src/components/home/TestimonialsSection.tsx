import React from "react";
import { MessageSquareQuote, ShieldCheck } from "lucide-react";
import { getApprovedTestimonials } from "@/data/testimonials";

export const TestimonialsSection: React.FC = () => {
  const testimonials = getApprovedTestimonials();

  // If there are approved real reviews, display them
  if (testimonials.length > 0) {
    return (
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200/60 font-bengali">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wide">
              অনুমোদিত রিভিউ
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy">
              গ্রাহকদের বাস্তব অভিজ্ঞতা
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-soft space-y-4"
              >
                <MessageSquareQuote className="w-8 h-8 text-brand-emerald" />
                <p className="text-sm text-brand-text-secondary leading-relaxed">
                  &ldquo;{t.feedbackBn}&rdquo;
                </p>
                <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-brand-navy block">
                      {t.customerNameBn}
                    </span>
                    <span className="text-slate-500">{t.locationBn}</span>
                  </div>
                  <span className="text-brand-emerald font-medium">
                    {t.serviceReceivedBn}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Tasteful, transparent notice when reviews are pending approval (Anti-fabrication compliance)
  return (
    <section className="py-12 bg-slate-50 border-b border-slate-200/60 font-bengali">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-soft space-y-3">
          <div className="w-10 h-10 rounded-full bg-emerald-50 text-brand-emerald flex items-center justify-center mx-auto">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-brand-navy">
            গ্রাহক পর্যালোচনা ও মতামত
          </h3>
          <p className="text-xs sm:text-sm text-brand-text-secondary max-w-xl mx-auto leading-relaxed">
            আমরা গ্রাহকদের বাস্তব অভিজ্ঞতাকে সর্বোচ্চ সম্মান করি। কৃত্রিম বা তৈরি করা কোনো পাঁচ-তারকা রিভিউ প্রদর্শন না করে, সেবাপ্রাপ্ত গ্রাহকদের যাচাইকৃত মতামত পর্যায়ক্রমে এখানে প্রকাশ করা হবে।
          </p>
        </div>
      </div>
    </section>
  );
};
