export type PricingType = "fixed" | "starting_at" | "quote_only";

export interface PricingItem {
  id: string;
  category: string;
  categoryNameBn: string;
  nameBn: string;
  priceType: PricingType;
  price: number | null;
  unitBn: string;
  includesBn: string[];
  excludesBn: string[];
  visitFee: number | null;
  visitFeeNoteBn?: string;
  notesBn: string;
  lastUpdated: string | null;
  published: boolean;
}
