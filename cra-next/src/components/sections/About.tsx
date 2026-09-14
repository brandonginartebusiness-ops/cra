"use client";

import { m } from "framer-motion";
import Image from "next/image";
import { slideInLeft, slideInRight } from "@/lib/animations";

const facts = [
  { label: "Coverage area", value: "All of Florida" },
  { label: "Fee structure", value: "No recovery, no fee" },
  {
    label: "Claims handled",
    value: "Hurricane · Water · Fire · Roof · Mold · Commercial",
  },
  {
    label: "Adjuster license",
    value: "6-20 All-Lines · 3-20 Public Adjuster W549958 (Eddy D Gomez)",
  },
  { label: "Firm license", value: "G084250 (Claim Remedy Adjusters)" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-cra-card py-16 lg:py-24"
    >

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Blue eyebrow */}
        <div className="flex items-center gap-3 mb-10 text-xs font-bold uppercase tracking-[0.22em] text-[#2563eb]">
          <span className="w-8 h-px bg-[#2563eb]" />
          Meet your advocate
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 items-start">
          {/* Left: portrait, name, title, bio */}
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={slideInLeft}
            className="flex w-full flex-col items-start gap-5"
          >
            <div
              className="card-shadow w-full max-w-sm overflow-hidden rounded-2xl border border-cra-border"
            >
              <Image
                src="/brand_assets/eddy-headshot-enhanced-4k.jpg"
                alt="Eddy D Gomez, Licensed Public Adjuster"
                width={384}
                height={446}
                sizes="(max-width: 432px) calc(100vw - 48px), 384px"
                className="aspect-[6/7] w-full object-cover object-top"
              />
            </div>

            <div>
              <h2 className="font-bebas font-extrabold text-[length:calc(2.2rem*var(--cra-type-scale))] text-cra-text leading-none tracking-tight">
                Eddy D Gomez
              </h2>
              <p className="font-serif italic text-sm text-cra-blue mt-1.5">
                Licensed Public Adjuster
              </p>
            </div>

            <p className="text-sm text-cra-muted leading-relaxed">
              Licensed by the State of Florida to represent homeowners and
              commercial property owners during the insurance claims process —
              never the insurance company.
            </p>
          </m.div>

          {/* Right: statement + ledger */}
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={slideInRight}
          >
            <p className="font-bebas font-extrabold text-[length:calc(clamp(1.5rem,2.6vw,2.25rem)*var(--cra-type-scale))] leading-[1.15] text-cra-muted mb-12 max-w-2xl tracking-tight">
              <strong className="text-cra-text font-extrabold">
                Every type of property claim.
              </strong>{" "}
              <em className="font-serif italic font-medium text-cra-blue not-italic" style={{ fontStyle: "italic" }}>
                One dedicated advocate
              </em>{" "}
              who never works for the insurance company.
            </p>

            <div className="border border-[#1a1a2e]/8 rounded-2xl overflow-hidden bg-[#ffffff]">
              {facts.map((f, i) => (
                <div
                  key={f.label}
                  className={`grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-2 sm:gap-6 px-6 py-4 ${
                    i < facts.length - 1 ? "border-b border-[#1a1a2e]/8" : ""
                  }`}
                >
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563eb] min-w-[140px]">
                    {f.label}
                  </span>
                  <span className="text-sm font-medium text-[#1a1a2e]">
                    {f.value}
                  </span>
                </div>
              ))}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
