import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { spanishServices } from "@/data/es-services";
import { SpanishServicePage } from "@/components/templates/SpanishClaimPage";
import { getLanguageAlternates } from "@/i18n/routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return spanishServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = spanishServices.find((item) => item.slug === slug);
  if (!service) notFound();
  const path = `/es/services/${slug}`;
  return {
    title: `${service.title} en Florida | Atención en español`,
    description: service.description,
    alternates: { canonical: path, languages: getLanguageAlternates(path) },
    openGraph: { title: service.heading, description: service.description, url: path, locale: "es_US", images: ["/opengraph-image"] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = spanishServices.find((item) => item.slug === slug);
  if (!service) notFound();
  return <SpanishServicePage service={service} />;
}
