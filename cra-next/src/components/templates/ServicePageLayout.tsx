import Image from "next/image";
import Link from "next/link";
import LeadCaptureForm from "@/components/ui/LeadCaptureForm";
import ClientStoryCard from "@/components/ui/ClientStoryCard";
import ServicePageSchema from "@/components/seo/ServicePageSchema";
import { getStoryForClaimType } from "@/data/client-stories";
import { services } from "@/data/services";
import { serviceDetails } from "@/data/service-details";

export default function ServicePageLayout({ serviceSlug }: { serviceSlug: string }) {
  const detail = serviceDetails[serviceSlug];
  const service = services.find(item => item.href === `/services/${serviceSlug}`);
  const story = getStoryForClaimType(detail.storyType ?? "communication");
  const button = "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cra-blue";

  return <div className="bg-cra-bg pt-24">
    <ServicePageSchema title={detail.title} slug={serviceSlug} description={detail.subtitle} />
    <section className="border-b border-cra-border py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-2 text-xs text-cra-muted">
          <Link href="/" className="underline underline-offset-4">Home</Link><span>/</span>
          <Link href="/services" className="underline underline-offset-4">Services</Link><span>/</span><span>{detail.title}</span>
        </nav>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-cra-blue-text">Florida public adjusters · English & Spanish</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-cra-text md:text-6xl">{detail.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cra-muted">{detail.subtitle}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#lead-form" className={`${button} bg-cra-blue text-white hover:bg-blue-700`}>Get My Free Claim Review</a>
            <a href="tel:+13057331670" className={`${button} border border-cra-border bg-cra-card text-cra-text hover:bg-cra-bg-secondary`}>Call (305) 733-1670</a>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-cra-muted">Start with a conversation. We explain the scope and fees before you decide to engage us.</p>
        </div>
      </div>
    </section>
    <section className="py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="font-serif text-3xl text-cra-text">How we can help</h2>
          {detail.description.map(paragraph => <p key={paragraph} className="mt-5 text-base leading-relaxed text-cra-muted">{paragraph}</p>)}
          <h3 className="mt-8 text-xl font-semibold text-cra-text">What we review</h3>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-cra-muted">{detail.handles.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          {service && <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-cra-border"><Image src={service.image} alt={service.alt} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" /></div>
            <figcaption className="mt-3 text-xs leading-relaxed text-cra-muted">{service.image.startsWith("/images/projects/") ? "Photo provided by Claim Remedy Adjusters. Shown for damage documentation; not linked to a particular client review." : "Illustrative image. Not a photograph of a client’s claim."}</figcaption>
          </figure>}
          <aside className="mt-6 rounded-2xl border border-cra-border bg-cra-card p-6">
            <h2 className="text-lg font-semibold text-cra-text">What to have ready</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-cra-muted">{detail.documents.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="mt-5 text-xs leading-relaxed text-cra-muted">Missing a document? You can still contact us to discuss the next step.</p>
          </aside>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl px-6">
        <aside className="rounded-2xl border border-cra-border bg-cra-bg-secondary p-6 text-sm leading-relaxed text-cra-muted">
          <h2 className="mb-2 font-semibold text-cra-text">What your policy review covers</h2>
          <p>{detail.coverageNote}</p>
          <a href="https://myfloridacfo.com/division/consumers/storm/public-adjusters" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center font-semibold text-cra-blue-text underline underline-offset-4">Florida DFS: Understanding public adjusters ↗</a>
          {["water-damage", "storm-hurricane"].includes(serviceSlug) && <a href="https://www.floodsmart.gov/get-insured/eligibility" target="_blank" rel="noopener noreferrer" className="ml-0 inline-flex min-h-11 items-center font-semibold text-cra-blue-text underline underline-offset-4 sm:ml-6">NFIP: Understanding flood coverage ↗</a>}
        </aside>
      </div>
    </section>
    <section className="bg-cra-bg-secondary py-14 lg:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-cra-blue-text">A client’s experience</p>
        <h2 className="mt-3 mb-6 font-serif text-3xl text-cra-text">What working with our team can look like.</h2>
        <ClientStoryCard story={story} />
        <p className="mt-5 text-xs leading-relaxed text-cra-muted">Based on the linked client review. This is not a prediction of your claim’s outcome.</p>
      </div>
    </section>
    <section id="lead-form" className="scroll-mt-28 py-14 lg:py-20">
      <div className="mx-auto max-w-xl px-6">
        <h2 className="font-serif text-3xl text-cra-text">Get a clear next step.</h2>
        <p className="mt-4 mb-7 text-base leading-relaxed text-cra-muted">Leave your number for a callback during business hours: Monday–Friday, 8 a.m.–6 p.m. Eastern.</p>
        <LeadCaptureForm servicePage={serviceSlug} ctaText="Get My Free Claim Review" />
        <p className="mt-6 text-sm text-cra-muted">Prefer to message a person? <a href="https://wa.me/13057331670" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-cra-blue-text underline underline-offset-4">Contact our team on WhatsApp ↗</a></p>
      </div>
    </section>
  </div>;
}
