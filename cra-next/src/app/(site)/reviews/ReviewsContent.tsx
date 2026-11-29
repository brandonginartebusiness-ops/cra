"use client";

import { useState } from "react";
import Link from "next/link";
import { allReviews, googleReviewsUrl, googleRating, googleReviewsCheckedAt, googleReviewsCheckedLabel, totalGoogleReviewCount } from "@/data/reviews";
import { clientStories } from "@/data/client-stories";
import StarRating from "@/components/ui/StarRating";
import ReviewCard from "@/components/ui/ReviewCard";
import ClientStoryCard from "@/components/ui/ClientStoryCard";

const filters = [
  { key: "all", label: "All" },
  { key: "hurricane", label: "Hurricane" },
  { key: "water", label: "Water" },
  { key: "roof", label: "Roof" },
  { key: "mold", label: "Mold" },
  { key: "denied", label: "Denied" },
  { key: "commercial", label: "Commercial" },
] as const;
type FilterKey = (typeof filters)[number]["key"];

export default function ReviewsContent() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const filtered = activeFilter === "all" ? allReviews : allReviews.filter((review) => review.claimType === activeFilter);

  return (
    <section className="bg-cra-bg py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-cra-blue">Client reviews &amp; stories</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-cra-text sm:text-5xl">Hear directly from our clients.</h1>
          <p className="mt-5 text-lg leading-relaxed text-cra-muted">Read selected Google reviews in their original wording, and learn how clients describe the support they received during their claims.</p>
          <div className="mt-7 rounded-2xl border border-cra-border bg-cra-card p-6">
            <div className="flex flex-wrap items-center justify-center gap-3"><strong className="text-3xl text-cra-text">{googleRating.toFixed(1)}/5</strong><StarRating count={googleRating} /><span className="text-cra-muted">{totalGoogleReviewCount} Google reviews</span></div>
            <p className="mt-3 text-sm text-cra-muted">Listing snapshot checked <time dateTime={googleReviewsCheckedAt}>{googleReviewsCheckedLabel}</time>. This is a saved snapshot, not a live feed.</p>
            <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center font-semibold text-cra-blue underline underline-offset-4">See the current rating and all reviews on Google <span className="sr-only">(opens in a new tab)</span> ↗</a>
          </div>
          <a href="#reviews-list" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-cra-blue underline underline-offset-4">Jump to reviews ↓</a>
        </header>

        <section className="mt-14" aria-labelledby="client-stories-title">
          <h2 id="client-stories-title" className="font-serif text-3xl text-cra-text">Client accounts, with the source included.</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-cra-muted">These stories draw only from the linked reviews. They describe individual experiences and do not promise a settlement or a particular outcome.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">{clientStories.map((story) => <ClientStoryCard key={story.slug} story={story} />)}</div>
        </section>

        <section id="reviews-list" className="mt-14 scroll-mt-28" aria-labelledby="review-list-title">
          <h2 id="review-list-title" className="font-serif text-3xl text-cra-text">Selected Google reviews</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-cra-muted">Original wording is preserved; shorter excerpts are labeled. Links open either the review itself or the reviewer’s Google profile, as indicated. This selection is smaller than the total review count above.</p>
          <div className="my-6 flex flex-wrap gap-2" role="group" aria-label="Filter reviews by claim type">
            {filters.map((filter) => <button key={filter.key} type="button" aria-pressed={activeFilter === filter.key} onClick={() => setActiveFilter(filter.key)} className={`min-h-11 rounded-full border px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cra-blue ${activeFilter === filter.key ? "border-cra-blue bg-cra-blue text-white" : "border-cra-border bg-cra-card text-cra-text hover:border-cra-blue"}`}>{filter.label}</button>)}
          </div>
          <p className="mb-4 text-sm text-cra-muted" aria-live="polite">{filtered.length} selected {filtered.length === 1 ? "review" : "reviews"} shown</p>
          <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map((review) => <ReviewCard key={review.id} review={review} />)}</div>
          {filtered.length === 0 && <p className="py-8 text-cra-muted">No selected reviews in this category.</p>}
        </section>

        <div className="mt-14 rounded-2xl bg-cra-navy p-8 text-center text-cra-on-dark">
          <h2 className="font-serif text-3xl">Ready to discuss your property claim?</h2>
          <p className="mt-3 text-cra-on-dark-muted">Start with a free review of your damage and claim status.</p>
          <Link href="/contact" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-cra-blue px-7 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cra-sky">Request a free claim review</Link>
        </div>
      </div>
    </section>
  );
}
