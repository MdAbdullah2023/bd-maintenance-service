export interface ReviewItem {
  id: string;
  serviceSlug: string; // slug of the service e.g. "ac-repair", "all" for general
  serviceNameBn: string;
  customerNameBn: string;
  locationBn: string; // e.g. "সাহেব বাজার, রাজশাহী"
  rating: number; // 1 - 5 stars
  feedbackBn: string;
  date: string;
  verified?: boolean;
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: { [star: number]: number };
}
