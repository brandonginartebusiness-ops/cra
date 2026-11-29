import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCityBySlug, allSlugs } from "@/data/cities";
import { getLanguageAlternates } from "@/i18n/routes";
import CityPageLayout from "@/components/templates/CityPageLayout";

interface Props { params: Promise<{ slug: string }> }
export function generateStaticParams() { return allSlugs.map(slug => ({ slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();
  const title = `Public Adjuster Serving ${city.city}, Florida`;
  const description = `Property claim help in ${city.city}, ${city.county}. Review damage, insurer offers and denials with Claim Remedy Adjusters. Call (305) 733-1670.`;
  const url = `https://claimremedyadjusters.com/areas/${slug}`;
  return {
    title, description,
    openGraph: { title, description, url, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
    alternates: { canonical: url, languages: getLanguageAlternates(`/areas/${slug}`) },
  };
}
export default async function CityPage({ params }: Props) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();
  return <CityPageLayout city={city} />;
}
