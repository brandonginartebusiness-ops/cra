import Link from "next/link";
import type { CaseResult } from "@/data/results";

interface Props {
  citySlug: string;
  caseResult: CaseResult;
}

export default function CityCaseResultCard({ caseResult }: Props) {
  return (
    <article className="rounded-2xl border border-cra-border bg-cra-card p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-cra-blue">{caseResult.type} · Client account</p>
      <p className="mt-4 leading-relaxed text-cra-muted">{caseResult.summary}</p>
      <p className="mt-4 font-semibold text-cra-text">{caseResult.review.author}</p>
      <p className="mt-2 text-xs leading-relaxed text-cra-muted">A client experience with Claim Remedy. The review does not establish that this property is in the city described on this page.</p>
      <Link href={`/client-stories/${caseResult.storySlug}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-cra-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cra-blue">Read the client’s account and source →</Link>
    </article>
  );
}
