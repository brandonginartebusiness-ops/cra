import Image from "next/image";
import LeadCaptureForm from "@/components/ui/LeadCaptureForm";
import { googleReviewsUrl, totalGoogleReviewCount } from "@/data/reviews";

export default function Hero() {
  return (
    <section id="hero" className="bg-cra-navy text-cra-on-dark">
      <div className="mx-auto grid max-w-7xl items-center gap-9 px-6 pb-14 pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:pb-20 lg:pt-36">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-cra-sky">
            Florida public adjusters · Hablamos español
          </p>
          <h1 className="max-w-2xl font-serif text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.08] tracking-tight">
            Property damaged?<br />
            <span className="text-cra-sky">We handle the<br className="hidden lg:block" /> insurance claim.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-cra-on-dark-muted md:text-lg">
            From documenting the damage to negotiating with your insurer, we represent Florida homeowners and businesses through every step.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <span className="font-semibold">No recovery, no fee.</span>
            <a href="tel:+13057331670" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
              Call (305) 733-1670
            </a>
          </div>
          <div className="mt-8 flex items-center gap-4 border-t border-white/15 pt-6">
            <Image src="/brand_assets/eddy_headshot.jpeg" alt="Eddy D Gomez" width={64} height={64} className="h-16 w-16 rounded-full object-cover object-top" />
            <div>
              <p className="text-sm font-semibold">Eddy D Gomez · Your public adjuster</p>
              <p className="mt-1 text-xs leading-relaxed text-cra-on-dark-muted">Florida license W549958 · Serving all of Florida</p>
              <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-cra-sky underline underline-offset-4">
                5.0 Google rating · {totalGoogleReviewCount}+ reviews
              </a>
            </div>
          </div>
        </div>
        <div className="w-full lg:justify-self-end">
          <LeadCaptureForm servicePage="homepage" ctaText="Get my free claim review" />
        </div>
      </div>
    </section>
  );
}
