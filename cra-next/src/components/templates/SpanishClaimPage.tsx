import Link from "next/link";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import LeadCaptureForm from "@/components/ui/LeadCaptureForm";
import { spanishServices, type SpanishService } from "@/data/es-services";
import { spanishCities, type SpanishCity } from "@/data/es-cities";

export const spanishShell = "mx-auto max-w-7xl px-6";
export const spanishCard = "rounded-2xl border border-cra-border bg-cra-card p-6";
export const spanishTextLink = "inline-flex min-h-11 items-center font-semibold text-cra-blue underline underline-offset-4";
const heading = "font-serif text-3xl leading-tight text-cra-text sm:text-4xl";

export function SpanishPageIntro({ title, eyebrow, description, crumbs }: {
  title: string; eyebrow: string; description: string; crumbs: { name: string; path: string }[];
}) {
  return (
    <header className="bg-cra-navy pb-14 pt-32 text-cra-on-dark sm:pb-20 sm:pt-36">
      <BreadcrumbSchema items={crumbs} />
      <div className={spanishShell}>
        <nav aria-label="Ruta de navegación" className="mb-8 text-sm text-cra-on-dark-muted">
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {crumbs.map((crumb, index) => <li key={crumb.path} className="flex items-center gap-3">
              {index > 0 && <span aria-hidden="true">/</span>}
              {index === crumbs.length - 1 ? <span aria-current="page">{crumb.name}</span> : <Link href={crumb.path} className="underline underline-offset-4 hover:text-cra-on-dark">{crumb.name}</Link>}
            </li>)}
          </ol>
        </nav>
        <p className="mb-4 text-sm font-semibold text-cra-sky">{eyebrow}</p>
        <h1 className="max-w-4xl font-serif text-4xl leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cra-on-dark-muted">{description}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="#consulta" className="inline-flex min-h-12 items-center justify-center rounded-full bg-cra-blue px-6 py-3 text-center text-base font-semibold text-cra-on-dark transition-opacity hover:opacity-90">Solicitar una revisión gratis</a>
          <a href="tel:+13057331670" className="inline-flex min-h-12 items-center justify-center rounded-full border border-cra-on-dark-muted/40 px-6 py-3 text-center text-base font-semibold transition-colors hover:bg-cra-on-dark/10">Llamar al (305) 733-1670</a>
        </div>
        <p className="mt-5 text-sm text-cra-on-dark-muted">Atención en español · Ajustador público de Florida · Licencia W549958</p>
      </div>
    </header>
  );
}

export function SpanishConsultation({ servicePage }: { servicePage: string }) {
  return (
    <section id="consulta" className="scroll-mt-28 bg-cra-bg-secondary py-16 lg:py-20" aria-labelledby="consulta-title">
      <div className={`${spanishShell} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <p className="mb-3 text-sm font-semibold text-cra-blue">Hable con nuestro equipo</p>
          <h2 id="consulta-title" className={heading}>Cuéntenos qué pasó. Le ayudamos a entender el siguiente paso.</h2>
          <p className="mt-5 leading-relaxed text-cra-muted">La consulta inicial es gratis. Comparta su teléfono y los detalles que tenga; nuestro equipo dará seguimiento durante el horario de atención. Si prefiere hablar directamente, llame al <a href="tel:+13057331670" className="font-semibold text-cra-blue underline underline-offset-4">(305) 733-1670</a>.</p>
          <p className="mt-5 text-sm leading-relaxed text-cra-muted">La cobertura y los resultados dependen de su póliza y de los hechos de la pérdida. Antes de contratar nuestros servicios, revise el contrato y los honorarios aplicables. Enviar el formulario no crea por sí solo una relación de representación.</p>
          <Link href="/es/privacy" className={`${spanishTextLink} mt-4 text-sm`}>Cómo usamos su información</Link>
        </div>
        <div className={spanishCard}><LeadCaptureForm servicePage={servicePage} locale="es" ctaText="Solicitar mi revisión gratis" /></div>
      </div>
    </section>
  );
}

export function SpanishServicePage({ service }: { service: SpanishService }) {
  const related = spanishServices.filter((item) => service.related.includes(item.slug));
  return (
    <div className="bg-cra-bg">
      <SpanishPageIntro title={service.heading} eyebrow="Representación del propietario · Florida" description={service.intro} crumbs={[{ name: "Inicio", path: "/es" }, { name: "Servicios", path: "/es/services" }, { name: service.title, path: `/es/services/${service.slug}` }]} />
      <section className={`${spanishShell} py-16 lg:py-20`} aria-labelledby="review-title">
        <h2 id="review-title" className={heading}>Qué revisamos con usted</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {service.considerations.map((item) => <article key={item.title} className={spanishCard}>
            <h3 className="text-xl font-semibold text-cra-text">{item.title}</h3>
            <p className="mt-4 leading-relaxed text-cra-muted">{item.text}</p>
          </article>)}
        </div>
        <div className="mt-12 grid gap-8 border-t border-cra-border pt-10 lg:grid-cols-2">
          <div><h2 className={heading}>Qué preparar para la consulta</h2><p className="mt-4 leading-relaxed text-cra-muted">No necesita tener todos los documentos para llamarnos. Empiece con lo que ya tiene y le explicaremos qué información puede ser útil.</p></div>
          <ul className="list-disc space-y-4 pl-5 text-cra-muted">{service.documents.map((item) => <li key={item} className="pl-1 leading-relaxed">{item}</li>)}</ul>
        </div>
      </section>
      <section className="bg-cra-card py-16" aria-labelledby="questions-title">
        <div className={`${spanishShell} max-w-4xl`}>
          <h2 id="questions-title" className={heading}>Preguntas sobre esta reclamación</h2>
          <div className="mt-8 divide-y divide-cra-border">
            {service.questions.map((item) => <details key={item.question} className="py-5">
              <summary className="cursor-pointer text-lg font-semibold text-cra-text">{item.question}</summary>
              <p className="mt-4 leading-relaxed text-cra-muted">{item.answer}</p>
            </details>)}
          </div>
        </div>
      </section>
      <SpanishConsultation servicePage={`es-${service.slug}`} />
      <section className={`${spanishShell} py-12`} aria-labelledby="related-title">
        <h2 id="related-title" className="text-xl font-semibold text-cra-text">Otras preguntas que podemos ayudarle a revisar</h2>
        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2">{related.map((item) => <Link key={item.slug} href={`/es/services/${item.slug}`} className={spanishTextLink}>{item.title} →</Link>)}</div>
        <Link href="/es/areas" className={`${spanishTextLink} mt-3`}>Ver zonas de servicio en Florida →</Link>
      </section>
    </div>
  );
}

export function SpanishCityPage({ city }: { city: SpanishCity }) {
  const otherAreas = spanishCities.filter((item) => city.nearby.includes(item.slug));
  return (
    <div className="bg-cra-bg">
      <SpanishPageIntro title={`Ajustador público para propiedades en ${city.city}`} eyebrow={`Condado de ${city.county} · Atención en español`} description={city.intro} crumbs={[{ name: "Inicio", path: "/es" }, { name: "Zonas de servicio", path: "/es/areas" }, { name: city.city, path: `/es/areas/${city.slug}` }]} />
      <section className={`${spanishShell} py-16 lg:py-20`} aria-labelledby="damage-title">
        <h2 id="damage-title" className={heading}>Ayuda según los daños y el estado de su reclamo</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">{city.focus.map((item) => <article key={item.title} className={`${spanishCard} flex flex-col`}>
          <h3 className="text-xl font-semibold text-cra-text">{item.title}</h3>
          <p className="mb-4 mt-4 grow leading-relaxed text-cra-muted">{item.text}</p>
          <Link href={`/es/services/${item.serviceSlug}`} className={`${spanishTextLink} text-sm`}>Ver cómo podemos ayudar →</Link>
        </article>)}</div>
        <div className="mt-10 grid gap-8 rounded-2xl bg-cra-bg-secondary p-6 sm:p-8 lg:grid-cols-2">
          <div><h2 className="font-serif text-2xl text-cra-text">Antes de coordinar su evaluación</h2><p className="mt-4 leading-relaxed text-cra-muted">{city.preparation}</p></div>
          <div><h3 className="text-lg font-semibold text-cra-text">Tenga a mano lo que ya tenga disponible</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-cra-muted"><li>Fecha aproximada de pérdida y descripción de los daños.</li><li>Póliza, número de reclamación y última respuesta de la aseguradora.</li><li>Fotos, estimados e informes de trabajos realizados.</li></ul></div>
        </div>
      </section>
      <section className="bg-cra-card py-12">
        <div className={`${spanishShell} max-w-4xl`}>
          <h2 className="font-serif text-2xl text-cra-text">Representamos al propietario en la reclamación</h2>
          <p className="mt-4 leading-relaxed text-cra-muted">Claim Remedy Adjusters es una firma de ajuste público en Florida. Nuestro trabajo consiste en revisar y documentar daños y ayudar con la comunicación de la reclamación. No somos la aseguradora ni una empresa de reparación. La cobertura, los honorarios y los siguientes pasos se revisan según su caso y el contrato aplicable.</p>
        </div>
      </section>
      <SpanishConsultation servicePage={`es-area-${city.slug}`} />
      <section className={`${spanishShell} py-12`} aria-labelledby="areas-title">
        <h2 id="areas-title" className="text-xl font-semibold text-cra-text">Otras zonas con información en español</h2>
        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2">{otherAreas.map((item) => <Link key={item.slug} href={`/es/areas/${item.slug}`} className={spanishTextLink}>{item.city} →</Link>)}<Link href="/es/areas" className={spanishTextLink}>Ver todas las zonas →</Link></div>
      </section>
    </div>
  );
}
