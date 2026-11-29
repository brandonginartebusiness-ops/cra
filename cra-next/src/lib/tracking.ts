import { safePagePath } from "./leadAttribution";

export interface LeadUserData {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  city?: string;
  state?: string;
  zip?: string;
}

export interface TrackLeadArgs extends LeadUserData {
  eventId: string;
  saved: boolean;
  servicePage?: string;
  locale?: "en" | "es";
}

const trackedLeads = new Set<string>();
let googleInitialized = false;
export const GA4_MEASUREMENT_ID = "G-X5LQHW4BZR";
const EVENT_NAMES = new Set(["generate_lead", "form_start", "form_error", "contact_intent", "chat_human_requested"]);
const SAFE_VALUES: Record<string, RegExp> = {
  form_id: /^claim_review$/,
  form_step: /^(initial|details)$/,
  locale: /^(en|es)$/,
  service_page: /^[a-z-]{1,60}$/,
  contact_method: /^(phone|whatsapp|email)$/,
  error_type: /^(validation|network|server|rate_limit|upload)$/,
  field: /^(phone|email|attachment|form)$/,
  method: /^website_form$/,
};

/** Only fixed event names and bounded, non-PII dimensions may reach GA4. */
export function safeEventParameters(params: Record<string, unknown> = {}): Record<string, string> {
  const safe: Record<string, string> = {};
  for (const [key, pattern] of Object.entries(SAFE_VALUES)) {
    const value = params[key];
    if (typeof value === "string" && pattern.test(value)) safe[key] = value;
  }
  return safe;
}

function googleTag(...args: unknown[]): void {
  // Queue early interactions while the external analytics bundle loads lazily.
  window.dataLayer = window.dataLayer || [];
  // Google's documented command queue expects an arguments object.
  // eslint-disable-next-line prefer-rest-params
  window.gtag = window.gtag || function () { window.dataLayer!.push(arguments); };
  if (!googleInitialized) {
    googleInitialized = true;
    window.gtag("js", new Date());
    window.gtag("config", GA4_MEASUREMENT_ID, { send_page_view: false, ...safePageContext() });
    const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
    if (googleAdsId) window.gtag("config", googleAdsId, { send_page_view: false, ...safePageContext() });
  }
  window.gtag(...args);
}

function safePageContext(): Record<string, string> {
  let referrer = "";
  try { referrer = new URL(document.referrer).origin; } catch { /* direct */ }
  return {
    page_location: `https://claimremedyadjusters.com${safePagePath(window.location.pathname)}`,
    page_referrer: referrer,
  };
}

function bytesToHex(buf: ArrayBuffer): string {
  const view = new Uint8Array(buf);
  let out = "";
  for (let i = 0; i < view.length; i++) {
    out += view[i].toString(16).padStart(2, "0");
  }
  return out;
}

export async function hashSha256(value: string): Promise<string> {
  if (typeof window === "undefined" || !window.crypto?.subtle) return "";
  const normalized = value.trim().toLowerCase();
  if (!normalized) return "";
  const encoded = new TextEncoder().encode(normalized);
  const digest = await window.crypto.subtle.digest("SHA-256", encoded);
  return bytesToHex(digest);
}

export function normalizePhoneE164(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return `+${digits}`;
}

export async function trackLead(args: TrackLeadArgs): Promise<string> {
  const { eventId, email, phone, firstName, lastName, city, state, zip } = args;

  try {
    if (typeof window === "undefined" || !args.saved || trackedLeads.has(eventId)) return eventId;
    if (!/^[0-9a-f-]{36}$/i.test(eventId)) return eventId;
    // The first saved submission is the conversion. Optional details and retries
    // must not manufacture extra leads, including across client navigations.
    try {
      if (sessionStorage.getItem(`cra_lead_tracked:${eventId}`)) return eventId;
      sessionStorage.setItem(`cra_lead_tracked:${eventId}`, "1");
    } catch { /* In-memory dedup still works when storage is unavailable. */ }
    trackedLeads.add(eventId);
    trackEvent("generate_lead", { method: "website_form", form_id: "claim_review", service_page: args.servicePage, locale: args.locale });

    const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
    const googleAdsLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL;

    if (window.fbq) {
      window.fbq(
        "track",
        "Lead",
        { currency: "USD", value: 0 },
        { eventID: eventId }
      );
    }

    if (googleAdsId && googleAdsLabel) {
      googleTag("event", "conversion", {
        send_to: `${googleAdsId}/${googleAdsLabel}`,
        transaction_id: eventId,
        ...safePageContext(),
      });
    }

    if (window.ttq) {
      window.ttq.track("SubmitForm", { event_id: eventId });
    }

    // Fire hashed user_data to TikTok identify (optional — Meta covers via CAPI).
    if (window.ttq && (email || phone)) {
      const [hashedEmail, hashedPhone] = await Promise.all([
        email ? hashSha256(email) : Promise.resolve(""),
        phone ? hashSha256(normalizePhoneE164(phone)) : Promise.resolve(""),
      ]);
      const identifyPayload: Record<string, string> = {};
      if (hashedEmail) identifyPayload.email = hashedEmail;
      if (hashedPhone) identifyPayload.phone_number = hashedPhone;
      if (Object.keys(identifyPayload).length > 0) {
        window.ttq.identify(identifyPayload);
      }
    }

    // Reference unused vars to satisfy strict TS without leaking PII.
    void firstName;
    void lastName;
    void city;
    void state;
    void zip;
  } catch {
    // Never throw from tracking.
  }

  return eventId;
}

export function trackPageView(url?: string, includeAdPixels = true): void {
  try {
    if (typeof window === "undefined") return;
    if (includeAdPixels && window.fbq) window.fbq("track", "PageView");
    const path = safePagePath(url ?? window.location.pathname);
    googleTag("event", "page_view", { ...safePageContext(), page_location: `https://claimremedyadjusters.com${path}`, page_path: path });
    if (includeAdPixels && window.ttq) window.ttq.page();
  } catch {
    // swallow
  }
}

export function trackEvent(
  name: string,
  params?: Record<string, unknown>
): void {
  try {
    if (typeof window === "undefined") return;
    if (!EVENT_NAMES.has(name)) return;
    googleTag("event", name, { ...safeEventParameters(params), ...safePageContext() });
  } catch {
    // swallow
  }
}
