import type { Metadata } from "next";
import ServicePageLayout from "@/components/templates/ServicePageLayout";
import { serviceDetails } from "@/data/service-details";
import { getLanguageAlternates } from "@/i18n/routes";

const slug = "commercial-property";
const detail = serviceDetails[slug];
const url = `https://claimremedyadjusters.com/services/${slug}`;
export const metadata: Metadata = {
  title: `${detail.title} | Florida Public Adjuster`,
  description: detail.subtitle + " Free claim review with Claim Remedy Adjusters. Call (305) 733-1670.",
  openGraph: { title: `${detail.title} — Claim Remedy Adjusters`, description: detail.subtitle, url, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: detail.title, description: detail.subtitle, images: ["/opengraph-image"] },
  alternates: { canonical: url, languages: getLanguageAlternates(`/services/${slug}`) },
};

export default function ServicePage() {
  return <ServicePageLayout serviceSlug={slug} />;
}
