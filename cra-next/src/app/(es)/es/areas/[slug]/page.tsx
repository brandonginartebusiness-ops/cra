import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { spanishCities } from "@/data/es-cities";
import { SpanishCityPage } from "@/components/templates/SpanishClaimPage";
import { getLanguageAlternates } from "@/i18n/routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return spanishCities.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const city = spanishCities.find((item) => item.slug === slug);
  if (!city) notFound();
  const path = `/es/areas/${slug}`;
  const title = `Ajustador público en ${city.city} | Atención en español`;
  const description = `Ayuda en español para reclamaciones de daños a la propiedad en ${city.city}, Florida. Revise su caso con Claim Remedy Adjusters. Consulta inicial gratis.`;
  return {
    title,
    description,
    alternates: { canonical: path, languages: getLanguageAlternates(path) },
    openGraph: { title, description, url: path, locale: "es_US", images: ["/opengraph-image"] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = spanishCities.find((item) => item.slug === slug);
  if (!city) notFound();
  return <SpanishCityPage city={city} />;
}
