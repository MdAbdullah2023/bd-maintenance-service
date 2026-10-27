import { ReviewItem, ReviewStats } from "@/types/review";
import { initialReviewsData, calculateReviewStats } from "@/data/reviews";

const STORAGE_KEY = "rajshahi_maintenance_reviews_v1";

export function getStoredReviews(): ReviewItem[] {
  if (typeof window === "undefined") {
    return initialReviewsData;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return initialReviewsData;
    }
    const userReviews: ReviewItem[] = JSON.parse(raw);
    return [...userReviews, ...initialReviewsData];
  } catch {
    return initialReviewsData;
  }
}

export function saveCustomerReview(
  newReviewData: Omit<ReviewItem, "id" | "date" | "verified">
): ReviewItem {
  const currentDate = new Intl.DateTimeFormat("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  const newReview: ReviewItem = {
    ...newReviewData,
    id: `user-rev-${Date.now()}`,
    date: currentDate,
    verified: true,
  };

  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const currentList: ReviewItem[] = raw ? JSON.parse(raw) : [];
      currentList.unshift(newReview);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentList));
    } catch (e) {
      console.error("Failed to save review in localStorage", e);
    }
  }

  return newReview;
}

export function getReviewsByService(
  serviceSlug: string,
  allReviews: ReviewItem[]
): ReviewItem[] {
  if (!serviceSlug || serviceSlug === "all") {
    return allReviews;
  }
  return allReviews.filter((r) => r.serviceSlug === serviceSlug);
}

export function getStatsForService(
  serviceSlug: string,
  allReviews: ReviewItem[]
): ReviewStats {
  const serviceReviews = getReviewsByService(serviceSlug, allReviews);
  return calculateReviewStats(serviceReviews);
}
