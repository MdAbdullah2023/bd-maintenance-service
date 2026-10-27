import { SiteConfig } from "@/types/config";

/**
 * Central configuration file for business information.
 * All brand names, phone numbers, WhatsApp, service areas, and operational hours are configured here.
 * Currently configured for RAJSHAHI CITY service coverage.
 */
export const siteConfig: SiteConfig = {
  // Brand details
  brandName: "[YOUR BRAND NAME]",
  brandTaglineBn: "রাজশাহীতে বাড়ি ও অফিসের বিশ্বস্ত মেইনটেন্যান্স ও টেকনিশিয়ান সার্ভিস",
  brandDescriptionBn:
    "AC, ইলেকট্রিক, গিজার, স্যানিটারি, প্লাম্বিং, সোলার সিস্টেম ও অন্যান্য হোম এবং অফিস মেইনটেন্যান্স কাজের জন্য রাজশাহীতে নির্ভরযোগ্য মিস্ত্রি সেবা। স্বচ্ছ মূল্য ও সরাসরি যোগাযোগের মাধ্যমে আমরা দ্রুত দক্ষ টেকনিশিয়ানের ব্যবস্থা করি।",

  // Contact details (Placeholders clearly marked)
  phoneNumber: "+8801700000000", // E.164 format for tel: link
  phoneDisplay: "+880 1700-000000 (হটলাইন)", // Human-readable format
  whatsappNumber: "8801700000000", // Numbers only for wa.me link
  whatsappDisplay: "+880 1700-000000",
  email: "support@example.com",
  addressBn: "রাজশাহী, বাংলাদেশ (সরাসরি যোগাযোগ ও মিস্ত্রি সমন্বয় কেন্দ্র)",

  // Service Coverage (Configured exclusively for Rajshahi)
  serviceAreasBn: [
    "সাহেব বাজার",
    "মতিহার ও কাজলা",
    "তালাইমারী",
    "শিরোইল ও স্টেশন রোড",
    "লক্ষ্মীপুর ও সিঅ্যান্ডবি",
    "উপশহর ও বর্ণালী মোড়",
    "বোয়ালিয়া ও কোর্ট চত্বর",
    "রানীবাজার ও সাগরপাড়া",
    "ভদ্রা ও নওদাপাড়া",
    "রাজশাহী সিটি ও সংলগ্ন এলাকা",
  ],

  // Operating Hours
  businessHoursBn: "প্রতিদিন সকাল 8:00 টা হতে রাত 10:00 টা পর্যন্ত",
  emergencySupportBn: "রাজশাহী সিটির মধ্যে জরুরি প্রয়োজনে দ্রুত টেকনিশিয়ান সমন্বয়",

  // Online Presence
  websiteUrl: "https://bd-maintenance-mdabdullah2023.civilmoss128.chatgpt.site",
  facebookPageUrl: "https://facebook.com",

  // Default pre-filled WhatsApp message
  whatsappDefaultMessageBn:
    "আসসালামু আলাইকুম। আমি রাজশাহী থেকে আপনাদের ওয়েবসাইট দেখে যোগাযোগ করছি। আমার সমস্যাটি হলো: [এখানে সমস্যার বিবরণ লিখুন]। অনুগ্রহ করে আনুমানিক খরচ ও সার্ভিসের বিস্তারিত জানাবেন।",
};

export const PRICING_DISCLAIMER_BN =
  "ওয়েবসাইটে প্রদর্শিত মূল্য নির্ধারিত কাজের জন্য প্রযোজ্য। যন্ত্রের অবস্থা, কাজের জটিলতা, যন্ত্রাংশ ও অতিরিক্ত কাজের ওপর চূড়ান্ত খরচ পরিবর্তিত হতে পারে। কাজ শুরু করার আগে মিস্ত্রির কাছ থেকে মূল্য নিশ্চিত করে নিন।";
