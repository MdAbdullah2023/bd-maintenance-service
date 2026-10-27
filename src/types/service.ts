export type ServiceCategorySlug =
  | "ac-repair"
  | "geyser-services"
  | "electrical-services"
  | "plumbing-sanitary"
  | "solar-services"
  | "water-pump-repair"
  | "ips-ups-inverter"
  | "washing-machine-repair"
  | "refrigerator-repair"
  | "home-maintenance";

export interface ServiceItem {
  id: string;
  slug: ServiceCategorySlug;
  titleBn: string;
  titleEn: string;
  shortDescBn: string;
  fullDescBn: string;
  iconName: string;
  badgeBn?: string;
  startingPrice: number | null;
  startingPriceUnitBn?: string;
  imageUrl: string;
  imageAltBn: string;
  popular: boolean;
  commonProblemsBn: string[];
  serviceTypesBn: {
    titleBn: string;
    descriptionBn: string;
    estimatedCostBn?: string;
  }[];
  includesBn: string[];
  excludesBn: string[];
  customerGuidanceBn: string[];
  relatedServiceSlugs: ServiceCategorySlug[];
}
