import Link from "next/link";
import { caseResults } from "@/data/results";
import { featuredReviews } from "@/data/reviews";
import SectionHeading from "@/components/ui/SectionHeading";

const featuredTypes = ["Commercial Loss", "Hurricane Claim", "Roof Claim", "Denied Claim"];
const wins = featuredTypes.map(type => caseResults.find(result => result.type === type)).filter(result => result !== undefined);
const currency = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
const charlieReview = featuredReviews.find(review => review.id === "charlie-ramos")!;

// Account paraphrased from public/images/review-roof-charlie.jpg.
// Project gallery photos are not attributed to this customer's claim.
const storySteps = [
  { title: "The damage", text: "Charlie described roof damage after the June 2024 rainstorms and feeling overwhelmed by the claim." },
  { title: "The support", text: "Eddy explained the process, gathered documentation and photos, met with the insurance adjuster, and kept Charlie updated." },
  { title: "The outcome", text: "In his review, Charlie said the settlement covered the roof damage and described the experience as a smooth, successful result." },
];

export default function RecentWins() {
  return (
    <section id="recent-wins" className="bg-cra-card py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="Selected claim results" heading="A stronger case. A better outcome." subheading="See how the initial offers compare with the amounts recovered in these client cases." />
        <article aria-labelledby="featured-story-title" className="mt-8 grid overflow-hidden rounded-2xl border border-cra-border lg:grid-cols-[1fr_1.1fr]">
          <div className="bg-cra-navy p-6 text-cra-on-dark sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cra-sky">A client’s experience · Roof claim</p>
            <h3 id="featured-story-title" className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">From an overwhelming claim to a clear next step.</h3>
            <blockquote className="mt-6 border-l-2 border-cra-sky pl-5 text-base leading-relaxed text-cra-on-dark-muted">“He was proactive, thorough, and always on my side.”</blockquote>
            <p className="mt-4 text-sm font-semibold">Charlie Ramos</p>
            <a href={charlieReview.reviewUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm text-cra-sky underline underline-offset-4">View Charlie on Google <span className="sr-only">(opens in a new tab)</span><span aria-hidden="true">↗</span></a>
          </div>
          <ol className="divide-y divide-cra-border bg-cra-bg px-6 sm:px-10">
            {storySteps.map((step, index) => (
              <li key={step.title} className="flex gap-4 py-6 sm:py-7">
                <span className="pt-1 text-xs font-semibold tabular-nums text-cra-blue" aria-hidden="true">0{index + 1}</span>
                <div><h4 className="font-semibold text-cra-text">{step.title}</h4><p className="mt-2 text-sm leading-relaxed text-cra-muted">{step.text}</p></div>
              </li>
            ))}
          </ol>
        </article>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {wins.map(result => (
            <article key={result.type} className="rounded-2xl border border-cra-border bg-cra-bg p-5">
              <h3 className="text-sm font-semibold text-cra-blue">{result.type}</h3>
              <dl className="mt-4 grid grid-cols-[1fr_auto] gap-3 lg:grid-cols-1">
                <div>
                  <dt className="text-xs text-cra-muted">Initial offer</dt>
                  <dd className="mt-1 text-lg font-medium tabular-nums text-cra-muted">{result.initialLabel ?? currency(result.initial ?? 0)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-cra-blue">Recovered</dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-cra-text">{currency(result.recovered)}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/reviews" className="inline-flex min-h-11 items-center text-sm font-semibold text-cra-blue underline underline-offset-4">Explore client reviews and case results →</Link>
          <p className="mx-auto mt-4 max-w-3xl text-xs leading-relaxed text-cra-muted">Results depend on each policy, coverage, and the facts of the claim. These individual outcomes do not guarantee future results.</p>
        </div>
      </div>
    </section>
  );
}
