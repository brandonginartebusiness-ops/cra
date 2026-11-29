import Link from "next/link";
import { allReviews, googleReviewsUrl, googleRating, googleReviewsCheckedAt, googleReviewsCheckedLabel, totalGoogleReviewCount } from "@/data/reviews";
import SectionHeading from "@/components/ui/SectionHeading";
import ReviewCard from "@/components/ui/ReviewCard";

export default function Reviews() {
  const reviews = ["joralix", "ruth-garcia", "alexis-torres"].map((id) => allReviews.find((review) => review.id === id)!);
  return (
    <section id="testimonials" className="bg-cra-bg py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="Client feedback" heading="What clients say about Claim Remedy." />
        <p className="mt-5 text-center text-sm text-cra-muted">Google listing snapshot: {googleRating.toFixed(1)}/5 from {totalGoogleReviewCount} reviews, checked <time dateTime={googleReviewsCheckedAt}>{googleReviewsCheckedLabel}</time>.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">{reviews.map((review) => <ReviewCard key={review.id} review={review} />)}</div>
        <div className="mt-7 flex flex-wrap justify-center gap-5">
          <Link href="/reviews" className="inline-flex min-h-11 items-center font-semibold text-cra-blue underline underline-offset-4">Browse selected reviews →</Link>
          <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-cra-blue underline underline-offset-4">See current reviews on Google <span className="sr-only">(opens in a new tab)</span> ↗</a>
        </div>
      </div>
    </section>
  );
}
