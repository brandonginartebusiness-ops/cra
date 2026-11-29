import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { clientStories, getClientStory } from "@/data/client-stories";
import { googleReviewsCheckedAt, googleReviewsCheckedLabel } from "@/data/reviews";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clientStories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = getClientStory((await params).slug);
  if (!story) notFound();
  const url = `https://claimremedyadjusters.com/client-stories/${story.slug}`;
  return {
    title: `${story.review.author}’s Client Story`,
    description: story.summary,
    alternates: { canonical: url },
    openGraph: { title: story.title, description: story.summary, url, images: ["/opengraph-image"] },
  };
}

export default async function ClientStoryPage({ params }: Props) {
  const story = getClientStory((await params).slug);
  if (!story) notFound();
  return (
    <article className="bg-cra-bg pb-20 pt-36">
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Client stories", path: "/client-stories" }, { name: story.review.author, path: `/client-stories/${story.slug}` }]} />
      <div className="mx-auto max-w-4xl px-6">
        <Link href="/client-stories" className="inline-flex min-h-11 items-center text-sm font-semibold text-cra-blue underline underline-offset-4">← All client stories</Link>
        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-cra-blue">{story.category} · Client account</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-cra-text sm:text-5xl">{story.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-cra-muted">{story.summary}</p>
        <p className="mt-4 text-sm text-cra-muted">Based on a Google review by <strong className="text-cra-text">{story.review.author}</strong>{story.review.timeAgo ? ` · ${story.review.timeAgo}` : ""}</p>
        <div className="mt-10 space-y-7">{story.highlights.map((highlight) => (
          <section key={highlight.title}>
            <h2 className="font-serif text-2xl text-cra-text">{highlight.title}</h2>
            <p className="mt-3 leading-relaxed text-cra-muted">{highlight.text}</p>
          </section>
        ))}</div>
        <figure className="mt-10 rounded-2xl border border-cra-border bg-cra-card p-6 sm:p-8">
          <h2 className="font-semibold text-cra-text">In {story.review.author.split(" ")[0]}’s own words</h2>
          <blockquote className="mt-5 whitespace-pre-line border-l-2 border-cra-blue pl-5 leading-relaxed text-cra-muted">“{story.review.text}”</blockquote>
          <figcaption className="mt-5 text-sm font-semibold text-cra-text">{story.review.author} · Google review{story.review.isExcerpt ? " excerpt" : ""}</figcaption>
          <a href={story.review.reviewUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center font-semibold text-cra-blue underline underline-offset-4">{story.review.sourceType === "profile" ? "View reviewer on Google" : "Read the original Google review"} <span className="sr-only">(opens in a new tab)</span> ↗</a>
        </figure>
        <aside className="mt-8 text-sm leading-relaxed text-cra-muted">
          <h2 className="font-semibold text-cra-text">Source and scope</h2>
          <p className="mt-2">{story.sourceNote}</p>
          <p className="mt-2">Review collection last checked <time dateTime={googleReviewsCheckedAt}>{googleReviewsCheckedLabel}</time>. A client’s experience does not guarantee another claim’s outcome.</p>
        </aside>
        <section className="mt-10 rounded-2xl bg-cra-navy p-7 text-cra-on-dark sm:p-9">
          <h2 className="font-serif text-3xl">Get a clear next step for your claim.</h2>
          <p className="mt-3 leading-relaxed text-cra-on-dark-muted">We can review the damage, your claim status, and the documents you already have.</p>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link href="/contact" className="inline-flex min-h-12 items-center rounded-full bg-cra-blue px-6 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cra-sky">Free claim review</Link>
            <Link href={story.serviceHref} className="inline-flex min-h-12 items-center text-cra-sky underline underline-offset-4">{story.serviceLabel} →</Link>
          </div>
        </section>
      </div>
    </article>
  );
}
