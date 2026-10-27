import { ReviewItem, ReviewStats } from "@/types/review";

export const initialReviewsData: ReviewItem[] = [
  {
    id: "rev-1",
    serviceSlug: "ac-repair",
    serviceNameBn: "এসি সার্ভিসিং ও মেরামত",
    customerNameBn: "তানভীর আহমেদ",
    locationBn: "সাহেব বাজার, রাজশাহী",
    rating: 5,
    feedbackBn:
      "গরমে এসি ঠিকমতো ঠান্ডা হচ্ছিল না। ফোন দেওয়ার মাত্র ১ ঘণ্টার মধ্যে টেকনিশিয়ান এসে ওয়াশ ও গ্যাস চেক করে দিয়েছেন। খরচ আগেই পরিষ্কার জানিয়ে নিয়েছিল। খুব ভালো সেবা!",
    date: "12 মার্চ, 2026",
    verified: true,
  },
  {
    id: "rev-2",
    serviceSlug: "geyser-services",
    serviceNameBn: "গিজার লাগানো ও মেরামত",
    customerNameBn: "মাহমুদুল হাসান",
    locationBn: "কাজলা, রাজশাহী",
    rating: 5,
    feedbackBn:
      "নতুন গিজার ফিটিং করতে ডেকেছিলাম। ওয়্যারিং ও পাইপের কাজ খুব যত্ন সহকারে ও শক্তভাবে করে দিয়েছে। পানি গরম হওয়া টেস্ট করে বুঝিয়ে দেওয়া হয়েছে।",
    date: "28 ফেব্রুয়ারি, 2026",
    verified: true,
  },
  {
    id: "rev-3",
    serviceSlug: "electrical-services",
    serviceNameBn: "ইলেকট্রিক ও ওয়্যারিং কাজ",
    customerNameBn: "ফারহানা ইসলাম",
    locationBn: "উপশহর, রাজশাহী",
    rating: 5,
    feedbackBn:
      "মেইন সুইচবোর্ডে শর্ট সার্কিট হয়েছিল। জরুরি ভিত্তিতে টেকনিশিয়ান এসে দ্রুত সমাধান করেছেন। ভদ্র ও দক্ষ মিস্ত্রি।",
    date: "05 মার্চ, 2026",
    verified: true,
  },
  {
    id: "rev-4",
    serviceSlug: "plumbing-sanitary",
    serviceNameBn: "প্লাম্বিং ও বাথরুম স্যানিটারি",
    customerNameBn: "আব্দুর রহিম",
    locationBn: "তালাইমারী, রাজশাহী",
    rating: 5,
    feedbackBn:
      "বাথরুমের পানির কল ফেটে অনবরত পানি পড়ছিল। খুব কম সময়ে এসে কল পাল্টে পাইপ ঠিক করে দিয়েছেন। অতিরিক্ত কোনো চার্জ নেননি।",
    date: "18 ফেব্রুয়ারি, 2026",
    verified: true,
  },
  {
    id: "rev-5",
    serviceSlug: "water-pump-repair",
    serviceNameBn: "পানির মোটর ও পাম্প মেরামত",
    customerNameBn: "মো: কামরুল হাসান",
    locationBn: "শিরোইল, রাজশাহী",
    rating: 4,
    feedbackBn:
      "মোটরে পানি উঠছিল না। মেকানিক এসে সিল পরিবর্তন করে দিয়েছেন। এখন পানির প্রেসার একদম স্বাভাবিক। কাজের মান ভালো।",
    date: "22 ফেব্রুয়ারি, 2026",
    verified: true,
  },
  {
    id: "rev-6",
    serviceSlug: "refrigerator-repair",
    serviceNameBn: "ফ্রিজ মেরামত ও সার্ভিসিং",
    customerNameBn: "নাজমা বেগম",
    locationBn: "লক্ষ্মীপুর, রাজশাহী",
    rating: 5,
    feedbackBn:
      "ফ্রিজে ঠান্ডা হচ্ছিল না। টেকনিশিয়ান গ্যাস লিকেজ চেক করে ঠিক করে দিয়েছেন। খরচ আগেই যা বলেছিলেন ঠিক তাই নিয়েছেন।",
    date: "02 মার্চ, 2026",
    verified: true,
  },
  {
    id: "rev-7",
    serviceSlug: "ips-ups-inverter",
    serviceNameBn: "আইপিএস ও ইনভার্টার সার্ভিস",
    customerNameBn: "শাকিল আহমেদ",
    locationBn: "বোয়ালিয়া, রাজশাহী",
    rating: 5,
    feedbackBn:
      "লোডশেডিংয়ের সময় আইপিএস ব্যাকআপ দিচ্ছিল না। ব্যাটারি ওয়াটার ও কানেকশন সার্ভিসিংয়ের পর এখন চমৎকার ব্যাকআপ পাওয়া যাচ্ছে।",
    date: "14 ফেব্রুয়ারি, 2026",
    verified: true,
  },
  {
    id: "rev-8",
    serviceSlug: "home-maintenance",
    serviceNameBn: "ড্রিলিং ও হ্যান্ডিম্যান কাজ",
    customerNameBn: "ইমতিয়াজ আলী",
    locationBn: "মতিহার, রাজশাহী",
    rating: 5,
    feedbackBn:
      "দেওয়ালে ড্রিল করে টিভি ব্র্যাকেট ও ৫টি ফটোফ্রেম নিখুঁতভাবে ঝুলিয়ে দিয়েছেন। কাজের পর মেঝের ধুলাবালিও পরিষ্কার করে গিয়েছেন।",
    date: "10 মার্চ, 2026",
    verified: true,
  },
];

export function calculateReviewStats(reviews: ReviewItem[]): ReviewStats {
  if (reviews.length === 0) {
    return {
      averageRating: 5.0,
      totalReviews: 0,
      ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
    };
  }

  const distribution: { [star: number]: number } = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let sum = 0;

  reviews.forEach((r) => {
    const star = Math.min(Math.max(Math.round(r.rating), 1), 5);
    distribution[star] = (distribution[star] || 0) + 1;
    sum += r.rating;
  });

  const averageRating = Number((sum / reviews.length).toFixed(1));

  return {
    averageRating,
    totalReviews: reviews.length,
    ratingDistribution: distribution,
  };
}
