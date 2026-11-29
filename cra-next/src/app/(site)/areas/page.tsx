import { getLanguageAlternates } from "@/i18n/routes";
import type { Metadata } from "next";
import AreasContent from "./AreasContent";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Public Adjuster Service Areas FL",
  description:
    "Licensed public adjusters serving all 67 Florida counties. We handle hurricane, water, fire, roof, and mold damage claims in Miami, Fort Lauderdale, Tampa, Orlando, and every major Florida city.",
  openGraph: {
    title: "Florida Public Adjuster Service Areas — Claim Remedy Adjusters",
    description:
      "Licensed to represent homeowners and businesses across all of Florida. Find your city for local claim expertise.",
    url: "https://claimremedyadjusters.com/areas",
    images: ["/opengraph-image"],
  },
  alternates: { canonical: "https://claimremedyadjusters.com/areas", languages: getLanguageAlternates("/areas") },
};

export default function AreasPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/areas" },
        ]}
      />
      <AreasContent />
    </>
  );
}
