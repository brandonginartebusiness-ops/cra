import { clientStories } from "@/data/client-stories";
import type { GoogleReview } from "@/data/reviews";

/** Compatibility projection for story cards. No settlement data is supplied. */
export interface CaseResult {
  type: string;
  storySlug: string;
  summary: string;
  review: GoogleReview & { googleReviewUrl: string };
}

export const caseResults: CaseResult[] = clientStories.map((story) => ({
  type: story.category,
  storySlug: story.slug,
  summary: story.summary,
  review: { ...story.review, googleReviewUrl: story.review.reviewUrl },
}));
