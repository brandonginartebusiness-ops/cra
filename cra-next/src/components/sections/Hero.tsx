import Image from "next/image";
import LeadCaptureForm from "@/components/ui/LeadCaptureForm";
import { googleRating, googleReviewsUrl, totalGoogleReviewCount, googleReviewsCheckedAt } from "@/data/reviews";

export default function Hero() {
  return (
    <section id="hero" className="bg-cra-navy text-cra-on-dark">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-6 pb-10 pt-24 sm:gap-9 sm:pb-14 sm:pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:pb-20 lg:pt-36">
        <div>
          <p className="mb-3 text-[length:calc(0.65rem*var(--cra-type-scale))] font-semibold uppercase tracking-[0.14em] text-cra-sky sm:mb-5 sm:text-xs sm:tracking-[0.18em]">
            Florida public adjusters · Hablamos español
          </p>
          <h1 className="max-w-2xl font-serif text-[length:calc(clamp(2rem,8.4vw,3rem)*var(--cra-type-scale))] leading-[1.08] tracking-tight lg:text-[length:calc(clamp(3rem,4.5vw,4.5rem)*var(--cra-type-scale))]">
            Property damaged?<br />
            <span className="text-cra-sky">We handle the<br className="hidden lg:block" /> insurance claim.</span>
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-cra-on-dark-muted sm:mt-6 md:text-lg">
            We document the damage and negotiate with your insurer. You have an advocate at every step.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:mt-6">
            <span className="font-semibold">No recovery, no fee.</span>
            <a href="tel:+13057331670" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
              Call (305) 733-1670
            </a>
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-white/15 pt-4 sm:mt-8 sm:gap-4 sm:pt-6">
            <Image src="/brand_assets/eddy-headshot-enhanced-4k.jpg" alt="Eddy D Gomez" width={64} height={64} className="h-12 w-12 shrink-0 rounded-full object-cover object-top sm:h-16 sm:w-16" />
            <div>
              <p className="text-sm font-semibold">Eddy D Gomez · Your public adjuster</p>
              <p className="mt-1 text-xs leading-relaxed text-cra-on-dark-muted">Florida license W549958 · Serving all of Florida</p>
              <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-cra-sky underline underline-offset-4">
                {googleRating.toFixed(1)} Google rating · {totalGoogleReviewCount} reviews
              </a>
              <p className="mt-1 text-xs leading-relaxed text-cra-on-dark-muted"><time dateTime={googleReviewsCheckedAt}>As of September 14, 2026 · See current reviews</time></p>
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
