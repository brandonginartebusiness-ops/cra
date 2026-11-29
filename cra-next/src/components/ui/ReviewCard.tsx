import { type GoogleReview } from "@/data/reviews";
import StarRating from "@/components/ui/StarRating";

export default function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-cra-border bg-cra-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <StarRating count={review.rating} className="text-sm" />
        {review.claimType && <span className="text-xs font-semibold uppercase tracking-wide text-cra-blue">{review.claimType} claim</span>}
      </div>
      <blockquote className="flex-1 whitespace-pre-line text-sm leading-relaxed text-cra-muted">{review.text ? <>“{review.text}”</> : "Five-star rating · No written review"}</blockquote>
      <div>
        <p className="font-semibold text-cra-text">{review.author}</p>
        <p className="mt-1 text-xs text-cra-muted">Google review{review.isExcerpt ? " excerpt" : ""}{review.timeAgo ? ` · ${review.timeAgo}` : ""}</p>
      </div>
      <a href={review.reviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-cra-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cra-blue">
        {review.sourceType === "profile" ? "View reviewer on Google" : "Read original Google review"} <span className="sr-only">(opens in a new tab)</span> ↗
      </a>
    </article>
  );
}
