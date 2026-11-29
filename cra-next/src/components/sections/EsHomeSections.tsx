import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";

import { featuredReviews, googleRating, googleReviewsCheckedAt, googleReviewsUrl, latestReviews, totalGoogleReviewCount } from "@/data/reviews";

const shell = "mx-auto max-w-7xl px-6";
const section = "py-16 lg:py-24";
const card = "rounded-2xl border border-cra-border bg-cra-card p-6";
const linkStyle = "inline-flex min-h-11 items-center text-sm font-semibold text-cra-blue-text underline underline-offset-4";
const checkedDate = new Intl.DateTimeFormat("es-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${googleReviewsCheckedAt}T12:00:00Z`));
const serviceCopy: Record<string, { title: string; description: string; alt: string }> = {
  "/services/storm-hurricane": { title: "Tormentas y huracanes", description: "Daños por viento, tejas faltantes y daños estructurales. Documentamos cada detalle de la pérdida.", alt: "Paneles metálicos caídos y cerca dañada en una propiedad residencial" },
  "/services/water-damage": { title: "Daños por agua", description: "Tuberías rotas, inundaciones y humedad oculta. Evaluamos el alcance de los daños para su reclamo.", alt: "Daños por agua en el interior de una vivienda" },
  "/services/fire-smoke": { title: "Incendio y humo", description: "Daños estructurales, residuos de humo y pérdida de pertenencias. Documentamos lo necesario para su reclamación.", alt: "Estructura exterior con vigas carbonizadas y escombros" },
  "/services/roof-claims": { title: "Reclamos de techo", description: "Distinguimos el desgaste de los daños por tormenta con documentación e informes técnicos.", alt: "Techo con tejas faltantes y capa inferior expuesta" },
  "/services/appraisal": { title: "Tasación de daños", description: "Una valoración independiente cuando usted y su aseguradora no coinciden en el importe de una pérdida cubierta.", alt: "Documentación para una tasación de seguros" },
  "/services/mold-claims": { title: "Daños por moho", description: "Documentamos la humedad y su relación con un evento de agua cubierto para respaldar su reclamo.", alt: "Pared interior con daños por humedad y moho" },
  "/services/denied-claims": { title: "Reclamos denegados", description: "Revisamos los motivos de la denegación y presentamos documentación adicional para respaldar su caso.", alt: "Carta de denegación y documentos de un reclamo" },
  "/services/commercial-property": { title: "Propiedades comerciales", description: "Daños físicos, interrupción del negocio y pérdidas financieras. Documentamos la pérdida de principio a fin.", alt: "Exterior de un edificio comercial" },
};
const projectPhotos = [
  { src: "/images/projects/shingle-roof-damage.jpeg", title: "Daños en el techo", caption: "Tejas faltantes y capa inferior del techo expuesta.", alt: "Techo con amplias áreas de tejas faltantes y capa inferior expuesta" },
  { src: "/images/projects/fire-damage-exterior.jpeg", title: "Daños por incendio", caption: "Vigas carbonizadas y daños alrededor de una estructura exterior.", alt: "Estructura exterior dañada por incendio con vigas carbonizadas y escombros" },
  { src: "/images/projects/exterior-debris.jpeg", title: "Daños exteriores", caption: "Paneles metálicos caídos y cerca dañada.", alt: "Paneles metálicos caídos y cerca de malla dañada en un patio residencial" },
];
const steps = [
  { title: "Inspección gratuita", text: "Visitamos su propiedad sin costo, revisamos su póliza y documentamos los daños para evaluar su reclamo." },
  { title: "Presentación del reclamo", text: "Preparamos la documentación, los informes técnicos y las fotografías que respaldan su reclamación." },
  { title: "Negociación", text: "Negociamos directamente con la aseguradora, utilizando las pruebas y nuestra experiencia para buscar la indemnización que su póliza permita." },
  { title: "Indemnización", text: "Le explicamos la respuesta de la aseguradora y los próximos pasos. Los honorarios y el alcance de la representación se explican por escrito antes de contratar." },
];
const faqs = [
  { question: "¿Qué es un ajustador público?", answer: "Es un profesional de seguros con licencia que representa al propietario durante el proceso de reclamación. Documentamos los daños, presentamos el reclamo y negociamos en su nombre para ayudarle a obtener la indemnización máxima permitida por su póliza." },
  { question: "¿Cómo funciona «sin recuperación, sin honorarios»?", answer: "No paga nada por adelantado. Nuestros honorarios son un porcentaje de la indemnización que recuperamos para usted. Para la representación de reclamos bajo un acuerdo de contingencia, no hay honorarios sin recuperación. El alcance, los honorarios y cualquier servicio de tasación se explican por escrito antes de contratar." },
  { question: "¿Puedo contratarles si ya presenté un reclamo?", answer: "Sí. Muchos propietarios acuden a nosotros después de recibir una oferta insuficiente o una denegación. Podemos revisar el reclamo, aportar documentación y pruebas adicionales y negociar con su aseguradora." },
  { question: "¿Qué tipos de daños atienden?", answer: "Atendemos reclamos por daños a propiedades en Florida: huracanes y viento, agua y tuberías rotas, incendio y humo, techos, moho y más. También representamos a propietarios de inmuebles comerciales." },
  { question: "¿Cuánto tarda el proceso de reclamación?", answer: "Cada reclamo es diferente. El plazo depende de la póliza, la documentación, las inspecciones y cualquier desacuerdo con la aseguradora. Le mantenemos informado durante el proceso." },
  { question: "¿Mi póliza cubre daños por tuberías de hierro fundido o polibutileno?", answer: "Estas tuberías antiguas pueden corroerse o agrietarse antes de que la fuga sea visible. Las aseguradoras a veces consideran estas fallas como mantenimiento en lugar de una pérdida repentina cubierta. Documentamos el material, el punto de falla y los daños resultantes para respaldar la evaluación de cobertura." },
];
const spanishReviewIds = new Set(["joralix", "hebert-gil", "khiara-flaviani"]);
const spanishReviews = latestReviews.filter(review => spanishReviewIds.has(review.id) && review.text);
const charlieReview = featuredReviews.find(review => review.id === "charlie-ramos");

function Heading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="max-w-2xl">
    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cra-blue-text">{label}</p>
    <h2 className="mt-3 font-serif text-3xl leading-tight text-cra-text sm:text-4xl">{title}</h2>
    {description && <p className="mt-4 text-sm leading-relaxed text-cra-muted">{description}</p>}
  </div>;
}

export default function EsHomeSections() {
  return <>
    <section id="results" className={`${section} bg-cra-card scroll-mt-24`}>
      <div className={shell}>
        <Heading label="Historias de clientes" title="Experiencias que puede leer en Google." description="Resúmenes de reseñas de clientes, con enlaces a sus fuentes." />
        <article className="mt-8 grid overflow-hidden rounded-2xl border border-cra-border lg:grid-cols-2">
          <div className="bg-cra-navy p-6 text-cra-on-dark sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-cra-sky">La experiencia de Charlie Ramos</p>
            <h3 className="mt-4 font-serif text-2xl leading-tight sm:text-3xl">De un reclamo abrumador a un camino claro.</h3>
            <p className="mt-5 text-sm leading-relaxed text-cra-on-dark-muted">Charlie describió daños en su techo tras las lluvias de junio de 2024. Eddy le explicó el proceso, reunió documentos y fotografías, se reunió con el ajustador de la aseguradora y le mantuvo informado.</p>
            <p className="mt-4 text-sm leading-relaxed text-cra-on-dark-muted">Este resumen se basa en su reseña. No establece un importe de indemnización ni predice el resultado de otro reclamo.</p>
            {charlieReview && <a href={charlieReview.reviewUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-cra-sky underline underline-offset-4">Ver a Charlie en Google (en inglés) ↗</a>}
          </div>
          <div className="flex flex-col justify-center bg-cra-bg p-6 sm:p-8">
            <h3 className="font-serif text-2xl text-cra-text">Documentación, explicación y comunicación.</h3>
            <p className="mt-4 text-sm leading-relaxed text-cra-muted">Conozca los aspectos del servicio que Charlie, Esha y Tyshel destacaron en sus reseñas. Cada historia distingue lo que el cliente relató de los detalles que no aparecen en la fuente.</p>
            <Link href="/client-stories" hrefLang="en" className={`${linkStyle} mt-5`}>Leer las historias de clientes (en inglés) →</Link>
          </div>
        </article>
        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-cra-muted">Los resultados dependen de la póliza, la cobertura y las circunstancias de cada reclamo. Estos casos individuales no garantizan resultados futuros.</p>
      </div>
    </section>

    <section id="services" className={`${section} scroll-mt-24`}>
      <div className={shell}>
        <Heading label="Nuestros servicios" title="Apoyo para los daños a su propiedad." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(service => {
            const copy = serviceCopy[service.href];
            if (!copy) return null;
            return <Link key={service.href} href={`/es${service.href}`} hrefLang="es" className="group grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] overflow-hidden rounded-2xl border border-cra-border bg-cra-card hover:border-cra-blue/40 sm:flex sm:flex-col">
              <div className="relative min-h-28 sm:aspect-[4/3]"><Image src={service.image} alt={copy.alt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 88px" className="object-cover" /></div>
              <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                <h3 className="text-base font-semibold text-cra-text">{copy.title}</h3>
                <p className="mb-4 mt-2 text-sm leading-relaxed text-cra-muted">{copy.description}</p>
                <span className="mt-auto text-sm font-semibold text-cra-blue-text group-hover:underline">Ver detalles →</span>
              </div>
            </Link>;
          })}
        </div>
      </div>
    </section>

    <section id="project-photos" className={`${section} scroll-mt-24 bg-cra-navy text-cra-on-dark`}>
      <div className={shell}>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cra-sky">Desde la propiedad</p>
        <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">Daños reales. Una mirada más cercana.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cra-on-dark-muted">Fotos de los archivos de proyectos de Claim Remedy. Cada detalle, desde el techo hasta el exterior, ayuda a documentar lo ocurrido.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {projectPhotos.map(photo => <figure key={photo.src}>
            <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`Ver foto completa: ${photo.title} (abre una pestaña nueva)`} className="relative block aspect-[4/3] overflow-hidden rounded-xl">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:1280px) 390px, (min-width:640px) 33vw, calc(100vw - 48px)" className="object-cover" />
            </a>
            <figcaption className="mt-4"><p className="text-sm font-semibold">{photo.title}</p><p className="mt-1 text-sm leading-relaxed text-cra-on-dark-muted">{photo.caption}</p></figcaption>
          </figure>)}
        </div>
        <Link href="/es/contact" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-cra-sky underline underline-offset-4">¿Tiene daños similares? Hablemos →</Link>
      </div>
    </section>

    <section id="process" className={`${section} scroll-mt-24 bg-cra-bg-secondary`}>
      <div className={shell}>
        <Heading label="Cómo funciona" title="Orientación clara en cada paso." />
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => <li key={step.title} className={card}>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cra-blue/10 text-sm font-semibold text-cra-blue-text" aria-hidden="true">0{index + 1}</span>
            <h3 className="mt-5 text-lg font-semibold text-cra-text">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-cra-muted">{step.text}</p>
          </li>)}
        </ol>
      </div>
    </section>

    <section id="about" className={`${section} scroll-mt-24 bg-cra-card`}>
      <div className={shell}>
        <Heading label="Conozca a su representante" title="Eddy D Gomez, a su lado." />
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Image src="/brand_assets/eddy-headshot-enhanced-4k.jpg" alt="Eddy D Gomez, ajustador público con licencia de Florida" width={384} height={446} sizes="(max-width:432px) calc(100vw - 48px), 384px" className="aspect-[6/7] w-full max-w-sm rounded-2xl border border-cra-border object-cover object-top" />
          <div>
            <p className="font-serif text-2xl leading-snug text-cra-text">Un representante dedicado a su reclamo.</p>
            <p className="mt-4 text-sm leading-relaxed text-cra-muted">Con licencia del estado de Florida para representar a propietarios de viviendas e inmuebles comerciales durante el proceso de reclamación de seguros.</p>
            <dl className="mt-6 divide-y divide-cra-border rounded-2xl border border-cra-border px-6">
              {[
                ["Área de servicio", "Todo el estado de Florida"],
                ["Honorarios", "Sin recuperación, sin honorarios"],
                ["Tipos de reclamo", "Huracán · Agua · Incendio · Techo · Moho · Comercial"],
                ["Licencia del ajustador", "6-20 All-Lines · 3-20 Public Adjuster W549958 (Eddy D Gomez)"],
                ["Licencia de la empresa", "G084250 (Claim Remedy Adjusters)"],
              ].map(([label, value]) => <div key={label} className="py-4"><dt className="text-xs font-semibold uppercase tracking-wider text-cra-blue-text">{label}</dt><dd className="mt-2 text-sm leading-relaxed text-cra-text">{value}</dd></div>)}
            </dl>
          </div>
        </div>
      </div>
    </section>

    <section className={`${section} border-t border-cra-border`} aria-labelledby="es-credentials-title">
      <div className={shell}>
        <h2 id="es-credentials-title" className="text-center font-serif text-2xl text-cra-text">Una empresa identificable. Una conversación directa.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-cra-muted">Eddy D Gomez · W549958. Claim Remedy Adjusters · G084250. Oficina: 7900 Oak Ln, Suite 400, Miami Lakes, Florida.</p>
        <div className="text-center"><a href="https://licenseesearch.fldfs.com/" target="_blank" rel="noopener noreferrer" className={`${linkStyle} mt-4`}>Consultar licencias en Florida DFS ↗</a></div>
      </div>
    </section>

    <section id="pricing" className={`${section} scroll-mt-24 bg-cra-bg-secondary`}>
      <div className={shell}>
        <Heading label="Honorarios claros" title="Sin recuperación, sin honorarios." />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className={card}><p className="font-serif text-3xl text-cra-blue-text">$0 por adelantado</p><p className="mt-4 text-sm leading-relaxed text-cra-muted">Nuestros honorarios son un porcentaje de la indemnización que recuperamos para usted. Para la representación de reclamos bajo un acuerdo de contingencia, no hay honorarios sin recuperación. El alcance, los honorarios y cualquier servicio de tasación se explican por escrito antes de contratar.</p></div>
          <div className={card}><h3 className="text-lg font-semibold text-cra-text">Su reclamo, con apoyo profesional</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-cra-muted"><li>Inspección y documentación de los daños.</li><li>Preparación del reclamo y sus pruebas.</li><li>Negociación directa con la aseguradora.</li><li>Indemnizaciones respaldadas por documentación.</li></ul></div>
        </div>
        <Link href="/es/contact" className={`${linkStyle} mt-6`}>Solicitar una revisión gratuita →</Link>
      </div>
    </section>

    <section id="reviews" className={`${section} scroll-mt-24`}>
      <div className={shell}>
        <Heading label="Reseñas de Google" title="La experiencia de nuestros clientes." />
        <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className={`${linkStyle} mt-4`}>{googleRating.toFixed(1)} de 5 · {totalGoogleReviewCount} reseñas en Google ↗</a>
        <p className="text-xs text-cra-muted">Datos verificados el <time dateTime={googleReviewsCheckedAt}>{checkedDate}</time>. Consulte las reseñas actuales en Google.</p>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {spanishReviews.map(review => <figure key={review.id} className={`${card} flex flex-col`}>
            <p className="text-sm text-cra-blue-text" aria-label={`${review.rating} de 5 estrellas`}>{"★".repeat(review.rating)}</p>
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-cra-muted">“{review.text}”</blockquote>
            <figcaption className="mt-5"><p className="text-sm font-semibold text-cra-text">{review.author}</p><a href={review.reviewUrl} target="_blank" rel="noopener noreferrer" className={linkStyle}>Leer en Google ↗</a></figcaption>
          </figure>)}
        </div>
      </div>
    </section>

    <section id="faq" className={`${section} scroll-mt-24 bg-cra-card`}>
      <div className="mx-auto max-w-3xl px-6">
        <Heading label="Preguntas frecuentes" title="Respuestas para dar el siguiente paso." />
        <div className="mt-8 space-y-3">
          {faqs.map(faq => <details key={faq.question} className="group rounded-xl border border-cra-border bg-cra-bg">
            <summary className="cursor-pointer px-5 py-5 text-sm font-semibold text-cra-text marker:text-cra-blue-text sm:text-base">{faq.question}</summary>
            <p className="px-5 pb-5 text-sm leading-relaxed text-cra-muted">{faq.answer}</p>
          </details>)}
        </div>
        <Link href="/es/contact" className={`${linkStyle} mt-6`}>Hablemos de su reclamo →</Link>
      </div>
    </section>
  </>;
}
