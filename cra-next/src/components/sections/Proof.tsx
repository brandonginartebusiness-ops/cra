import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  { title: "Photos and damage details", text: "Document the affected areas and organize the available information about the loss." },
  { title: "The claim record", text: "Review the policy, insurer correspondence, estimates, and other documents relevant to the claim." },
  { title: "Clear communication", text: "Explain the next steps and help the property owner understand questions about the insurer’s response." },
];

export default function Proof() {
  return (
    <section className="bg-cra-bg py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="Our approach" heading="Build a clear record of the damage." subheading="Good documentation helps explain the loss and the questions that need to be addressed." />
        <div className="mt-8 grid gap-5 md:grid-cols-3">{steps.map((step) => <article key={step.title} className="rounded-2xl border border-cra-border bg-cra-card p-6"><h3 className="text-xl font-semibold text-cra-text">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-cra-muted">{step.text}</p></article>)}</div>
        <div className="mt-6 text-center"><Link href="/client-stories/charlie-roof-claim-documentation" className="inline-flex min-h-11 items-center font-semibold text-cra-blue underline underline-offset-4">Read a client’s account of this process →</Link></div>
      </div>
    </section>
  );
}
