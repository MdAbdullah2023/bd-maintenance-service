# [YOUR BRAND NAME] — Bangladeshi Home & Office Maintenance Service Website

A complete, production-ready, premium Bangladeshi home and office maintenance service platform built with Next.js App Router, TypeScript, Tailwind CSS, Lucide React icons, and modern SEO architecture.

---

## 🌟 Key Features

1. **Bengali-First & Mobile-First UX**
   - Elegant typography with Google `Hind Siliguri` and `Inter`.
   - Seamless responsive experience across mobile phones, tablets, laptops, and ultra-wide displays.
   - Fixed mobile bottom contact bar for fast phone call (`tel:`) and WhatsApp (`wa.me`) conversion.
   - Floating WhatsApp button with notification prompt.

2. **Transparent Pricing Engine**
   - Strictly compliant with anti-fabrication rules: unconfirmed prices stored as `null`, unpublished by default, displaying a polite quote-on-inspection status or helpful empty state.
   - Clear distinction between "শুরুর মূল্য" (starting at), "নির্ধারিত" (fixed), and "কোটেশন ভিত্তিক" (quote only).
   - Inclusions and exclusions clearly stated for every service item.
   - Configurable visit fees and additional charge notes.
   - Official Bengali pricing disclaimer prominently presented.

3. **Complete Service Directory (All 10 Categories)**
   - AC Installation & Repair (`/services/ac-repair`)
   - Geyser Installation & Repair (`/services/geyser-services`)
   - Electrical Services (`/services/electrical-services`)
   - Plumbing & Sanitary Services (`/services/plumbing-sanitary`)
   - Solar System Installation & Repair (`/services/solar-services`)
   - Water Pump & Motor Repair (`/services/water-pump-repair`)
   - IPS, UPS & Inverter Services (`/services/ips-ups-inverter`)
   - Washing Machine Repair (`/services/washing-machine-repair`)
   - Refrigerator Repair (`/services/refrigerator-repair`)
   - General Home & Office Maintenance (`/services/home-maintenance`)

4. **100% Static & Manual Coordination Architecture**
   - **No** database, **no** customer/admin/technician logins, **no** fake live chat, **no** payment gateways.
   - Customers connect directly through phone calls or WhatsApp.
   - Internal 20–30% technician commission model is completely private and never shown.
   - Central business configuration in `src/lib/site-config.ts`.

5. **Production SEO & Structured Data**
   - Dynamic `sitemap.xml` and `robots.txt`.
   - Bengali-optimized metadata, Open Graph, and Twitter cards.
   - JSON-LD schemas for `HomeAndConstructionBusiness`, `Service`, and `BreadcrumbList`.

---

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout with fonts, nav, footer, schemas
│   │   ├── page.tsx                # High-converting Homepage
│   │   ├── globals.css             # Theme tokens, Bengali styles, accessibility
│   │   ├── not-found.tsx           # Custom 404 page
│   │   ├── sitemap.ts              # Dynamic XML sitemap generator
│   │   ├── robots.ts               # Robots.txt route
│   │   ├── services/
│   │   │   ├── page.tsx            # All 10 services directory with search & filters
│   │   │   └── [slug]/
│   │   │       └── page.tsx        # Static detail pages with SSG (generateStaticParams)
│   │   ├── pricing/
│   │   │   └── page.tsx            # Transparent pricing directory & empty state
│   │   ├── how-it-works/
│   │   │   └── page.tsx            # 4-step process & customer guidance
│   │   ├── about/
│   │   │   └── page.tsx            # Honest company mission & coordination model
│   │   ├── faqs/
│   │   │   └── page.tsx            # Accessible accordion with all 8 core questions
│   │   ├── contact/
│   │   │   └── page.tsx            # Contact cards & interactive WhatsApp composer
│   │   ├── privacy-policy/
│   │   │   └── page.tsx            # Privacy policy for manual coordination
│   │   └── terms/
│   │       └── page.tsx            # Terms of service & on-site quote guidelines
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Sticky responsive header with drawer & fast call
│   │   │   ├── Footer.tsx          # 4-column deep navy footer with disclaimer
│   │   │   ├── MobileBottomBar.tsx # Sticky bottom call & WhatsApp bar for mobile
│   │   │   └── FloatingWhatsApp.tsx# Bottom-right WhatsApp launcher
│   │   ├── home/
│   │   │   ├── HeroSection.tsx     # High-converting Bengali hero
│   │   │   ├── PopularServices.tsx # Popular service cards
│   │   │   ├── HowItWorks.tsx      # 4-step visual roadmap
│   │   │   ├── WhyChooseUs.tsx     # Service principles & commitments
│   │   │   ├── PricingPreview.tsx  # Pricing preview with official disclaimer
│   │   │   ├── HomeFaqSection.tsx  # FAQ preview with accordion
│   │   │   ├── TestimonialsSection.tsx # Authentic testimonials (anti-fabrication notice)
│   │   │   └── TrustBanner.tsx     # High-converting conversion banner
│   │   ├── services/
│   │   │   ├── ServiceCard.tsx     # Reusable service card
│   │   │   ├── ServiceList.tsx     # Live filterable service directory
│   │   │   └── ServiceDetailView.tsx # Full detail view for service pages
│   │   ├── pricing/
│   │   │   ├── PricingCard.tsx     # Individual pricing item card
│   │   │   └── PricingDirectory.tsx# Category tabs, search, and empty state
│   │   ├── contact/
│   │   │   ├── ContactInfoCards.tsx# Hotline, WhatsApp, hours, and areas cards
│   │   │   └── WhatsAppDirectCard.tsx# Interactive WhatsApp inquiry composer
│   │   └── ui/
│   │       ├── Accordion.tsx       # Accessible collapsible panel
│   │       ├── Badge.tsx           # Reusable badge tags
│   │       ├── Breadcrumbs.tsx     # Breadcrumb navigation
│   │       ├── Button.tsx          # Multi-variant button/link component
│   │       └── ServiceIcon.tsx     # Dynamic Lucide icon mapper
│   ├── data/
│   │   ├── services.ts             # Static data for all 10 service categories
│   │   ├── pricing.ts              # Static data for service pricing catalog
│   │   ├── faqs.ts                 # Static data for 8 core FAQs
│   │   └── testimonials.ts         # Static data for approved testimonials
│   ├── lib/
│   │   ├── site-config.ts          # Central configuration for brand, phone, WhatsApp
│   │   ├── seo.ts                  # Metadata builder and JSON-LD schemas
│   │   ├── whatsapp.ts             # Bengali WhatsApp URL & tel: link builder
│   │   └── utils.ts                # Tailwind class merge helper
│   └── types/
│       ├── config.ts               # Site configuration TypeScript interface
│       ├── service.ts              # Service item & category types
│       ├── pricing.ts              # Pricing item schema
│       ├── faq.ts                  # FAQ data schema
│       └── testimonial.ts          # Testimonial data schema
├── tailwind.config.ts              # Brand color tokens & typography config
├── tsconfig.json                   # Strict TypeScript compiler options
├── package.json                    # Dependencies & build scripts
└── next.config.mjs                 # Next.js configuration
```

---

## ⚙️ How to Configure Brand & Contact Details

Open `src/lib/site-config.ts`. All company information is managed in this single file:

```typescript
export const siteConfig: SiteConfig = {
  brandName: "আপনার ব্র্যান্ডের নাম", // Replace placeholder with real brand name
  brandTaglineBn: "বাড়ি ও অফিসের বিশ্বস্ত মেইনটেন্যান্স ও টেকনিশিয়ান সার্ভিস",
  
  // Replace with real contact details
  phoneNumber: "+8801700000000",        // For tel: links (E.164 format)
  phoneDisplay: "+880 1700-000000",       // For visual display
  whatsappNumber: "8801700000000",       // Numbers only for wa.me links
  whatsappDisplay: "+880 1700-000000",
  email: "support@yourdomain.com",
  addressBn: "রাজশাহী, বাংলাদেশ",

  // Service coverage areas (Rajshahi City)
  serviceAreasBn: [
    "সাহেব বাজার", "মতিহার ও কাজলা", "তালাইমারী", "শিরোইল ও স্টেশন রোড", "লক্ষ্মীপুর", "উপশহর", "বোয়ালিয়া ও কোর্ট", "রানীবাজার", "ভদ্রা",
  ],

  // Operating hours
  businessHoursBn: "প্রতিদিন সকাল ৮:০০ টা হতে রাত ১০:০০ টা পর্যন্ত",
  emergencySupportBn: "জরুরি প্রয়োজনে ফোনে যোগাযোগ সাপেক্ষে দ্রুত টেকনিশিয়ান সমন্বয়",

  websiteUrl: "https://yourdomain.com",
  facebookPageUrl: "https://facebook.com/yourbrand",
};
```

---

## 🏷️ How to Update Service Pricing

Open `src/data/pricing.ts`. Each item follows the strict typed schema:

```typescript
{
  id: "ac-master-wash",
  category: "ac",
  categoryNameBn: "এসি সার্ভিসিং ও মেরামত",
  nameBn: "এসি মাস্টার ওয়াশ সার্ভিসিং (ইনডোর ও আউটডোর)",
  priceType: "starting_at", // "starting_at" | "fixed" | "quote_only"
  price: 1200,              // Set verified number or null for quote-only
  unitBn: "প্রতি ইউনিট",
  includesBn: ["জেট ওয়াশ", "ড্রেন পরিষ্কার", "ফিল্টার ডিসইনফেকশন"],
  excludesBn: ["গ্যাস চার্জ", "নতুন পার্টস"],
  visitFee: null,           // e.g. 200 or null
  notesBn: "এসির টনেজ ও অবস্থানের ওপর খরচ নির্ভর করে।",
  lastUpdated: "2025-01-20",
  published: true,          // Set to true to show on verified lists
}
```

---

## 🚀 How to Run Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Run code linting**:
   ```bash
   npm run lint
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🌐 How to Deploy to Vercel

1. Push your code to a GitHub, GitLab, or Bitbucket repository.
2. Sign in to [Vercel](https://vercel.com).
3. Click **Add New Project** and import your repository.
4. Framework Preset will be automatically detected as **Next.js**.
5. Click **Deploy**. Vercel will build the 24 static pages and deliver them across global CDNs with fast response times.
