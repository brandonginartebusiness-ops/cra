import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Pricing() {
  return (
    <section className="bg-cra-card py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label="Know what to expect" heading="Start with a free claim review." subheading="Understand the next step and the terms of representation before you decide." />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-cra-border bg-cra-bg p-7 sm:p-9">
            <h3 className="font-serif text-2xl text-cra-text">Your first conversation</h3>
            <p className="mt-4 leading-relaxed text-cra-muted">Tell us what happened, where the property is, and the current claim status. We’ll review the information you have and discuss whether Claim Remedy can help.</p>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-cra-muted"><li>No charge for the initial claim review</li><li>Questions about new, open, denied, or underpaid claims</li><li>A clear explanation of any documents needed next</li></ul>
          </article>
          <article className="rounded-2xl border border-cra-blue/30 bg-cra-bg p-7 sm:p-9">
            <h3 className="font-serif text-2xl text-cra-text">If you choose representation</h3>
            <p className="mt-4 leading-relaxed text-cra-muted">For claim representation, Claim Remedy works on a contingency basis: no recovery, no fee. The written agreement explains the applicable fee and scope of services for your claim.</p>
            <p className="mt-3 text-sm leading-relaxed text-cra-muted">An appraisal engagement has its own scope and fee terms, explained separately in writing.</p>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-cra-muted"><li>Review the fee terms before signing</li><li>Property damage documentation and claim preparation</li><li>Communication and negotiation with the insurer</li></ul>
          </article>
        </div>
        <div className="mt-8 text-center">
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full bg-cra-blue px-7 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cra-blue">Request my free claim review</Link>
          <p className="mx-auto mt-4 max-w-3xl text-xs leading-relaxed text-cra-muted">Coverage and outcomes depend on the policy and facts of the loss. A review does not guarantee payment or a specific settlement.</p>
        </div>
      </div>
    </section>
  );
}
