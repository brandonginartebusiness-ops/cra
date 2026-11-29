"use client";

import { m } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import LeadCaptureForm from "@/components/ui/LeadCaptureForm";
import StarRating from "@/components/ui/StarRating";
import { googleRating, googleReviewsUrl, totalGoogleReviewCount, googleReviewsCheckedAt, googleReviewsCheckedLabel } from "@/data/reviews";

export default function ContactForm() {
  return (
    <section className="bg-[#f0ede8] py-10 lg:py-16 border-t border-[#1a1a2e]/8">
      <div className="max-w-xl mx-auto px-6">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeInUp}
          className="text-center mb-10"
        >
          <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 mb-3 underline underline-offset-4">
            <StarRating count={googleRating} />
            <span className="text-sm font-semibold text-[#5a5a72]">{googleRating.toFixed(1)} · {totalGoogleReviewCount} Google reviews</span>
            <span className="basis-full text-xs leading-relaxed text-cra-muted"><time dateTime={googleReviewsCheckedAt}>As of {googleReviewsCheckedLabel}</time> · See current reviews on Google<span className="sr-only"> (opens in a new tab)</span></span>
          </a>
          <h2 className="font-bebas text-4xl md:text-5xl text-[#1a1a2e] leading-none tracking-tight mb-3">
            Let’s talk about your claim.
          </h2>
          <p className="text-base text-[#5a5a72]">
            Share your details for a free, no-obligation review.
          </p>
        </m.div>

        <LeadCaptureForm servicePage="contact" />
      </div>
    </section>
  );
}
