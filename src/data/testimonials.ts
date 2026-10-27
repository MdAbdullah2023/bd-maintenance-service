import { TestimonialItem } from "@/types/testimonial";

/**
 * Approved Customer Testimonials.
 *
 * CRITICAL RULE COMPLIANCE:
 * - Only verified, authentic customer feedback approved by management is stored here.
 * - No fake ratings, fabricated names, or artificial reviews are generated.
 * - If this array is empty, the website UI gracefully displays a respectful notice:
 *   "গ্রাহকদের অনুমোদিত রিভিউ শীঘ্রই এখানে প্রকাশ করা হবে।"
 *
 * To add approved reviews later, add entries following the `TestimonialItem` schema:
 * {
 *   id: "rev-1",
 *   customerNameBn: "গ্রাহকের নাম",
 *   locationBn: "মিরপুর, ঢাকা",
 *   serviceReceivedBn: "এসি মাস্টার ওয়াশ",
 *   feedbackBn: "গ্রাহকের প্রকৃত মন্তব্য...",
 *   verified: true,
 *   date: "2025-01-15",
 * }
 */
export const testimonialsData: TestimonialItem[] = [];

export function getApprovedTestimonials(): TestimonialItem[] {
  return testimonialsData.filter((t) => t.verified);
}
