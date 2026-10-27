import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustHighlights } from "@/components/home/TrustHighlights";
import { PopularServices } from "@/components/home/PopularServices";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { PricingPreview } from "@/components/home/PricingPreview";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { CustomerReviewsSection } from "@/components/home/CustomerReviewsSection";
import { TrustBanner } from "@/components/home/TrustBanner";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "রাজশাহীতে হোম ও অফিস মেইনটেন্যান্স সার্ভিস",
  description:
    "রাজশাহীতে AC, ইলেকট্রিক, গিজার, স্যানিটারি, প্লাম্বিং ও সামগ্রিক হোম মেরামতের দক্ষ মিস্ত্রি সেবা। আগে থেকেই খরচের স্বচ্ছ ধারণা ও সরাসরি কল বা WhatsApp যোগাযোগ।",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* 1. Ultra-Attractive Hero Section */}
      <HeroSection />

      {/* 2. 4-Pillar Trust & Speed Highlights Strip */}
      <TrustHighlights />

      {/* 3. Popular Services Directory Preview */}
      <PopularServices />

      {/* 4. 4-Step Process: How It Works */}
      <HowItWorks />

      {/* 5. Why Choose Us: Service Principles */}
      <WhyChooseUs />

      {/* 6. Transparent Pricing Preview & Official Disclaimer */}
      <PricingPreview />

      {/* 7. Frequently Asked Questions Preview */}
      <HomeFaqSection />

      {/* 8. Interactive Customer Reviews & Rating Section */}
      <CustomerReviewsSection />

      {/* 9. Bottom Conversion Trust Banner */}
      <TrustBanner />
    </>
  );
}
