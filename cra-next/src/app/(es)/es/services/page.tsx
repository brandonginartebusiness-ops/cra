import type { Metadata } from "next";
import Link from "next/link";
import { spanishServices } from "@/data/es-services";
import { getLanguageAlternates } from "@/i18n/routes";
import { SpanishPageIntro, SpanishConsultation, spanishShell, spanishCard, spanishTextLink } from "@/components/templates/SpanishClaimPage";

export const metadata: Metadata = {
  title: "Servicios de ajuste público en Florida | Español",
  description: "Ayuda en español con reclamaciones por agua, techo, tormenta, incendio y otros daños a la propiedad. Conozca los servicios de Claim Remedy Adjusters.",
  alternates: { canonical: "/es/services", languages: getLanguageAlternates("/es/services") },
  openGraph: { url: "/es/services", locale: "es_US", images: ["/opengraph-image"] },
};

export default function SpanishServicesPage() {
  return <div className="bg-cra-bg">
    <SpanishPageIntro title="Ayuda con su reclamación, desde el primer paso" eyebrow="Servicios de ajuste público en Florida" description="Ya sea una pérdida nueva, un pago que parece incompleto o una denegación, empezamos por escuchar lo que ocurrió. Elija el tipo de reclamación para conocer qué revisamos y qué documentos puede preparar." crumbs={[{ name: "Inicio", path: "/es" }, { name: "Servicios", path: "/es/services" }]} />
    <section className={`${spanishShell} py-16 lg:py-20`} aria-labelledby="services-title">
      <h2 id="services-title" className="font-serif text-3xl text-cra-text">¿Qué necesita revisar?</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">{spanishServices.map((service) => <article key={service.slug} className={`${spanishCard} flex flex-col`}>
        <h3 className="text-xl font-semibold text-cra-text">{service.title}</h3>
        <p className="mb-4 mt-4 grow leading-relaxed text-cra-muted">{service.intro}</p>
        <Link className={spanishTextLink} href={`/es/services/${service.slug}`}>Ver {service.title.toLowerCase()} →</Link>
      </article>)}</div>
      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-cra-muted">La existencia de un daño no garantiza cobertura. Revisamos la póliza y la documentación de cada pérdida antes de valorar los siguientes pasos. La consulta inicial es gratis; cualquier representación y sus honorarios requieren un contrato.</p>
    </section>
    <SpanishConsultation servicePage="es-services" />
  </div>;
}
