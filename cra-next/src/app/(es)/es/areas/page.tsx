import type { Metadata } from "next";
import Link from "next/link";
import { spanishCities } from "@/data/es-cities";
import { getLanguageAlternates } from "@/i18n/routes";
import { SpanishPageIntro, SpanishConsultation, spanishShell, spanishCard, spanishTextLink } from "@/components/templates/SpanishClaimPage";

export const metadata: Metadata = {
  title: "Zonas de servicio en Florida | Ajustador público en español",
  description: "Reclamaciones de propiedad con atención en español en Miami, Hialeah, Miami Lakes, West Palm Beach, Melbourne y Pensacola. Consulte disponibilidad.",
  alternates: { canonical: "/es/areas", languages: getLanguageAlternates("/es/areas") },
  openGraph: { url: "/es/areas", locale: "es_US", images: ["/opengraph-image"] },
};

export default function SpanishAreasPage() {
  return <div className="bg-cra-bg">
    <SpanishPageIntro title="Atención en español para propietarios de Florida" eyebrow="Zonas de servicio" description="Nuestra oficina está en Miami Lakes. Atendemos consultas sobre reclamaciones de propiedad en Florida y confirmamos la disponibilidad y la coordinación según su ubicación y el estado del caso." crumbs={[{ name: "Inicio", path: "/es" }, { name: "Zonas de servicio", path: "/es/areas" }]} />
    <section className={`${spanishShell} py-16 lg:py-20`} aria-labelledby="areas-title">
      <h2 id="areas-title" className="font-serif text-3xl text-cra-text">Información para su zona</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{spanishCities.map((city) => <article key={city.slug} className={`${spanishCard} flex flex-col`}>
        <p className="text-sm font-semibold text-cra-muted">Condado de {city.county}</p>
        <h3 className="mt-2 text-2xl font-semibold text-cra-text">{city.city}</h3>
        <p className="mb-4 mt-4 grow leading-relaxed text-cra-muted">{city.intro}</p>
        <Link className={spanishTextLink} href={`/es/areas/${city.slug}`}>Ayuda en {city.city} →</Link>
      </article>)}</div>
      <div className="mt-10 max-w-3xl"><h2 className="text-xl font-semibold text-cra-text">¿Su ciudad no aparece aquí?</h2><p className="mt-3 leading-relaxed text-cra-muted">Envíenos el municipio y código postal de la propiedad. Nuestro equipo puede confirmar si podemos atender su reclamación. Estas páginas describen zonas de servicio; nuestra oficina está en 7900 Oak Ln, Suite 400, Miami Lakes, FL 33016.</p><Link className={`${spanishTextLink} mt-4`} href="/es/contact">Consultar por mi ubicación →</Link></div>
    </section>
    <SpanishConsultation servicePage="es-areas" />
  </div>;
}
