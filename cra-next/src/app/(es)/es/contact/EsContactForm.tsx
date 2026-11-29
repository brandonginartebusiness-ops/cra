"use client";

import { m } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import LeadCaptureForm from "@/components/ui/LeadCaptureForm";
import StarRating from "@/components/ui/StarRating";
import { googleRating, googleReviewsUrl, totalGoogleReviewCount, googleReviewsCheckedAt } from "@/data/reviews";
import { getDict } from "@/i18n/dictionaries";

const t = getDict("es").contact;

export default function EsContactForm() {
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
            <span className="text-sm font-semibold text-[#5a5a72]">{googleRating.toFixed(1)} · {totalGoogleReviewCount} reseñas en Google</span>
            <span className="basis-full text-xs leading-relaxed text-cra-muted"><time dateTime={googleReviewsCheckedAt}>Al 14 de septiembre de 2026</time> · Ver reseñas actuales en Google<span className="sr-only"> (se abre en otra pestaña)</span></span>
          </a>
          <h2 className="font-bebas text-4xl md:text-5xl text-[#1a1a2e] leading-none tracking-tight mb-3">
            {t.formHeading}
          </h2>
          <p className="text-base text-[#5a5a72]">
            {t.formSub}
          </p>
        </m.div>

        <LeadCaptureForm servicePage="es-contact" locale="es" />
      </div>
    </section>
  );
}
