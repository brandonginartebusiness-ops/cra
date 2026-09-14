import { featuredReviews, type GoogleReview } from "@/data/reviews";

export interface CaseResult {
  type: string;
  initial?: number;
  initialLabel?: string;
  recovered: number;
  review?: GoogleReview & { googleReviewUrl: string };
}

const caseReview = (id: string): CaseResult["review"] => {
  const review = featuredReviews.find((item) => item.id === id);
  return review ? { ...review, googleReviewUrl: review.reviewUrl } : undefined;
};

export const caseResults: CaseResult[] = [
  {
    type: "Hurricane Claim",
    initial: 18400,
    recovered: 147000,
    review: caseReview("judy-vasquez"),
  },
  {
    type: "Water Claim",
    initial: 5200,
    recovered: 42800,
    review: caseReview("bettynas-creative"),
  },
  {
    type: "Roof Claim",
    initial: 12600,
    recovered: 89400,
    review: caseReview("charlie-ramos"),
  },
  {
    type: "Mold Claim",
    initial: 3800,
    recovered: 28500,
    review: caseReview("charles-jacque"),
  },
  {
    type: "Denied Claim",
    initialLabel: "$0",
    recovered: 67200,
    review: caseReview("mayra-peralta"),
  },
  {
    type: "Commercial Loss",
    initial: 22100,
    recovered: 156800,
  },
];
