"use client";

import { useState } from "react";
import { m } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import CaseResultModal, { type ModalResult } from "@/components/ui/CaseResultModal";
import StarRating from "@/components/ui/StarRating";
import type { CaseResult } from "@/data/results";

interface Props {
  citySlug: string;
  caseResult: CaseResult;
}

export default function CityCaseResultCard({ citySlug, caseResult }: Props) {
  const [modalResult, setModalResult] = useState<ModalResult | null>(null);
  const layoutId = `city-result-${citySlug}`;

  return (
    <>
      <m.button
        layoutId={layoutId}
        onClick={() =>
          setModalResult({
            layoutId,
            type: caseResult.type,
            initial: caseResult.initial,
            initialLabel: caseResult.initialLabel,
            recovered: caseResult.recovered,
            review: caseResult.review,
          })
        }
        className="text-left w-full bg-[#ffffff] border border-[#1a1a2e]/8 rounded-2xl p-8 cursor-pointer hover:scale-[1.02] hover:shadow-[0_8px_40px_rgba(37,99,235,0.12)] hover:border-[#2563eb]/20 transition-[transform,box-shadow,border-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]/60"
        aria-label={`${caseResult.type} case result — press to see details`}
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-[#2563eb] mb-4">
          {caseResult.type}
        </p>
        <div className="flex items-baseline gap-3 mb-4">
          <span className="text-lg text-[#8888a0] line-through">
            {caseResult.initialLabel ?? (caseResult.initial ? `$${caseResult.initial.toLocaleString()}` : "")}
          </span>
          <span className="text-[#2563eb] text-xl">&rarr;</span>
          <AnimatedCounter
            value={caseResult.recovered}
            className="font-bebas font-bold text-4xl text-[#1a1a2e] tracking-tight"
          />
        </div>
        <div className="h-px bg-[#2563eb]/20 mb-5" />
        {caseResult.review && <>
        <blockquote className="text-base text-[#5a5a72] italic leading-relaxed mb-5">
          &ldquo;{caseResult.review.text}&rdquo;
        </blockquote>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[#1a1a2e]">{caseResult.review.author}</span>
          <StarRating count={caseResult.review.rating} className="text-sm" />
        </div>
        <p className="text-[length:calc(0.7rem*var(--cra-type-scale))] text-[#8888a0] mt-1">
          Google review{caseResult.review.isExcerpt ? " excerpt" : ""}{caseResult.review.timeAgo ? ` · ${caseResult.review.timeAgo}` : ""}
        </p>
        </>}
      </m.button>
      <CaseResultModal result={modalResult} onClose={() => setModalResult(null)} />
    </>
  );
}
