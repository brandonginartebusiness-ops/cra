"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { services } from "@/data/services";
import { cities } from "@/data/cities";
import { spanishServiceLinks, spanishAreaLinks } from "@/i18n/routes";

const COMPANY_LINKS: [string, string][] = [
  ["Process", "/process"],
  ["About", "/about"],
  ["Reviews", "/reviews"],
  ["Do I Need a Public Adjuster?", "/do-i-need-a-public-adjuster"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
];

const LEGAL_LINKS: [string, string][] = [
  ["Privacy Policy", "/privacy"],
];

const SPANISH_COMPANY_LINKS: [string, string][] = [
  ["Proceso", "/es#process"],
  ["Nosotros", "/es#about"],
  ["Reseñas", "/es#reviews"],
  ["Cómo podemos ayudar", "/es/services"],
  ["Preguntas frecuentes", "/es#faq"],
  ["Contacto", "/es/contact"],
];

const SPANISH_SERVICE_LINKS: [string, string][] = spanishServiceLinks.map(({ label, href }) => [label, href]);

// Top service areas surfaced in the footer (full list lives on /areas).
const FOOTER_CITY_SLUGS = [
  "miami",
  "miami-lakes",
  "hialeah",
  "fort-lauderdale",
  "hollywood",
  "coral-gables",
  "pembroke-pines",
  "west-palm-beach",
];
const footerCities = FOOTER_CITY_SLUGS.map((slug) =>
  cities.find((c) => c.slug === slug)
).filter((c): c is (typeof cities)[number] => Boolean(c));

const linkClass =
  "text-sm text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]/60 rounded-sm break-words";
const headingClass =
  "text-[length:calc(0.65rem*var(--cra-type-scale))] font-semibold uppercase tracking-widest text-white/70 mb-3";

function FooterColumn({
  heading,
  links,
  allHref,
  allLabel,
}: {
  heading: string;
  links: [string, string][];
  allHref?: string;
  allLabel?: string;
}) {
  return (
    <div className="min-w-0">
      <p className={headingClass}>{heading}</p>
      <ul className="flex flex-col gap-2">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link prefetch={false} href={href} className={linkClass}>
              {label}
            </Link>
          </li>
        ))}
        {allHref && (
          <li>
            <Link
              prefetch={false}
              href={allHref}
              className="text-sm font-semibold text-[#60a5fa] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]/60 rounded-sm"
            >
              {allLabel} &rarr;
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const isEs = pathname === "/es" || pathname.startsWith("/es/");
  const serviceLinks = isEs
    ? SPANISH_SERVICE_LINKS
    : services.map((s) => [s.title, s.href] as [string, string]);
  const areaLinks = isEs
    ? spanishAreaLinks.map(({ label, href }) => [label, href] as [string, string])
    : footerCities.map((c) => [c.city, `/areas/${c.slug}`] as [string, string]);

  return (
    <footer className="bg-[#1a1a2e] pt-12 pb-20 sm:pb-5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Brand + link columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-3">
            <Image
              src="/brand_assets/logo.png"
              alt="Claim Remedy Adjusters"
              width={160}
              height={36}
              style={{ height: 36, width: "auto", maxWidth: 160 }}
            />
            <p className="text-xs text-white/70 leading-relaxed max-w-[220px]">
              {isEs
                ? "Ajustadores públicos con licencia en Florida. Representamos a propietarios en sus reclamaciones de daños. Consulta inicial gratis; honorarios según contrato."
                : "Licensed Florida public adjusters representing property owners in damage claims. Free initial consultation; representation fees are set out in your contract."}
            </p>
          </div>

          <FooterColumn
            heading={isEs ? "Servicios" : "Services"}
            links={serviceLinks}
            allHref={isEs ? "/es/services" : "/services"}
            allLabel={isEs ? "Todos los servicios" : "All services"}
          />
          <FooterColumn
            heading={isEs ? "Zonas de servicio" : "Service Areas"}
            links={areaLinks}
            allHref={isEs ? "/es/areas" : "/areas"}
            allLabel={isEs ? "Todas las zonas" : "All areas"}
          />
          <FooterColumn heading={isEs ? "Empresa" : "Company"} links={isEs ? SPANISH_COMPANY_LINKS : COMPANY_LINKS} />

          {/* Contact + Legal */}
          <div className="min-w-0 flex flex-col gap-6">
            <div>
              <p className={headingClass}>{isEs ? "Contacto" : "Contact"}</p>
              <ul className="flex flex-col gap-2 text-sm text-white/70">
                <li>
                  <a href="tel:+13057331670" className={linkClass}>
                    (305) 733-1670
                  </a>
                </li>
                <li>
                  <a href="mailto:office@cradjusters.com" className={`${linkClass} break-all`}>
                    office@cradjusters.com
                  </a>
                </li>
                <li>7900 Oak Ln, Suite 400</li>
                <li>Miami Lakes, FL 33016</li>
              </ul>
            </div>
            <FooterColumn
              heading="Legal"
              links={isEs ? [["Política de privacidad", "/es/privacy"]] : LEGAL_LINKS}
            />
          </div>
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-4 mb-6">
          <a
            href="https://instagram.com/claimremedyadjusters"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]/60 rounded-sm"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="https://www.facebook.com/claimremedyadjusters"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]/60 rounded-sm"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
            </svg>
          </a>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
          <p className="text-[length:calc(11px*var(--cra-type-scale))] text-white/70 leading-relaxed max-w-4xl">
            <strong className="text-white/60">{isEs ? "Aviso:" : "Disclaimer:"}</strong>{" "}
            {isEs
              ? "El contenido de este sitio ofrece información general sobre reclamaciones de propiedad. La cobertura y los resultados dependen de los hechos, la póliza y la legislación aplicable. Las fotos y experiencias de otros clientes no garantizan un resultado para su caso. Este sitio no ofrece asesoramiento legal. La representación y los honorarios se establecen mediante un contrato."
              : "This website provides general information about property claims. Coverage and outcomes depend on the facts, the policy, and applicable law. Photos and other clients’ experiences do not guarantee a result for your claim. This website does not provide legal advice. Representation and fees are established through a contract."}
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-1 text-xs text-white/70">
            <p>&copy; {new Date().getFullYear()} Claim Remedy Adjusters. {isEs ? "Todos los derechos reservados." : "All rights reserved."}</p>
            <p>{isEs ? "Licencia W549958 — Ajustador público con licencia en Florida" : "License W549958 — Licensed Florida Public Adjuster"}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
