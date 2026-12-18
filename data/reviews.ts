import { siteConfig } from "@/lib/site";
export type CustomerReview = {
  approved: boolean; customerDisplayName: string; text: string; rating: number;
  source: string; reviewedAt?: string; sourceUrl: string;
};
// No reviews are published until genuine owner-approved data and verified Google links exist.
export const customerReviews: readonly CustomerReview[] = [];
export function isGoogleUrl(value: string) {
  try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password && ["google.com", "www.google.com", "maps.google.com", "search.google.com", "maps.app.goo.gl", "g.page"].includes(url.hostname); } catch { return false; }
}
export const googleReviewsReady = siteConfig.googleLinksVerified && isGoogleUrl(siteConfig.googleBusinessProfileUrl) && isGoogleUrl(siteConfig.googleReviewUrl);
export const approvedReviews = googleReviewsReady ? customerReviews.filter((review) => review.approved && review.customerDisplayName.trim() && review.text.trim() && review.source.trim() && Number.isInteger(review.rating) && review.rating >= 1 && review.rating <= 5 && isGoogleUrl(review.sourceUrl) && (!review.reviewedAt || (/^\d{4}-\d{2}-\d{2}$/.test(review.reviewedAt) && !Number.isNaN(Date.parse(review.reviewedAt)) && new Date(review.reviewedAt).toISOString().slice(0, 10) === review.reviewedAt))) : [];
