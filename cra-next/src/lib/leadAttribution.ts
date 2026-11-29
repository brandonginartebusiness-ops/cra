/** Attribution is for the lead record only, never analytics event parameters. */
export interface AttributionTouch {
  landing_path: string;
  referrer_host?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  captured_at: string;
}

export interface LeadAttribution {
  first_touch: AttributionTouch;
  session_touch: AttributionTouch;
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const FIRST_KEY = "cra_first_touch_v1";
const SESSION_KEY = "cra_session_touch_v1";
const FIRST_MAX_AGE = 90 * 24 * 60 * 60 * 1000;
const SESSION_MAX_AGE = 30 * 60 * 1000;
let memoryAttribution: LeadAttribution | null = null;

/** Keep a route, never a query/hash or an arbitrary external URL. */
export function safePagePath(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) return "/";
  const path = value.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
  if (path.length > 180 || !/^\/(?:[a-z0-9-]+\/?)*$/.test(path) || /\d{7,}/.test(path)) return "/";
  return path;
}

function campaignValue(value: unknown): string | undefined {
  if (typeof value !== "string") return;
  const clean = value.trim();
  // Drop values that resemble contact information or URLs; never truncate a
  // suspicious value into one that looks safe. Campaign labels are not proof of source.
  if (!clean || clean.length > 120 || /[@/:?&#=%\r\n]/.test(clean) || /(?:\d[\s().+-]*){7,}/.test(clean)) return;
  return /^[\p{L}\p{N} _.-]+$/u.test(clean) ? clean : undefined;
}

function referrerHost(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length > 253) return;
  return /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(value) ? value.toLowerCase() : undefined;
}

function sanitizeTouch(value: unknown, now: number): AttributionTouch | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  const captured = typeof input.captured_at === "string" ? Date.parse(input.captured_at) : NaN;
  if (!Number.isFinite(captured) || captured > now + 60_000 || now - captured > FIRST_MAX_AGE) return null;
  const touch: AttributionTouch = { landing_path: safePagePath(input.landing_path), captured_at: new Date(captured).toISOString() };
  const host = referrerHost(input.referrer_host);
  if (host) touch.referrer_host = host;
  for (const key of UTM_KEYS) {
    const clean = campaignValue(input[key]);
    if (clean) touch[key] = clean;
  }
  return touch;
}

export function sanitizeAttribution(value: unknown, now = Date.now()): LeadAttribution | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  const first = sanitizeTouch(input.first_touch, now);
  const session = sanitizeTouch(input.session_touch, now);
  return first && session ? { first_touch: first, session_touch: session } : null;
}

export function createAttributionTouch(href: string, referrer: string, now = Date.now()): AttributionTouch {
  const url = new URL(href);
  const touch: AttributionTouch = { landing_path: safePagePath(url.pathname), captured_at: new Date(now).toISOString() };
  try {
    const source = new URL(referrer);
    const host = referrerHost(source.hostname);
    if (host && source.origin !== url.origin) touch.referrer_host = host;
  } catch { /* A direct visit has no referrer. */ }
  for (const key of UTM_KEYS) {
    const clean = campaignValue(url.searchParams.get(key));
    if (clean) touch[key] = clean;
  }
  return touch;
}

export function captureAttribution(): LeadAttribution | null {
  if (typeof window === "undefined") return null;
  const now = Date.now();
  const current = createAttributionTouch(window.location.href, document.referrer, now);
  let first = memoryAttribution?.first_touch;
  let session = memoryAttribution?.session_touch;
  try { first = sanitizeTouch(JSON.parse(localStorage.getItem(FIRST_KEY) || "null"), now) ?? first; } catch { /* Storage may be denied. */ }
  try { session = sanitizeTouch(JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"), now) ?? session; } catch { /* Storage may be denied. */ }
  if (!first || now - Date.parse(first.captured_at) > FIRST_MAX_AGE) first = current;
  if (!session || now - Date.parse(session.captured_at) > SESSION_MAX_AGE) session = current;
  memoryAttribution = { first_touch: first, session_touch: session };
  try { localStorage.setItem(FIRST_KEY, JSON.stringify(first)); } catch { /* In-memory fallback. */ }
  try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch { /* In-memory fallback. */ }
  return memoryAttribution;
}

/** Existing message column: avoids requiring an unverified schema migration. */
export function attributionNote(value: unknown): string {
  const attribution = sanitizeAttribution(value);
  return attribution ? `[Website attribution]\n${JSON.stringify(attribution)}` : "";
}
