import { MetadataRoute } from "next";
import { execSync } from "node:child_process";
import { allSlugs } from "@/data/cities";
import { clientStories } from "@/data/client-stories";
import { getLanguageAlternates, localizedRoutePairs } from "@/i18n/routes";

const BASE = "https://claimremedyadjusters.com";

// Last git commit date for a source file, so sitemap <lastmod> reflects when a
// page's content actually changed instead of the build timestamp (which made
// every URL identical and looked machine-generated). Memoized; falls back to
// the build time if git history is unavailable (e.g. a shallow CI checkout).
const buildTime = new Date();
const dateCache = new Map<string, Date>();

function lastModified(relPath: string): Date {
  const cached = dateCache.get(relPath);
  if (cached) return cached;

  let result = buildTime;
  try {
    const out = execSync(`git log -1 --format=%cI -- "${relPath}"`, {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    const parsed = out ? new Date(out) : null;
    if (parsed && !Number.isNaN(parsed.getTime())) result = parsed;
  } catch {
    // git unavailable — keep the build-time fallback.
  }

  dateCache.set(relPath, result);
  return result;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // [url, source file used to date it, changeFrequency, priority]
  const staticRoutes: [string, string, "weekly" | "monthly" | "yearly", number][] = [
    ["", "src/app/(site)/page.tsx", "weekly", 1.0],
    ["/services", "src/app/(site)/services/page.tsx", "monthly", 0.9],
    ["/services/storm-hurricane", "src/app/(site)/services/storm-hurricane/page.tsx", "monthly", 0.8],
    ["/services/water-damage", "src/app/(site)/services/water-damage/page.tsx", "monthly", 0.8],
    ["/services/fire-smoke", "src/app/(site)/services/fire-smoke/page.tsx", "monthly", 0.8],
    ["/services/roof-claims", "src/app/(site)/services/roof-claims/page.tsx", "monthly", 0.8],
    ["/services/appraisal", "src/app/(site)/services/appraisal/page.tsx", "monthly", 0.8],
    ["/services/mold-claims", "src/app/(site)/services/mold-claims/page.tsx", "monthly", 0.8],
    ["/services/denied-claims", "src/app/(site)/services/denied-claims/page.tsx", "monthly", 0.8],
    ["/services/commercial-property", "src/app/(site)/services/commercial-property/page.tsx", "monthly", 0.8],
    ["/do-i-need-a-public-adjuster", "src/app/(site)/do-i-need-a-public-adjuster/page.tsx", "monthly", 0.8],
    ["/areas", "src/app/(site)/areas/AreasContent.tsx", "monthly", 0.9],
    ["/process", "src/app/(site)/process/page.tsx", "monthly", 0.7],
    ["/about", "src/app/(site)/about/page.tsx", "monthly", 0.7],
    ["/reviews", "src/data/reviews.ts", "weekly", 0.8],
    ["/faq", "src/app/(site)/faq/page.tsx", "monthly", 0.7],
    ["/contact", "src/app/(site)/contact/page.tsx", "monthly", 0.9],
    ["/privacy", "src/app/(site)/privacy/page.tsx", "yearly", 0.3],
    ["/es", "src/app/(es)/es/page.tsx", "weekly", 0.9],
    ["/es/contact", "src/app/(es)/es/contact/page.tsx", "monthly", 0.8],
    ["/client-stories", "src/data/client-stories.ts", "monthly", 0.8],
  ];

  const routes: MetadataRoute.Sitemap = staticRoutes.map(
    ([path, file, changeFrequency, priority]) => ({
      url: `${BASE}${path}`,
      lastModified: lastModified(file),
      changeFrequency,
      priority,
      alternates: { languages: getLanguageAlternates(path || "/") },
    })
  );

  // City pages all render from the shared cities dataset, so date them by it.
  const cityLastMod = lastModified("src/data/cities.ts");
  const cityRoutes: MetadataRoute.Sitemap = allSlugs.map((slug) => ({
    url: `${BASE}/areas/${slug}`,
    lastModified: cityLastMod,
    changeFrequency: "monthly",
    priority: 0.7,
    alternates: { languages: getLanguageAlternates(`/areas/${slug}`) },
  }));

  const existing = new Set(routes.map(route => route.url));
  const spanishRoutes: MetadataRoute.Sitemap = localizedRoutePairs
    .filter(({ es }) => !existing.has(`${BASE}${es}`))
    .map(({ es }) => ({
      url: `${BASE}${es}`,
      lastModified: lastModified(es.includes("/services/") ? "src/data/es-services.ts" : es.includes("/areas/") ? "src/data/es-cities.ts" : `src/app/(es)${es}/page.tsx`),
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: { languages: getLanguageAlternates(es) },
    }));
  const storyRoutes: MetadataRoute.Sitemap = clientStories.map(({ slug }) => ({
    url: `${BASE}/client-stories/${slug}`,
    lastModified: lastModified("src/data/client-stories.ts"),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...routes, ...cityRoutes, ...spanishRoutes, ...storyRoutes];
}
