import { ServiceItem } from "@/types/service";

export const servicesData: ServiceItem[] = [
  {
    id: "ac-repair",
    slug: "ac-repair",
    titleBn: "এসি সার্ভিসিং ও মেরামত",
    titleEn: "AC Installation & Repair",
    shortDescBn:
      "স্প্লিট ও উইন্ডো এসি ওয়াশ, গ্যাস রিফিল, পানি পড়া বন্ধ করা ও নতুন এসি ফিটিং।",
    fullDescBn:
      "গরমে এসিতে ঠান্ডা বাতাস না আসা, পানি পড়া বা গ্যাস কমে যাওয়ার মতো যেকোনো সমস্যায় রাজশাহীতে দক্ষ টেকনিশিয়ান পেতে সরাসরি কল করুন। কোনো অনলাইন ফরম পূরণের ঝামেলা ছাড়াই দ্রুত সেবা নিন।",
    iconName: "Wind",
    badgeBn: "জনপ্রিয় সেবা",
    startingPrice: 500,
    startingPriceUnitBn: "থেকে শুরু",
    imageUrl:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    imageAltBn: "দক্ষ টেকনিশিয়ান দ্বারা এসি ইনস্টলেশন ও মেরামত কাজ",
    popular: true,
    commonProblemsBn: [
      "এসিতে বাতাস ঠান্ডা হচ্ছে না বা কুলিং কমে গেছে",
      "ইনডোর বা বাইরের ইউনিট থেকে পানি চুইয়ে পড়ছে",
      "চালানোর পর অস্বাভাবিক শব্দ বা আওয়াজ হচ্ছে",
      "নতুন এসি লাগানো বা পুরাতন এসি এক জায়গা থেকে অন্য জায়গায় সরানো",
      "এসির গ্যাস কমে গেছে বা গ্যাস লিকেজ হচ্ছে",
    ],
    serviceTypesBn: [
      {
        titleBn: "এসি মাস্টার ওয়াশ ও পরিষ্কারকরণ",
        descriptionBn: "ওয়াটার জেট পাম্প দিয়ে ইনডোর ও আউটডোর ইউনিটের নিখুঁত পরিষ্কারকরণ।",
        estimatedCostBn: "৳ 500 - ৳ 800",
      },
      {
        titleBn: "নতুন বা পুরাতন এসি ফিটিং / ইনস্টলেশন",
        descriptionBn: "দেওয়ালে শক্তভাবে হ্যাঙ্গার মাউন্টিং ও কপার পাইপ সংযোগ।",
        estimatedCostBn: "৳ 1,200 - ৳ 1,500",
      },
      {
        titleBn: "গ্যাস লিকেজ চেক ও গ্যাস রিফিল",
        descriptionBn: "পাইপলাইন টেস্ট ও এসির টনেজ অনুযায়ী গ্যাস রিচার্জ।",
        estimatedCostBn: "৳ 1,800 - ৳ 2,500",
      },
    ],
    includesBn: [
      "অভিজ্ঞ টেকনিশিয়ান দ্বারা প্রাথমিক পরিদর্শন",
      "কাজ শুরুর আগেই চূড়ান্ত খরচ স্পষ্ট করে জানানো",
      "কাজ শেষে এসি চালু করে ঠান্ডা বাতাস বুঝিয়ে দেওয়া",
    ],
    excludesBn: [
      "নতুন কপার পাইপ বা ব্র্যাকেট ক্রয়ের খরচ",
      "নতুন গ্যাস সিলিন্ডার বা অতিরিক্ত পার্টসের দাম",
    ],
    customerGuidanceBn: [
      "15 দিন পরপর এসির ফিল্টার হালকা পানি দিয়ে ধুয়ে নিলে ঠান্ডা ভালো হয়।",
      "কোনো পোড়া গন্ধ পেলে সাথে সাথে মেইন সুইচ বন্ধ করে আমাদের জানান।",
    ],
    relatedServiceSlugs: ["electrical-services", "home-maintenance", "geyser-services"],
  },
  {
    id: "geyser-services",
    slug: "geyser-services",
    titleBn: "গিজার লাগানো ও মেরামত",
    titleEn: "Geyser Installation & Repair",
    shortDescBn:
      "শীতের গরম পানির গিজার ফিটিং, কয়েল পরিবর্তন, পানি গরম না হওয়া ও লিকেজ সমাধান।",
    fullDescBn:
      "শীতের দিনে নিরাপদ গরম পানি পেতে গিজার লাগানো বা পুরোনো গিজার মেরামতে রাজশাহীর অভিজ্ঞ মিস্ত্রি সরাসরি আপনার বাড়িতে পৌঁছে যাবে।",
    iconName: "Flame",
    badgeBn: "শীতের বিশেষ সেবা",
    startingPrice: 400,
    startingPriceUnitBn: "থেকে শুরু",
    imageUrl:
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=800&q=80",
    imageAltBn: "গিজার স্থাপন ও গরম পানির পাইপলাইন ফিটিংস",
    popular: true,
    commonProblemsBn: [
      "গিজার চলছে কিন্তু পানি পর্যাপ্ত গরম হচ্ছে না",
      "গিজারের গোড়া বা পাইপ দিয়ে পানি লিক করছে",
      "ট্যাপে হাত দিলে হালকা বিদ্যুতায়িত (শক) হওয়া",
      "পুরোনো গিজার খুলে অন্য বাথরুমে বা নতুন বাসায় লাগানো",
    ],
    serviceTypesBn: [
      {
        titleBn: "নতুন গিজার ফিটিং ও পাইপ সংযোগ",
        descriptionBn: "দেওয়ালে শক্ত করে ঝুলানো ও পানির পাইপ সংযোগ।",
        estimatedCostBn: "৳ 600 - ৳ 800",
      },
      {
        titleBn: "হিটিং কয়েল ও থার্মোস্ট্যাট মেরামত",
        descriptionBn: "নষ্ট কয়েল পরিবর্তন করে নতুন কয়েল লাগানো।",
        estimatedCostBn: "৳ 400 - ৳ 600",
      },
    ],
    includesBn: [
      "বিদ্যুৎ সংযোগ ও আর্থিং পরীক্ষা",
      "পানি গরম হওয়ার টেস্ট করে বুঝিয়ে দেওয়া",
    ],
    excludesBn: ["নতুন হিটিং কয়েল বা তার/পাইপ মালামালের দাম"],
    customerGuidanceBn: [
      "গিজারে পানি না ঢুকলে কখনোই সুইচ অন করবেন না।",
    ],
    relatedServiceSlugs: ["plumbing-sanitary", "electrical-services"],
  },
  {
    id: "electrical-services",
    slug: "electrical-services",
    titleBn: "ইলেকট্রিক ও ওয়্যারিং কাজ",
    titleEn: "Electrical Services",
    shortDescBn:
      "সুইচ-সকেট লাগানো, ফ্যান ফিটিং, শর্ট সার্কিট ঠিক করা ও লাইট মেরামত।",
    fullDescBn:
      "ঘরে কারেন্ট না থাকা, ফ্যান নষ্ট, সুইচ স্পার্ক করা কিংবা নতুন পয়েন্ট তৈরির জন্য রাজশাহীর অভিজ্ঞ ইলেকট্রিশিয়ান ডাকুন এক কলেই।",
    iconName: "Zap",
    badgeBn: "জরুরি সেবা",
    startingPrice: 150,
    startingPriceUnitBn: "থেকে শুরু",
    imageUrl:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80",
    imageAltBn: "ইলেকট্রিশিয়ান দ্বারা নিরাপদ ওয়্যারিং ও সার্কিট ব্রেকার মেরামত",
    popular: true,
    commonProblemsBn: [
      "সুইচ টিপলে স্পার্ক করে বা কারেন্ট পাওয়া যায় না",
      "সিলিং ফ্যান আস্তে ঘোরে বা শব্দ করে",
      "মেইন সার্কিট ব্রেকার ঘন ঘন পড়ে যায়",
      "ঘরে নতুন লাইট, ফ্যান বা পাওয়ার সকেট বসানো",
    ],
    serviceTypesBn: [
      {
        titleBn: "সুইচ ও সকেট পরিবর্তন",
        descriptionBn: "নষ্ট সুইচ খুলে নতুন গ্যাং সুইচ বা সকেট লাগানো।",
        estimatedCostBn: "৳ 100 - ৳ 150 প্রতি পয়েন্ট",
      },
      {
        titleBn: "সিলিং ফ্যান ফিটিং ও সার্ভিস",
        descriptionBn: "সিলিং হুকে মজবুত করে ফ্যান ঝুলানো ও ক্যাপাসিটর চেক।",
        estimatedCostBn: "৳ 200 - ৳ 300",
      },
      {
        titleBn: "শর্ট সার্কিট ফল্ট মেরামত",
        descriptionBn: "ত্রুটিপূর্ণ তার চিহ্নিত করে নিরাপদ বিদ্যুৎ লাইন নিশ্চিতকরণ।",
        estimatedCostBn: "৳ 300 - ৳ 500",
      },
    ],
    includesBn: ["নিরাপদ টেস্টার দিয়ে ভোল্টেজ পরীক্ষা", "কাজ শেষে লাইট-ফ্যান জ্বালিয়ে দেখানো"],
    excludesBn: ["নতুন তার, সুইচ, সকেট বা ফ্যানের দাম"],
    customerGuidanceBn: [
      "ভিজা হাতে কখনো সুইচবোর্ড স্পর্শ করবেন না।",
    ],
    relatedServiceSlugs: ["ips-ups-inverter", "ac-repair", "geyser-services"],
  },
  {
    id: "plumbing-sanitary",
    slug: "plumbing-sanitary",
    titleBn: "প্লাম্বিং ও বাথরুম স্যানিটারি",
    titleEn: "Plumbing & Sanitary Services",
    shortDescBn:
      "পানির কল পরিবর্তন, কমোড ফিটিং, বেসিন মেরামত ও পাইপের লিকেজ বন্ধ করা।",
    fullDescBn:
      "বাথরুমে বা রান্নাঘরে পানির কল দিয়ে অবিরাম পানি পড়া, ড্রেন আটকে যাওয়া বা কমোড নষ্ট হলে রাজশাহীর অভিজ্ঞ প্লাম্বার পাবেন সাথে সাথে।",
    iconName: "Wrench",
    badgeBn: "প্রয়োজনীয় সেবা",
    startingPrice: 200,
    startingPriceUnitBn: "থেকে শুরু",
    imageUrl:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=800&q=80",
    imageAltBn: "প্লাম্বার দ্বারা বাথরুম ফিটিংস ও পাইপলাইন লিকেজ মেরামত",
    popular: true,
    commonProblemsBn: [
      "পানির কল বা ঝরনা দিয়ে অবিরাম ফোঁটায় ফোঁটায় পানি পড়ছে",
      "বেসিন বা কিচেন সিঙ্কের পাইপে পানি আটকে যাওয়া",
      "হাই কমোড বা লো কমোডের ফ্ল্যাশ কাজ না করা",
      "পানির পাইপ ফেটে গিয়ে দেওয়াল বা মেঝে ভিজে যাওয়া",
    ],
    serviceTypesBn: [
      {
        titleBn: "পানির কল ও মিক্সার পরিবর্তন",
        descriptionBn: "পুরাতন কল খুলে নতুন ট্যাপ বা মিক্সার ফিটিং।",
        estimatedCostBn: "৳ 150 - ৳ 250",
      },
      {
        titleBn: "কমোড ও ফ্ল্যাশ ফিটিংস",
        descriptionBn: "কমোডের মেকানিজম বা নতুন কমোড ফ্লোরে বসানো।",
        estimatedCostBn: "৳ 700 - ৳ 1,000",
      },
      {
        titleBn: "ড্রেন ব্লকেজ ও পাইপ লিকেজ বন্ধ",
        descriptionBn: "ড্রেনের ময়লা পরিষ্কার ও পাইপ শক্ত করে জোড়া লাগানো।",
        estimatedCostBn: "৳ 300 - ৳ 500",
      },
    ],
    includesBn: ["পানি চলাচল স্বাভাবিক করা", "থ্রেড টেপ দিয়ে নিখুঁত সিলিং"],
    excludesBn: ["নতুন কল, পাইপ, ফিটিংস বা কমোডের বাজারমূল্য"],
    customerGuidanceBn: ["কিচেন সিঙ্কে চা পাতা বা শক্ত খাবার ফেলবেন না।"],
    relatedServiceSlugs: ["water-pump-repair", "geyser-services", "home-maintenance"],
  },
  {
    id: "solar-services",
    slug: "solar-services",
    titleBn: "সোলার প্যানেল সার্ভিস",
    titleEn: "Solar System Installation & Repair",
    shortDescBn:
      "ছাদের সোলার প্যানেল চেক, কন্ট্রোলার ও ব্যাটারির লাইন মেরামত।",
    fullDescBn:
      "সোলার প্যানেল থেকে বিদ্যুৎ কম পাওয়া বা ব্যাটারি চার্জ না হওয়ার সমস্যায় অভিজ্ঞ টেকনিশিয়ানের মাধ্যমে সোলার সিস্টেম ঠিক করুন।",
    iconName: "SunMedium",
    badgeBn: "বিদ্যুৎ সাশ্রয়ী",
    startingPrice: 500,
    startingPriceUnitBn: "থেকে শুরু",
    imageUrl:
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80",
    imageAltBn: "ছাদে সোলার প্যানেল স্থাপন ও বিদ্যুৎ সংযোগ পরীক্ষা",
    popular: false,
    commonProblemsBn: [
      "সোলার থেকে পর্যাপ্ত বিদ্যুৎ বা ব্যাটারি চার্জ হচ্ছে না",
      "চার্জ কন্ট্রোলারে লাল বাতি বা এরর দেখাচ্ছে",
      "সোলারের তার আলগা হয়ে গেছে",
    ],
    serviceTypesBn: [
      {
        titleBn: "সোলার প্যানেল ও ভোল্টেজ পরীক্ষা",
        descriptionBn: "মিটার দিয়ে বিদ্যুৎ উৎপাদন পরিমাপ ও পরিষ্কার পরামর্শ।",
        estimatedCostBn: "৳ 500 - ৳ 800",
      },
    ],
    includesBn: ["প্যানেলের বিদ্যুৎ উৎপাদন পরীক্ষা", "কানেকশন টাইট করা"],
    excludesBn: ["নতুন প্যানেল বা ব্যাটারির দাম"],
    customerGuidanceBn: ["মাসে অন্তত একবার সোলার প্যানেলের ধুলাবালি মুছে ফেলুন।"],
    relatedServiceSlugs: ["ips-ups-inverter", "electrical-services"],
  },
  {
    id: "water-pump-repair",
    slug: "water-pump-repair",
    titleBn: "পানির মোটর ও পাম্প মেরামত",
    titleEn: "Water Pump & Motor Repair",
    shortDescBn:
      "মোটরে পানি না ওঠা, শব্দ হওয়া, মোটর গরম হয়ে বন্ধ হওয়া ও সিল মেরামত।",
    fullDescBn:
      "বাসায় পানি শেষ কিন্তু মোটরে পানি উঠছে না? রাজশাহীতে তাৎক্ষণিক পানির মোটর ও পাম্পের মিস্ত্রি ডাকুন।",
    iconName: "Droplets",
    badgeBn: "জরুরি সেবা",
    startingPrice: 350,
    startingPriceUnitBn: "থেকে শুরু",
    imageUrl:
      "https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=800&q=80",
    imageAltBn: "পানির পাম্প ও মোটরের মেকানিক্যাল পার্টস সার্ভিসিং",
    popular: true,
    commonProblemsBn: [
      "মোটর ঘোরে কিন্তু ট্যাংকে পানি উঠছে না",
      "মোটর চালু করলেই মেইন সুইচ পড়ে যায়",
      "পাম্পের নিচ দিয়ে পানি চুইয়ে পড়ছে",
    ],
    serviceTypesBn: [
      {
        titleBn: "পাম্প সিল ও ওয়াটার প্রেসার ঠিক করা",
        descriptionBn: "মেকানিক্যাল সিল পরিবর্তন ও বাতাস দূর করা।",
        estimatedCostBn: "৳ 350 - ৳ 600",
      },
      {
        titleBn: "অটো-সুইচ সেন্সর ফিটিং",
        descriptionBn: "ট্যাংক ভরলে মোটর স্বয়ংক্রিয়ভাবে বন্ধ হওয়ার সেন্সর।",
        estimatedCostBn: "৳ 500 - ৳ 700",
      },
    ],
    includesBn: ["মোটর কারেন্ট ড্র ও পানি ওঠার গতি পরীক্ষা"],
    excludesBn: ["নতুন সিল, কয়েল বাইন্ডিং বা নতুন মোটরের দাম"],
    customerGuidanceBn: ["রিজার্ভারে পানি না থাকলে কখনোই মোটর চালাবেন না।"],
    relatedServiceSlugs: ["plumbing-sanitary", "electrical-services"],
  },
  {
    id: "ips-ups-inverter",
    slug: "ips-ups-inverter",
    titleBn: "আইপিএস ও ইনভার্টার সার্ভিস",
    titleEn: "IPS, UPS & Inverter Services",
    shortDescBn:
      "আইপিএস ইনস্টলেশন, ব্যাটারির পানি পরিবর্তন, ব্যাকআপ সমস্যা ও চার্জিং চেক।",
    fullDescBn:
      "লোডশেডিংয়ের সময় আইপিএস ব্যাকআপ না দেওয়া বা বিপ বিপ শব্দ করার সমস্যায় সরাসরি মিস্ত্রি সেবা নিন।",
    iconName: "BatteryCharging",
    badgeBn: "পাওয়ার ব্যাকআপ",
    startingPrice: 350,
    startingPriceUnitBn: "থেকে শুরু",
    imageUrl:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80",
    imageAltBn: "আইপিএস ব্যাকআপ ইনভার্টার ও ব্যাটারি ভোল্টেজ টেস্টিং",
    popular: true,
    commonProblemsBn: [
      "বিদ্যুৎ চলে গেলেই আইপিএস বন্ধ হয়ে যায়",
      "অনবরত বিপ বিপ আওয়াজ করে",
      "ব্যাটারি অতিরিক্ত গরম হয়ে যায়",
    ],
    serviceTypesBn: [
      {
        titleBn: "ব্যাটারি টার্মিনাল ক্লিন ও পানি চেক",
        descriptionBn: "টার্মিনাল থেকে সালফার পরিষ্কার ও ব্যাকআপ টেস্ট।",
        estimatedCostBn: "৳ 350 - ৳ 500",
      },
    ],
    includesBn: ["চার্জিং ও ব্যাকআপ ভোল্টেজ পরীক্ষা"],
    excludesBn: ["নতুন ব্যাটারি বা ইনভার্টার মেশিনের দাম"],
    customerGuidanceBn: ["3-4 মাস পর পর ব্যাটারির পানি পরীক্ষা করে নিন।"],
    relatedServiceSlugs: ["electrical-services", "solar-services"],
  },
  {
    id: "washing-machine-repair",
    slug: "washing-machine-repair",
    titleBn: "ওয়াশিং মেশিন মেরামত",
    titleEn: "Washing Machine Repair",
    shortDescBn:
      "পানি না নামা, ড্রাম না ঘোরা, বেশি কাঁপাকাঁপি করা ও ওয়াশিং মেশিন সার্ভিস।",
    fullDescBn:
      "ওয়াশিং মেশিনে কাপড় ঠিকমতো পরিষ্কার না হওয়া বা ড্রেন পাইপ আটকে যাওয়ার সমস্যা সমাধানে রাজশাহীর অভিজ্ঞ টেকনিশিয়ান।",
    iconName: "Disc",
    badgeBn: "হোম অ্যাপ্লায়েন্স",
    startingPrice: 450,
    startingPriceUnitBn: "থেকে শুরু",
    imageUrl:
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80",
    imageAltBn: "ওয়াশিং মেশিন ড্রাম ও মোটর স্পিন মেকানিজম মেরামত",
    popular: false,
    commonProblemsBn: [
      "মেশিনে পানি ঢুকছে না বা ড্রেন হচ্ছে না",
      "কাপড় নিংড়ানোর সময় বিকট শব্দ ও কাঁপাকাঁপি",
      "ড্রাম ঘোরে না",
    ],
    serviceTypesBn: [
      {
        titleBn: "ড্রেন ভালভ ও বেল্ট সার্ভিসিং",
        descriptionBn: "ড্রেন পাইপ পরিষ্কার ও মোটর ভাইব্রেশন অ্যাডজাস্ট।",
        estimatedCostBn: "৳ 450 - ৳ 700",
      },
    ],
    includesBn: ["ড্রাম ঘূর্ণন ও পানি নির্গমন পর্যবেক্ষণ"],
    excludesBn: ["নতুন মাদারবোর্ড বা মোটরের পার্টসের দাম"],
    customerGuidanceBn: ["নির্ধারিত ওজনের চেয়ে বেশি কাপড় একসাথে লোড করবেন না।"],
    relatedServiceSlugs: ["plumbing-sanitary", "electrical-services"],
  },
  {
    id: "refrigerator-repair",
    slug: "refrigerator-repair",
    titleBn: "ফ্রিজ মেরামত ও সার্ভিসিং",
    titleEn: "Refrigerator & Deep Freezer Repair",
    shortDescBn:
      "ফ্রিজে ঠান্ডা না হওয়া, গ্যাস লিকেজ, অতিরিক্ত বরফ জমা ও কম্প্রেসার চেক।",
    fullDescBn:
      "ফ্রিজের লাইট জ্বলে কিন্তু ঠান্ডা হয় না? খাবার নষ্ট হওয়ার আগেই রাজশাহীতে অভিজ্ঞ ফ্রিজ মেকানিক ডাকুন।",
    iconName: "Refrigerator",
    badgeBn: "জরুরি সেবা",
    startingPrice: 500,
    startingPriceUnitBn: "থেকে শুরু",
    imageUrl:
      "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=800&q=80",
    imageAltBn: "রেফ্রিজারেটরের কুলিং সিস্টেম ও কম্প্রেসার গ্যাস লিকেজ চেক",
    popular: true,
    commonProblemsBn: [
      "ফ্রিজের ভেতর ঠান্ডা হচ্ছে না",
      "ডিপে অতিরিক্ত বরফ জমে ড্রয়ার খোলা যাচ্ছে না",
      "ফ্রিজের বডিতে হাত দিলে হালকা শক লাগে",
    ],
    serviceTypesBn: [
      {
        titleBn: "গ্যাস লিকেজ চেক ও গ্যাস চার্জ",
        descriptionBn: "লিকেজ সিল করে প্রেসার অনুযায়ী গ্যাস রিফিল।",
        estimatedCostBn: "৳ 1,500 - ৳ 2,200",
      },
      {
        titleBn: "থার্মোস্ট্যাট ও রিলে মেরামত",
        descriptionBn: "কুলিং সেন্সর পরিবর্তন ও কম্প্রেসার চেক।",
        estimatedCostBn: "৳ 500 - ৳ 800",
      },
    ],
    includesBn: ["কুলিং রেঞ্জ ও তাপমাত্রা পরীক্ষা"],
    excludesBn: ["নতুন কম্প্রেসার বা গ্যাস সিলিন্ডারের দাম"],
    customerGuidanceBn: ["ফ্রিজের পেছনে দেয়াল থেকে অন্তত 4 ইঞ্চি ফাঁকা জায়গা রাখুন।"],
    relatedServiceSlugs: ["electrical-services", "home-maintenance"],
  },
  {
    id: "home-maintenance",
    slug: "home-maintenance",
    titleBn: "ড্রিলিং ও হ্যান্ডিম্যান কাজ",
    titleEn: "General Home & Office Maintenance",
    shortDescBn:
      "দেওয়ালে ড্রিল করে ছবি বা টিভি লাগানো, পর্দার রড ফিটিং ও দরজার লক মেরামত।",
    fullDescBn:
      "বাসা বা অফিসে যেকোনো খুঁটিনাটি ড্রিলিং, কার্টেন রড ফিটিংস বা দরজার লক মেরামতে অভিজ্ঞ হ্যান্ডিম্যান ডাকুন সহজেই।",
    iconName: "Hammer",
    badgeBn: "হ্যান্ডিম্যান সেবা",
    startingPrice: 200,
    startingPriceUnitBn: "থেকে শুরু",
    imageUrl:
      "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=800&q=80",
    imageAltBn: "দেওয়ালে নিখুঁত ড্রিলিং ও কাঠ ফার্নিচার ফিটিংস কাজ",
    popular: false,
    commonProblemsBn: [
      "দেওয়ালে ড্রিল করে টিভি ব্র্যাকেট, আয়না বা ফ্রেম লাগানো",
      "দরজার তালা বা কব্জা ঢিলে হয়ে আটকে যাওয়া",
      "পর্দার রড বা ব্লাইন্ডস ফিটিং করা",
    ],
    serviceTypesBn: [
      {
        titleBn: "দেওয়ালে ড্রিলিং ও হ্যাঙ্গিং",
        descriptionBn: "টিভি, আয়না, ফ্রেম বা শেলফ নিখুঁতভাবে বসানো।",
        estimatedCostBn: "৳ 200 - ৳ 400",
      },
      {
        titleBn: "দরজার লক ও কব্জা মেরামত",
        descriptionBn: "তালা পরিবর্তন বা শক্ত করে ফিটিং।",
        estimatedCostBn: "৳ 250 - ৳ 400",
      },
    ],
    includesBn: ["পেশাদার ড্রিল মেশিন দিয়ে কাজ", "কাজের পর মেঝের ধুলা পরিষ্কার"],
    excludesBn: ["স্ক্রু, ওয়াল প্লাগ বা নতুন লকের দাম"],
    customerGuidanceBn: ["ভারী টিভির জন্য ভালো মানের শক্ত ব্র্যাকেট ব্যবহার করুন।"],
    relatedServiceSlugs: ["electrical-services", "plumbing-sanitary"],
  },
];
