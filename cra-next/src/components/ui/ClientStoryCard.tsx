import Link from "next/link";
import type { ClientStory } from "@/data/client-stories";

export default function ClientStoryCard({ story }: { story: ClientStory }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-cra-border bg-cra-card p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-cra-blue">{story.category} · Client account</p>
      <h3 className="mt-4 font-serif text-2xl leading-snug text-cra-text">{story.title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-cra-muted">{story.summary}</p>
      <p className="mt-5 text-sm font-semibold text-cra-text">{story.review.author}</p>
      <Link href={`/client-stories/${story.slug}`} className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-semibold text-cra-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cra-blue">
        Read {story.review.author.split(" ")[0]}’s story <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
