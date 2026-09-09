import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCityBySlug, allSlugs } from "@/data/cities";
import CityPageLayout from "@/components/templates/CityPageLayout";

// Next.js 15+: params is a Promise
interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return allSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

// Google truncates the SERP snippet around here; keep every description inside it.
const MAX_DESCRIPTION = 160;

// Trim to whole comma-separated clauses under `max` chars. Cutting on word
// boundaries alone (the previous behaviour) still cut mid-clause and left
// dangling fragments in the live SERP snippet — e.g. "tile roof uplift during"
// and "large geographic footprint with". Clause boundaries always read as a
// finished thought. Falls back to a whole-word cut only when even the first
// clause is over budget.
function toWholeClauses(text: string, max: number): string {
  const strip = (s: string) => s.replace(/[\s,.;:]+$/, "");
  if (text.length <= max) return strip(text);

  const clauses = text.split(",").map((c) => c.trim()).filter(Boolean);
  const kept: string[] = [];
  for (const clause of clauses) {
    const next = kept.length ? `${kept.join(", ")}, ${clause}` : clause;
    if (next.length > max) break;
    kept.push(clause);
  }
  if (kept.length) return strip(kept.join(", "));

  const clipped = text.slice(0, max);
  const lastSpace = clipped.lastIndexOf(" ");
  let words = strip(clipped.slice(0, lastSpace > 0 ? lastSpace : max));
  // Last resort: drop trailing words until it stops ending on a connective.
  while (DANGLING_WORD.test(words) && words.includes(" ")) {
    words = strip(words.slice(0, words.lastIndexOf(" ")));
  }
  return words;
}

const DANGLING_WORD =
  /\b(and|or|with|during|from|in|on|of|to|for|the|a|an|causing|including|due|after|before|that|which|by|at|vs\.?)$/i;

// The uniqueRisks strings are authored as standalone capitalised phrases
// ("Aging cast iron plumbing…"), but here they land mid-sentence after
// "Local expertise on", so the leading capital is wrong on all 34 city pages.
// Only lowercase a plain capitalised word — never an acronym (HOA, BI) or a
// proper noun (Biscayne, Ian, Everglades, Intracoastal, Tampa).
const PROPER_NOUN_START =
  /^(Biscayne|Ian|Everglades|Intracoastal|Tampa|Atlantic|Andrew|Marion|Peninsula|Barrier)\b/;

function decapitalize(text: string): string {
  if (!text) return text;
  const firstWord = text.split(" ")[0];
  if (firstWord === firstWord.toUpperCase()) return text; // acronym: HOA, BI
  if (PROPER_NOUN_START.test(text)) return text;
  return text[0].toLowerCase() + text.slice(1);
}

function buildCityDescription(city: ReturnType<typeof getCityBySlug>): string {
  if (!city) return "";
  const risks = city.localFacts.uniqueRisks;
  if (risks) {
    // Derive the risk budget from the wrapper rather than hardcoding it — the
    // wrapper grows with the city name, so a fixed 70 pushed the long names
    // ("West Palm Beach", "Fort Lauderdale") past Google's ~160-char snippet.
    const wrap = (risk: string) =>
      `${city.city}, Florida public adjusters. Local expertise on ${risk}. No recovery, no fee. Call (305) 733-1670.`;
    // Same sentence minus the phone CTA. Only used when the city's first risk
    // clause can't fit alongside the number — a whole clause reads better in
    // the SERP than a clause chopped short to make room for the phone number,
    // which is on the page (and in LocalBusiness schema) either way.
    const wrapShort = (risk: string) =>
      `${city.city}, Florida public adjusters. Local expertise on ${risk}. No recovery, no fee.`;

    // Derive the risk budget from the wrapper rather than hardcoding it — the
    // wrapper grows with the city name, so a fixed 70 pushed the long names
    // ("West Palm Beach", "Fort Lauderdale") past Google's ~160-char snippet.
    const firstClause = risks.split(",")[0].trim();
    const useShort = firstClause.length > MAX_DESCRIPTION - wrap("").length;
    const build = useShort ? wrapShort : wrap;
    const shortRisk = decapitalize(
      toWholeClauses(risks, MAX_DESCRIPTION - build("").length),
    );
    return build(shortRisk);
  }
  const storm = city.localFacts.stormHistory;
  if (storm) {
    return `Licensed ${city.city} public adjusters. ${city.county} claim experience including ${storm.split(";")[0]}. No recovery, no fee.`;
  }
  return `Licensed public adjusters serving ${city.city}, Florida (${city.county}). Hurricane, water, fire, and roof damage claims. No recovery, no fee.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return {};

  // Brand suffix is added by the root layout's title template — don't repeat it here.
  const title = `Public Adjuster ${city.city} FL`;
  const description = buildCityDescription(city);
  const url = `https://claimremedyadjusters.com/areas/${city.slug}`;

  return {
    title,
    description,
    openGraph: {
      title: `Public Adjuster in ${city.city}, Florida — Claim Remedy Adjusters`,
      description,
      url,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: `Public Adjuster in ${city.city}, Florida`,
      description,
      images: ["/opengraph-image"],
    },
    alternates: { canonical: url },
  };
}

export default async function CityPage({ params }: Props) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();
  return <CityPageLayout city={city} />;
}
