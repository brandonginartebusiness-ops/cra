import Link from "next/link";
import { caseResults } from "@/data/results";
import SectionHeading from "@/components/ui/SectionHeading";

const featuredTypes = ["Commercial Loss", "Hurricane Claim", "Roof Claim", "Denied Claim"];
const wins = featuredTypes.map(type => caseResults.find(result => result.type === type)).filter(result => result !== undefined);
const currency = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

export default function RecentWins() {
  return (
    <section id="recent-wins" className="bg-cra-card py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="Selected claim results" heading="A stronger case. A better outcome." subheading="See how the initial offers compare with the amounts recovered in these client cases." />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {wins.map(result => (
            <article key={result.type} className="rounded-2xl border border-cra-border bg-cra-bg p-6 sm:p-8">
              <h3 className="text-sm font-semibold text-cra-blue">{result.type}</h3>
              <dl className="mt-5 grid grid-cols-2 gap-4 border-b border-cra-border pb-6">
                <div>
                  <dt className="text-xs text-cra-muted">Initial offer</dt>
                  <dd className="mt-2 text-2xl font-medium tabular-nums text-cra-muted">{result.initialLabel ?? currency(result.initial ?? 0)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-cra-blue">Recovered</dt>
                  <dd className="mt-2 text-3xl font-semibold tracking-tight tabular-nums text-cra-text sm:text-4xl">{currency(result.recovered)}</dd>
                </div>
              </dl>
              <blockquote className="mt-5 text-sm leading-relaxed text-cra-muted">“{result.review.text}”</blockquote>
              <p className="mt-3 text-sm font-semibold text-cra-text">{result.review.author}</p>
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
