import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { getLanguageAlternates } from "@/i18n/routes";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo Claim Remedy Adjusters LLC recopila, utiliza y protege la información enviada por su sitio web. Política de privacidad en español.",
  alternates: { canonical: "/es/privacy", languages: getLanguageAlternates("/es/privacy") },
  openGraph: { url: "/es/privacy", locale: "es_US", images: ["/opengraph-image"] },
};

const sectionHeading = "mb-3 font-serif text-2xl text-cra-text";
const list = "mt-3 list-disc space-y-2 pl-5";
const link = "text-cra-blue underline underline-offset-4";

export default function SpanishPrivacyPage() {
  return <div className="min-h-screen bg-cra-bg pb-24 pt-32">
    <BreadcrumbSchema items={[{ name: "Inicio", path: "/es" }, { name: "Política de privacidad", path: "/es/privacy" }]} />
    <div className="mx-auto max-w-3xl px-6">
      <nav aria-label="Ruta de navegación" className="mb-8 text-sm text-cra-muted"><Link href="/es" className={link}>Inicio</Link><span aria-hidden="true"> / </span><span aria-current="page">Política de privacidad</span></nav>
      <h1 className="font-serif text-4xl leading-tight text-cra-text sm:text-5xl">Política de privacidad</h1>
      <p className="mb-10 mt-4 text-sm text-cra-muted">Última actualización de la política: 28 de noviembre de 2026</p>
      <div className="flex flex-col gap-10 leading-relaxed text-cra-muted">
        <section><h2 className={sectionHeading}>1. Quiénes somos</h2>
          <p>Claim Remedy Adjusters LLC (“CRA” o “nosotros”) es una firma de ajuste público con licencia en Florida, ubicada en 7900 Oak Ln, Suite 400, Miami Lakes, FL 33016. Operamos el sitio claimremedyadjusters.com y los servicios relacionados. Licencia de Florida W549958.</p>
          <p className="mt-3">Para preguntas sobre esta política, escriba a <a href="mailto:office@cradjusters.com" className={link}>office@cradjusters.com</a> o llame al <a href="tel:+13057331670" className={link}>(305) 733-1670</a>.</p>
        </section>
        <section><h2 className={sectionHeading}>2. Información que recopilamos</h2>
          <p>Recopilamos información que usted nos proporciona directamente, entre ella:</p>
          <ul className={list}><li>Nombre, correo electrónico y teléfono, mediante los formularios de contacto y consulta.</li><li>Dirección de la propiedad y descripción de los daños, mediante los formularios de reclamación.</li><li>Mensajes que envía a nuestro asistente de chat con inteligencia artificial.</li><li>Comunicaciones por WhatsApp, teléfono o correo electrónico.</li></ul>
          <p className="mt-3">También recopilamos automáticamente datos técnicos limitados:</p>
          <ul className={list}><li>Dirección IP y tipo de navegador.</li><li>Páginas visitadas y tiempo en el sitio.</li><li>URL de referencia desde la que llegó al sitio.</li><li>Etiquetas limitadas de campaña, ruta de la página de llegada y nombre del sitio de referencia, según se describe más adelante.</li></ul>
        </section>
        <section><h2 className={sectionHeading}>3. Cómo usamos su información</h2>
          <ul className={list}><li>Para responder a su consulta y prestar nuestros servicios de ajuste público.</li><li>Para contactarlo acerca de su reclamación de seguro.</li><li>Para enviar las comunicaciones de seguimiento que haya solicitado.</li><li>Para mejorar nuestro sitio web y nuestros servicios.</li><li>Para cumplir obligaciones legales.</li></ul>
          <p className="mt-3">No vendemos su información personal a terceros.</p>
        </section>
        <section><h2 className={sectionHeading}>4. Asistente de chat con inteligencia artificial</h2>
          <p>Nuestro sitio incluye un asistente de chat con inteligencia artificial para orientación general sobre reclamaciones de seguro. Las conversaciones se procesan mediante la API de Anthropic. Los mensajes enviados pueden utilizarse para generar respuestas, pero CRA no los almacena más allá de su sesión del navegador. No envíe información personal o financiera sensible por el chat.</p>
        </section>
        <section><h2 className={sectionHeading}>5. Instagram y redes sociales</h2>
          <p>Nuestro sitio puede mostrar contenido de nuestra cuenta de Instagram mediante la API Graph de Instagram. Solo accedemos a datos públicos de publicaciones, como imágenes, textos y enlaces. No recopilamos ni almacenamos datos sobre los usuarios de Instagram que visitan nuestro sitio.</p>
        </section>
        <section><h2 className={sectionHeading}>6. Cookies y tecnologías de seguimiento</h2>
          <p>Usamos almacenamiento de sesión del navegador para administrar la experiencia de carga del sitio. Podemos utilizar herramientas de análisis de terceros, como Google Analytics, que instalan cookies para ayudarnos a comprender el tráfico. Puede desactivar las cookies en la configuración de su navegador.</p>
          <p className="mt-3">Para entender de dónde vienen las consultas, guardamos en su navegador etiquetas limitadas de campaña, como fuente, medio y campaña, la ruta de la página de llegada y el nombre del sitio web de referencia. El registro de la primera visita se conserva en almacenamiento local hasta por 90 días; el registro de sesión usa una ventana de atribución de 30 minutos. Estos datos de origen se incluyen con la consulta que envíe para que nuestro equipo pueda medir qué canales generan consultas. Este registro de atribución no incluye identificadores de clics publicitarios, parámetros ni fragmentos de URL, rutas de páginas de referencia ni datos de contacto como correo electrónico o teléfono. Puede eliminar estos registros borrando los datos almacenados de este sitio en la configuración de su navegador.</p>
          <p className="mt-3">También utilizamos herramientas de publicidad y medición de conversiones, incluidos el píxel de Meta (Facebook) y la API de conversiones de Meta, para medir el rendimiento de nuestros anuncios y mostrar anuncios relevantes en las plataformas de Meta, Facebook e Instagram. Estas herramientas pueden recopilar información como páginas vistas, acciones realizadas en el sitio y un identificador transformado mediante hash a partir de los datos de contacto que envíe, utilizado únicamente para asociar conversiones. No vendemos esta información. Puede administrar la personalización en sus <a href="https://www.facebook.com/settings?tab=ads" target="_blank" rel="noopener noreferrer" className={link}>preferencias de anuncios de Meta</a> y excluirse de la publicidad basada en intereses mediante la <a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer" className={link}>Digital Advertising Alliance</a>.</p>
        </section>
        <section><h2 className={sectionHeading}>7. Con quién compartimos los datos</h2>
          <p>Compartimos su información únicamente con:</p>
          <ul className={list}><li>Proveedores que ayudan a operar nuestro sitio, como Supabase para el almacenamiento de datos y Vercel para el alojamiento.</li><li>Autoridades o reguladores cuando la ley lo exige.</li><li>Proveedores de análisis y medición publicitaria descritos en la sección 6.</li></ul>
          <p className="mt-3">No vendemos ni alquilamos sus datos.</p>
        </section>
        <section><h2 className={sectionHeading}>8. Seguridad de los datos</h2>
          <p>Aplicamos medidas técnicas y organizativas razonables para proteger su información. Ningún método de transmisión por internet es completamente seguro y no podemos garantizar una seguridad absoluta.</p>
        </section>
        <section><h2 className={sectionHeading}>9. Sus derechos</h2>
          <p>Puede contactarnos para:</p>
          <ul className={list}><li>Solicitar acceso a la información personal que tenemos sobre usted.</li><li>Solicitar la corrección o eliminación de su información.</li><li>Dejar de recibir comunicaciones de marketing.</li></ul>
          <p className="mt-3">Contacto: <a href="mailto:office@cradjusters.com" className={link}>office@cradjusters.com</a>.</p>
        </section>
        <section><h2 className={sectionHeading}>10. Privacidad de los menores</h2>
          <p>Nuestros servicios no están dirigidos a menores de 13 años. No recopilamos deliberadamente información personal de menores.</p>
        </section>
        <section><h2 className={sectionHeading}>11. Cambios en esta política</h2>
          <p>Podemos actualizar esta política de vez en cuando. La fecha de última actualización al inicio de la página refleja la revisión más reciente. El uso continuado del sitio después de los cambios constituye la aceptación de la política actualizada.</p>
        </section>
      </div>
    </div>
  </div>;
}
