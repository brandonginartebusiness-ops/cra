import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import SectionHeading from "@/components/ui/SectionHeading";
import ClientStoryCard from "@/components/ui/ClientStoryCard";
import { clientStories } from "@/data/client-stories";
import { googleReviewsCheckedAt, googleReviewsCheckedLabel, googleReviewsUrl } from "@/data/reviews";

export const metadata: Metadata = {
  title: "Client Stories | Florida Property Claim Support",
  description: "Read client accounts of roof claim documentation, a denied claim, and clear communication with Claim Remedy Adjusters, with links to the source Google reviews.",
  alternates: { canonical: "https://claimremedyadjusters.com/client-stories" },
  openGraph: {
    title: "Client Stories — Claim Remedy Adjusters",
    description: "Client accounts of documentation, communication, and property claim support, with source Google reviews.",
    url: "https://claimremedyadjusters.com/client-stories",
    images: ["/opengraph-image"],
  },
};

export default function ClientStoriesPage() {
  return (
    <div className="bg-cra-bg pb-20 pt-36">
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Client stories", path: "/client-stories" }]} />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading as="h1" label="In our clients’ words" heading="What support looks like during a claim." subheading="These accounts describe clients’ experiences with Claim Remedy. Each story links to the Google review or reviewer profile it is based on." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">{clientStories.map((story) => <ClientStoryCard key={story.slug} story={story} />)}</div>
        <aside className="mx-auto mt-10 max-w-3xl rounded-2xl border border-cra-border bg-cra-card p-6 text-sm leading-relaxed text-cra-muted">
          <h2 className="font-semibold text-cra-text">About these stories</h2>
          <p className="mt-2">These are summaries of client reviews, not independently audited claim files. We do not attach settlement amounts or property locations that the reviews do not establish. The review collection was last checked on <time dateTime={googleReviewsCheckedAt}>{googleReviewsCheckedLabel}</time>.</p>
          <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center font-semibold text-cra-blue underline underline-offset-4">See current reviews on Google <span className="sr-only">(opens in a new tab)</span> ↗</a>
        </aside>
        <div className="mt-12 text-center">
          <h2 className="font-serif text-3xl text-cra-text">Have a claim question of your own?</h2>
          <p className="mt-3 text-cra-muted">Tell us what happened and where you are in the process.</p>
          <Link href="/contact" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-cra-blue px-7 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cra-blue">Request a free claim review</Link>
        </div>
      </div>
    </div>
  );
}
