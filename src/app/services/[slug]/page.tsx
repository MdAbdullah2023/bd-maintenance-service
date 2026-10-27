import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { servicesData } from "@/data/services";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";
import {
  constructMetadata,
  buildServiceSchema,
  buildBreadcrumbSchema,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

interface PageProps {
  params: {
    slug: string;
  };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const service = servicesData.find((s) => s.slug === params.slug);

  if (!service) {
    return constructMetadata({
      title: "সার্ভিস পাওয়া যায়নি",
      description: "অনুরোধকৃত সার্ভিসটি পাওয়া যায়নি।",
    });
  }

  return constructMetadata({
    title: `${service.titleBn} (${service.titleEn})`,
    description: service.shortDescBn,
    path: `/services/${service.slug}`,
    keywords: [
      service.titleBn,
      service.titleEn,
      ...service.commonProblemsBn.slice(0, 3),
    ],
  });
}

export default function ServiceDetailPage({ params }: PageProps) {
  const service = servicesData.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const serviceSchema = buildServiceSchema(
    service.titleBn,
    service.shortDescBn,
    service.slug
  );

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "হোম", url: siteConfig.websiteUrl },
    { name: "সার্ভিসসমূহ", url: `${siteConfig.websiteUrl}/services` },
    { name: service.titleBn, url: `${siteConfig.websiteUrl}/services/${service.slug}` },
  ]);

  return (
    <>
      {/* Structured SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <ServiceDetailView service={service} />
    </>
  );
}
