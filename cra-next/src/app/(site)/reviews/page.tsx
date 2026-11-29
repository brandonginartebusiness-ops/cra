import type { Metadata } from "next";
import ReviewsContent from "./ReviewsContent";
import PageTransition from "@/components/ui/PageTransition";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Florida Public Adjuster Reviews",
  description:
    "Read selected Google reviews and sourced client stories about Claim Remedy Adjusters. Explore roof, water, hurricane, mold, commercial, and denied claim experiences.",
  openGraph: {
    title: "Florida Public Adjuster Reviews & Client Stories — Claim Remedy Adjusters",
    description:
      "Selected client reviews in their original wording, with links to the Google source and clearly dated rating information.",
    url: "https://claimremedyadjusters.com/reviews",
    images: ["/opengraph-image"],
  },
  alternates: { canonical: "https://claimremedyadjusters.com/reviews" },
};

export default function ReviewsPage() {
  return (
    <PageTransition>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ]}
      />
      <div className="pt-24 bg-cra-bg">
        <ReviewsContent />
      </div>
    </PageTransition>
  );
}
