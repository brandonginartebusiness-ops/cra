import type { Metadata } from "next";
import Link from "next/link";
import About from "@/components/sections/About";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Eddy D Gomez | Florida Public Adjuster",
  description: "Meet Eddy D Gomez at Claim Remedy Adjusters. Learn about his role, Florida license W549958, the Miami Lakes office, and the property claim review process.",
  openGraph: {
    title: "Meet Eddy D Gomez — Claim Remedy Adjusters",
    description: "Property claim documentation and policyholder support from a Florida public adjuster based in Miami Lakes.",
    url: "https://claimremedyadjusters.com/about",
    images: ["/opengraph-image"],
  },
  alternates: { canonical: "https://claimremedyadjusters.com/about" },
};

const steps = [
  { title: "Understand your situation", text: "Start with the type of damage, when you noticed it, the property location, and whether a claim is new, open, denied, or already paid. Bring the policy and any letters or estimates you have." },
  { title: "Document the property damage", text: "The team reviews the available evidence and discusses inspection needs. Photos, damage descriptions, repair estimates, and relevant claim records help explain what happened and what needs attention." },
  { title: "Present and discuss the claim", text: "Eddy helps organize the claim documentation and communicates with the insurance company on your behalf. Questions about the insurer’s estimate or response are considered against the policy and the documented damage." },
  { title: "Keep you informed", text: "You remain part of the process. Ask about the next step, any information still needed, and the status of the insurer’s response. Timing and outcomes vary from claim to claim." },
];

export default function AboutPage() {
  return (
    <div className="bg-cra-bg pt-36">
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <header className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-cra-blue">About Claim Remedy Adjusters</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-cra-text sm:text-5xl">A clear point of contact for your property claim.</h1>
        <p className="mt-5 text-lg leading-relaxed text-cra-muted">Meet Eddy D Gomez and learn what working with a public adjuster involves before you decide on your next step.</p>
      </header>
      <About showProfileLink={false} />
      <div className="mx-auto max-w-5xl space-y-14 px-6 py-16">
        <section aria-labelledby="role-title">
          <h2 id="role-title" className="font-serif text-3xl text-cra-text">What Eddy’s role includes</h2>
          <p className="mt-5 leading-relaxed text-cra-muted">Claim Remedy represents the property owner during the insurance claim process. The work centers on inspecting and documenting damage, organizing the claim, and communicating with the insurer. It is different from the insurance company’s adjuster, who represents the insurer.</p>
          <p className="mt-4 leading-relaxed text-cra-muted">Public adjusting is also different from construction work or legal representation. Claim Remedy does not promise that a policy covers every loss or that a claim will settle for a particular amount. Your policy, the available evidence, and the facts of the loss determine the issues that need to be addressed.</p>
          <p className="mt-4 leading-relaxed text-cra-muted">The team works with residential and commercial property claims involving hurricane, water, fire, roof, and mold damage, as well as questions about denied or underpaid claims.</p>
          <Link href="/#services" className="mt-3 inline-flex min-h-11 items-center font-semibold text-cra-blue underline underline-offset-4">Explore the claim types we handle →</Link>
        </section>
        <section aria-labelledby="process-title">
          <h2 id="process-title" className="font-serif text-3xl text-cra-text">How the process works</h2>
          <ol className="mt-6 grid gap-5 md:grid-cols-2">{steps.map((step, index) => <li key={step.title} className="rounded-2xl border border-cra-border bg-cra-card p-6"><p className="text-sm font-semibold text-cra-blue">0{index + 1}</p><h3 className="mt-2 text-xl font-semibold text-cra-text">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-cra-muted">{step.text}</p></li>)}</ol>
        </section>
        <section aria-labelledby="questions-title">
          <h2 id="questions-title" className="font-serif text-3xl text-cra-text">Questions to ask before getting started</h2>
          <div className="mt-6 space-y-6 text-cra-muted">
            <div><h3 className="font-semibold text-cra-text">How can I check the license?</h3><p className="mt-2 leading-relaxed">Use Florida’s official license search to review the current record for Eddy D Gomez, license W549958, and Claim Remedy Adjusters, firm license G084250.</p><a href="https://licenseesearch.fldfs.com/" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center font-semibold text-cra-blue underline underline-offset-4">Open Florida DFS license search <span className="sr-only">(opens in a new tab)</span> ↗</a></div>
            <div><h3 className="font-semibold text-cra-text">What does the initial review cost?</h3><p className="mt-2 leading-relaxed">The initial claim review is free. Before you choose representation, discuss the proposed scope and fee terms and review the written agreement.</p></div>
            <div><h3 className="font-semibold text-cra-text">What should I bring?</h3><p className="mt-2 leading-relaxed">Have your policy, claim number if available, photos, repair estimates, and any letters or payment details from the insurer ready. Start with what you have; the team can explain what else would be useful.</p></div>
          </div>
        </section>
        <section className="rounded-2xl bg-cra-navy p-7 text-cra-on-dark sm:p-10">
          <h2 className="font-serif text-3xl">Talk through your next step.</h2>
          <p className="mt-4 leading-relaxed text-cra-on-dark-muted">Call (305) 733-1670 or request a free claim review. You can also read client accounts of the documentation and communication they received.</p>
          <div className="mt-6 flex flex-wrap gap-5"><Link href="/contact" className="inline-flex min-h-12 items-center rounded-full bg-cra-blue px-6 py-3 font-semibold text-white">Request a free claim review</Link><Link href="/client-stories" className="inline-flex min-h-12 items-center text-cra-sky underline underline-offset-4">Read client stories →</Link></div>
        </section>
      </div>
    </div>
  );
}
