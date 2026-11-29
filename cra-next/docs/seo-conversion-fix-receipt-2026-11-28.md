# Claim Remedy SEO and conversion fixes — November 28, 2026

## Implementation
- Replaced unsupported dollar-result cards and review-to-result pairings with three permanent, source-linked client stories. Retained the dated September 14, 2026 Google snapshot; every rating/count display now identifies its date and links to Google for current reviews.
- Expanded Eddy and company information using existing published license and office records. Removed unverified membership badges. Current license status has not been independently established.
- Added 17 Spanish routes: service/area hubs, eight service pages, six area pages and privacy. Added English Melbourne/Pensacola pages. Linked 19 reciprocal English/Spanish route pairs in navigation, metadata and sitemap.
- Rebuilt English service content with early contact actions, document checklists, useful scope/coverage explanations, truthful image labels and client stories. Rewrote unsupported legacy local claims and removed unsourced demographic, storm and flood-zone assertions.
- Corrected service/business schema classification, removed self-serving rating markup and zero-price markup for paid services. Improved contrast and narrow-screen headings/navigation while preserving the existing enlarged typography.
- Added safe attribution and distinct lead/contact-intent/form events; saved-lead deduplication; authenticated optional-detail updates; truthful DB/email fallback; and business-hours callback copy.
- Removed automatic customer SMS from website submissions, preserving configured internal team notifications. Added website AI Stop/Human controls with direct contact links. Removed unsupported settlements, broad historical statistics and fixed legal-deadline assertions from the AI prompt.
- Updated English and Spanish privacy disclosures for the actual attribution storage behavior.

## Validation
- 13 isolated lead/security/tracking tests passed; network calls are mocked. No real inquiry, customer text, email or CAPI test event was sent.
- TypeScript and ESLint checks; one pre-existing unused-variable warning in scripts/recolor.mjs.
- Production webpack build and complete HTTP crawl; final run recorded in the companion output receipt.
- Browser checks at 320, 390, 1024 and desktop widths: no observed horizontal overflow; matching language switch; visible form validation; Stop pauses AI without a staff-transfer claim.
- Screenshots and HTTP crawl evidence: C:/Users/capit/OneDrive/Documents/ChatGPT/CRA/output/seo-fixes-2026-11-28.
- Build script uses the supported webpack backend after the local default Turbopack run stalled. No security headers were loosened.

## Account and record dependencies
- The Supabase project hostname in the LOCAL environment returns ENOTFOUND while other public hosts resolve. Production may use different values. Verify the production Supabase project status and environment; no live DB write or email delivery was attempted. A configured Resend key is not proof of delivery.
- Verify GA4 property-side enhanced measurement (avoid duplicate automatic form/history events), mark generate_lead as a key event, and confirm real receipt in GA4/Meta. A phone or WhatsApp click is an intent, not a qualified lead.
- Existing Meta gateway transport hosts were blocked by CSP in the audit. Account ownership/configuration must be verified before adding any host. The CSP allowlist was not broadened.
- A live Google review feed/current count requires a verified source/integration. The site clearly dates its current stored snapshot and links to actual Google sources.
- Search Console indexing, Business Profile/BBB edits and current license/membership verification are external account/record tasks. No claims of completed account-side work.
- Website chat changes do not establish the current status of Meta Messenger automations.

## Release
Git repository: brandonginartebusiness-ops/cra, main. Release commit and production verification are recorded after publication in the output receipt. Existing unrelated untracked files are excluded.
