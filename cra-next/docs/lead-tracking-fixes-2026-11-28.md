# Lead tracking and human contact fixes — November 28, 2026

## Implemented behavior

- A successful database save triggers one GA4 `generate_lead` event. Email-only fallback, unsuccessful submits, optional details, and repeated client calls for the same event ID do not create additional conversion events.
- `contact_intent` records phone, WhatsApp, or email clicks as intent only. `form_start`, bounded `form_error`, and `chat_human_requested` describe the funnel without sending form contents or contact destinations to GA4.
- Google events use a query-free canonical page URL and referrer origin. Only predefined event names and safe dimensions are accepted; custom analytics never receive names, phone numbers, email addresses, messages, attachment names, UTM text, or raw query strings. A lightweight command queue initializes before the external analytics SDK finishes loading.
- First-touch attribution expires after 90 days; session-touch capture expires after 30 minutes. Storage contains only a landing route, referrer hostname, timestamp, and bounded UTM source/medium/campaign/content/term labels. Email-, phone-, and URL-shaped campaign values are discarded. No ad click IDs are stored. A denied-storage fallback keeps attribution in memory.
- Sanitized attribution is appended to the existing `leads.message` column. No database migration is needed. Optional enrichment preserves the originally saved attribution.
- Optional enrichment requires a signed, 24-hour capability returned with the saved lead. Knowing a row ID alone can no longer edit a lead. A failed database save cannot accidentally become a second new lead when optional details are sent.
- The lead endpoint now rejects malformed JSON, field types, invalid phone numbers, oversized payloads, and unsafe attachment metadata. It supports the expanded English/Spanish service and city identifiers.
- A missing Resend configuration is no longer considered delivered email. If database capture and email delivery both fail, the form gets an error. Email-only capture remains available and shows success without inflating saved-lead analytics or offering unavailable database enrichment.
- The phone-first form remains: name and message are optional; the second step is optional. Callback copy in English and Spanish now says a real person follows up during business hours rather than promising an hour at every time of day.
- The chat has an immediate bilingual AI introduction, phone and WhatsApp links, and Stop AI control. Stop/human requests are handled locally, cancel a pending browser request, persist a paused flag for this browser session, and require an explicit Resume action before AI continues. The interface does not claim a staff member has joined.
- Removed automatic confirmation SMS to website visitors. The Twilio helper now sends only configured internal staff notifications. This changes the website flow only; no Meta/Messenger account automation was modified.

## Validation performed

- `node --test scripts/lead-tracking.test.mjs` — 13 tests, with network disabled and Supabase, Resend, Meta CAPI, and Twilio calls mocked. Early Google config is queued before events, and thrown database errors also reach the email fallback.
- Focused ESLint across all changed tracking/contact source and the test script — passed.
- `npx tsc --noEmit --incremental false` — passed after the shared changes were integrated.
- Tests cover sanitization, first-touch persistence, conversion deduplication, capability tampering/expiration, bilingual Stop/Human recognition, malformed requests, successful inserts, enrichment without duplicate side effects, database/email failure behavior, new page identifiers, oversized requests, attachment metadata, and staff-only SMS.
- No real leads, customer messages, notifications, or review requests were sent. No secret values were printed. The test uses fake credentials and local mocks only.

## Separate read-only integration health check

- Local configured Supabase URL and service key are present. A zero-row HEAD request failed before authentication because the configured provider hostname does not resolve (`ENOTFOUND`). Public Supabase and CRA domains resolved in the same check, isolating the DNS issue to the configured project host.
- Authentication and column availability therefore remain unverified. This result applies to the local configured project; production environment variables may differ.
- The Resend key is present and is not the known placeholder. No email or send/auth test was performed.
- Database capture now has an eight-second timeout and catches thrown connection/setup errors so email fallback can still run within the route's time budget.

## Remaining verification boundaries

- GA4 account-side enhanced measurement, key-event configuration, actual event receipt, Google Ads conversion configuration, and Meta event receipt still need dashboard/live verification. Disable redundant automatic form interactions/history page views if enabled in the GA4 stream. The code implements manual events; it does not alter property settings.
- Supabase column availability and live Resend/Twilio delivery were not exercised with a real submission. Persistence uses the existing schema and existing field names.
- Rate limiting remains per server instance, not a global WAF guarantee. Client event deduplication is not a database-wide idempotency guarantee across concurrent initial submissions.
- The separate file-upload route retains its existing upload access/rate-limit behavior; this change validates metadata before it can enter a lead.
- Browser interaction, mobile layout, production build, independent review, and deployment are coordinated by the parent task.

## Changed files in this workstream

- `src/lib/tracking.ts`
- `src/lib/leadAttribution.ts` (new)
- `src/lib/leadSecurity.ts` (new)
- `src/lib/chatControl.ts` (new)
- `src/lib/twilioSms.ts`
- `src/components/analytics/ContactAnalytics.tsx` (new)
- `src/components/analytics/TrackingScripts.tsx`
- `src/components/layout/SiteShell.tsx` (analytics wiring only)
- `src/components/ui/LeadCaptureForm.tsx`
- `src/components/ui/ChatWidget.tsx`
- `src/app/api/leads/route.ts`
- `src/types/lead.ts`
- `src/i18n/dictionaries.ts` (lead-form copy only; another workstream owns contact copy)
- `scripts/lead-tracking.test.mjs` (new)
- `docs/lead-tracking-fixes-2026-11-28.md` (new)
