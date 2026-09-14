"use client";

import { m } from "framer-motion";
import Link from "next/link";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { services } from "@/data/services";
import SectionHeading from "@/components/ui/SectionHeading";
import Image from "next/image";

export default function Services() {
  return (
    <section id="services" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeInUp}
            className="mb-7 sm:mb-14"
        >
          <SectionHeading
            label="Our services"
            heading="Help for every kind of property damage."
            subheading="Explore the types of claims we handle for Florida property owners."
          />
        </m.div>

        <m.div
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {services.map((s) => (
            <m.div key={s.title} variants={fadeInUp} className="h-full">
              <Link
                href={s.href}
                className="group grid h-full grid-cols-[5.5rem_1fr] overflow-hidden rounded-2xl border border-cra-border bg-cra-card transition-[border-color,box-shadow] duration-300 hover:border-cra-blue/30 hover:shadow-lg sm:flex sm:flex-col"
              >
                <div className="relative min-h-28 overflow-hidden sm:aspect-[4/3]">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1280px) 280px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 88px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="font-semibold text-[#1a1a2e] text-base mb-1.5">
                    {s.title}
                  </h3>
                  <p className="text-sm text-[#5a5a72] leading-relaxed mb-3">
                    {s.description}
                  </p>
                  <span className="mt-auto text-sm text-[#2563eb] font-medium group-hover:underline inline-flex items-center gap-1.5">
                    {s.ctaLabel}
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            </m.div>
          ))}
        </m.div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563eb] hover:underline"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
