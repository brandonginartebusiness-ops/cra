import Link from "next/link";
import { clientStories } from "@/data/client-stories";
import SectionHeading from "@/components/ui/SectionHeading";
import ClientStoryCard from "@/components/ui/ClientStoryCard";

export default function RecentWins() {
  return (
    <section id="recent-wins" className="bg-cra-bg py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="In our clients’ words" heading="Real people. A clearer claim process." subheading="Read how clients describe the documentation, communication, and support they received from Claim Remedy." />
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {clientStories.map((story) => <ClientStoryCard key={story.slug} story={story} />)}
        </div>
        <div className="mt-8 text-center">
          <Link href="/reviews" className="inline-flex min-h-11 items-center text-sm font-semibold text-cra-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cra-blue">Explore selected Google reviews →</Link>
          <p className="mx-auto mt-3 max-w-3xl text-xs leading-relaxed text-cra-muted">Stories are based on linked client reviews. Individual experiences and outcomes vary by policy, coverage, and claim facts.</p>
        </div>
      </div>
    </section>
  );
}
