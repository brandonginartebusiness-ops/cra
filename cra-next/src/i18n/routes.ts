const ORIGIN = "https://claimremedyadjusters.com";

export const spanishServiceLinks = [
  { label: "Tormentas y huracanes", slug: "storm-hurricane" },
  { label: "Daños por agua", slug: "water-damage" },
  { label: "Incendio y humo", slug: "fire-smoke" },
  { label: "Reclamos de techo", slug: "roof-claims" },
  { label: "Tasación de daños", slug: "appraisal" },
  { label: "Daños por moho", slug: "mold-claims" },
  { label: "Reclamos denegados", slug: "denied-claims" },
  { label: "Propiedades comerciales", slug: "commercial-property" },
].map((service) => ({ ...service, href: `/es/services/${service.slug}` }));

export const spanishAreaLinks = [
  { label: "Miami", slug: "miami" },
  { label: "Miami Lakes", slug: "miami-lakes" },
  { label: "Hialeah", slug: "hialeah" },
  { label: "West Palm Beach", slug: "west-palm-beach" },
  { label: "Melbourne", slug: "melbourne" },
  { label: "Pensacola", slug: "pensacola" },
].map((area) => ({ ...area, href: `/es/areas/${area.slug}` }));

/** Only translated pages with an existing English counterpart belong here. */
export const localizedRoutePairs: { en: string; es: string }[] = [
  { en: "/", es: "/es" },
  { en: "/contact", es: "/es/contact" },
  { en: "/services", es: "/es/services" },
  { en: "/areas", es: "/es/areas" },
  { en: "/privacy", es: "/es/privacy" },
  ...spanishServiceLinks.map(({ slug, href }) => ({ en: `/services/${slug}`, es: href })),
  ...spanishAreaLinks.map(({ slug, href }) => ({ en: `/areas/${slug}`, es: href })),
];

export function getAlternateLanguagePath(pathname: string): string {
  const path = pathname.replace(/\/$/, "") || "/";
  const pair = localizedRoutePairs.find(({ en, es }) => en === path || es === path);
  if (pair) return path === pair.es ? pair.en : pair.es;
  return path === "/es" || path.startsWith("/es/") ? "/" : "/es";
}

/** Shared by both languages so reciprocal hreflang stays in sync. */
export function getLanguageAlternates(pathname: string) {
  const pair = localizedRoutePairs.find(({ en, es }) => en === pathname || es === pathname);
  if (!pair) return undefined;
  return {
    "en-US": `${ORIGIN}${pair.en === "/" ? "" : pair.en}`,
    "es-US": `${ORIGIN}${pair.es}`,
    "x-default": `${ORIGIN}${pair.en === "/" ? "" : pair.en}`,
  };
}
