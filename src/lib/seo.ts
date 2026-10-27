import { Metadata } from "next";
import { siteConfig } from "./site-config";

interface MetadataProps {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  openGraphImage?: string;
}

export function constructMetadata({
  title,
  description = siteConfig.brandDescriptionBn,
  path = "",
  keywords = [],
  openGraphImage,
}: MetadataProps = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${siteConfig.brandName}`
    : `${siteConfig.brandName} - ${siteConfig.brandTaglineBn}`;

  const url = `${siteConfig.websiteUrl}${path}`;

  const defaultKeywords = [
    "মিস্ত্রি সার্ভিস রাজশাহী",
    "এসি সার্ভিসিং ও মেরামত রাজশাহী",
    "ইলেকট্রিশিয়ান রাজশাহী",
    "প্লাম্বার সার্ভিস রাজশাহী",
    "গিজার ইনস্টলেশন রাজশাহী",
    "পানির মোটর মেরামত রাজশাহী",
    "হোম মেইনটেন্যান্স রাজশাহী",
    siteConfig.brandName,
  ];

  return {
    title: fullTitle,
    description,
    keywords: [...defaultKeywords, ...keywords],
    authors: [{ name: siteConfig.brandName }],
    creator: siteConfig.brandName,
    metadataBase: new URL(siteConfig.websiteUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.brandName,
      locale: "bn_BD",
      type: "website",
      images: openGraphImage ? [{ url: openGraphImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: openGraphImage ? [openGraphImage] : undefined,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

/**
 * Builds JSON-LD structured data for LocalBusiness based strictly on configured data.
 */
export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.brandName,
    description: siteConfig.brandDescriptionBn,
    url: siteConfig.websiteUrl,
    telephone: siteConfig.phoneNumber,
    areaServed: siteConfig.serviceAreasBn.map((area) => ({
      "@type": "AdministrativeArea",
      name: `${area}, রাজশাহী`,
    })),
    openingHours: "Mo-Su 08:00-22:00",
    priceRange: "$$",
  };
}

/**
 * Builds JSON-LD structured data for a specific service.
 */
export function buildServiceSchema(serviceTitleBn: string, descriptionBn: string, slug: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: serviceTitleBn,
    name: serviceTitleBn,
    description: descriptionBn,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: siteConfig.brandName,
      telephone: siteConfig.phoneNumber,
      url: siteConfig.websiteUrl,
    },
    areaServed: siteConfig.serviceAreasBn.map((area) => ({
      "@type": "AdministrativeArea",
      name: `${area}, রাজশাহী`,
    })),
    url: `${siteConfig.websiteUrl}/services/${slug}`,
  };
}

/**
 * Builds JSON-LD structured data for Breadcrumbs.
 */
export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
