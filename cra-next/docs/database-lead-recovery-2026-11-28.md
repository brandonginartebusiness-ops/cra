# Database and lead delivery — November 28, 2026

## Verified production behavior

Two clearly marked QA inquiries were submitted directly to the production `/api/leads` endpoint, with English and Spanish contact-page identifiers. No `event_id` was supplied, so no server advertising conversion was emitted. These API checks did not run browser tracking. Fictional reserved telephone numbers were used; customer SMS is disabled in the lead route.

Both returned HTTP 201, `captured: true`, `saved: false`, and no lead ID. Both emails were found in Brandon's Gmail **INBOX**. Resend reports `delivered` for both messages, addressed to the configured team recipients. The separate office mailbox was not inspected; the aggregate provider event is not independent inbox confirmation for each recipient.

| Check | Resend message ID | Gmail message ID |
| --- | --- | --- |
| EN | `01a22590-750c-7631-a878-42671fbf7179` | `1a2259079ad8424b` |
| ES | `01a22590-761c-7ef6-9594-e517395d8aae` | `1a22590793b2c30c` |

These checks establish working email fallback and a failing production database write. They do **not** establish persisted leads, working optional-detail updates, or working attachment storage.

## Configuration and access findings

- Existing Supabase project from the project handoff: **cra-leads**, ref `audctpjhjkpewphbitiz`, org `jinhdlxeobvcpisftkbb`. Local configuration points to this replacement project. The older `bixxnnimangqzaeqrvto` project was deleted historically; do not restore credentials pointing to it.
- Current zero-row local connection check fails at DNS (`ENOTFOUND`). Dashboard sign-in is needed to determine whether the existing project is paused or otherwise unavailable. DNS failure alone does not prove deletion.
- Production is deployed from GitHub `brandonginartebusiness-ops/cra`, main, to Vercel project `claimremedyadjusters.com` in `brandonginartebusiness-5797s-projects`.
- The Vercel connector, CLI, and Chrome session currently identify a different account, `alexsalicio23-8828`, without access to CRA's owning team. Automatic Git deployment still works; project administration does not.
- Supabase browser session requires sign-in. No credentials were changed, and no database replacement, migration, upgrade, or deletion was attempted.
- Resend credentials authenticate for read-only domain inspection, and `claimremedyadjusters.com` is verified.

## Recovery and acceptance steps

1. Sign into Supabase with the account owning **cra-leads**. Inspect its status and restore the existing project if Studio offers restoration. Preserve existing lead data and private Storage files. Do not delete/recreate or start a paid plan as a substitute for diagnosis.
2. Confirm the project URL and service-role key match the production Vercel environment. Keep the service-role key server-only. If a configuration change is needed, redeploy and verify the production alias.
3. Run `node --env-file=.env.local scripts/check-lead-services.mjs` from the app root after configuration is confirmed. It is read-only, requests zero customer rows, checks the expected columns and private attachment bucket, and never prints secret values. Its output describes only the environment supplied to that process, not production automatically.
4. Inspect table structure, defaults, constraints, and RLS before applying any schema changes. The app needs `id`, `full_name`, `phone`, `email`, `service_page`, `help_type`, `claim_number`, `message`, `locale`, `status`, `attachments`, and `created_at`. Keep RLS enabled; server routes use the service-role key. Keep `lead-attachments` private.
5. Submit uniquely marked EN and ES test leads. Verify each creates one row; optional details update that same row and reach the team email. Verify one harmless test attachment can be uploaded, associated, and retrieved through a signed link.
6. Correlate the safe operational log's Resend message ID with provider delivery and the destination inbox. An accepted email is not yet confirmed delivered. Avoid customer review requests and exclude QA from advertising conversions.

## Application repairs in this release

- Optional details now generate an **Updated inquiry** email using the existing row and its merged fields, without another lead or conversion. Omitted messages and first-touch attribution are preserved. Unchanged repeated updates do not write or notify again.
- The API distinguishes email provider acceptance (`emailAccepted`) from recipient delivery and logs the provider message ID without customer data. The English and Spanish confirmation screens offer direct phone/WhatsApp contact if the request is saved but the staff alert cannot be confirmed.
- Database calls, attachment-link preparation, and email responses have bounded deadlines. Missing attachment links are flagged in the staff email.
- Review-request GET links are read-only. Sending requires a fresh browser-bound confirmation and same-origin POST. An atomic status claim prevents concurrent sends. Failed or ambiguous attempts remain recorded for manual provider inspection, avoiding automatic repeated customer messages.
- `npm run test:leads` includes lead and review-request tests; `npm run check:lead-services` is a read-only environment health check.

Known remaining limitation: there is no durable notification outbox. If enrichment saves but its email fails, an unchanged resubmission does not automatically resend that email; the website shows a direct-contact notice. Adding a retry queue requires confirmed database access and schema review. Initial lead insertion is not database-wide idempotent across concurrent submissions.

## Evidence files

Local receipts are under `C:\Users\capit\OneDrive\Documents\ChatGPT\CRA\output\seo-fixes-2026-11-28`: `live-lead-delivery-check.json`, `live-lead-resend-status.json`, and `live-lead-inbox-verification.json`.

Provider references: [Supabase project pausing and restoration](https://supabase.com/docs/guides/platform/free-project-pausing), [Resend sent-email status](https://resend.com/docs/api-reference/emails/retrieve-email).
