import { processSteps } from "@/data/process";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Process() {
  return (
    <section id="process" className="bg-cra-bg-secondary py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="How it works" heading="Clear guidance at every step." />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map(step => (
            <li key={step.step} className="rounded-2xl border border-cra-border bg-cra-card p-7">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cra-blue/10 text-sm font-semibold text-cra-blue-text" aria-hidden="true">{step.step}</span>
              <h3 className="mt-6 text-lg font-semibold text-cra-text">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cra-muted">{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 text-center">
          <a href="/do-i-need-a-public-adjuster" className="inline-flex min-h-11 items-center text-sm font-semibold text-cra-blue underline underline-offset-4">Not sure you need a public adjuster? Find out →</a>
        </div>
      </div>
    </section>
  );
}
