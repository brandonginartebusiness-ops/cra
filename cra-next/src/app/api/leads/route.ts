import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabaseServer';
import { sendMetaCapiLead } from '@/lib/metaCapi';
import { sendLeadSms } from '@/lib/twilioSms';
import { buildReviewRequestUrl } from '@/lib/reviewRequest';
import { fetchJsonWithTimeout } from '@/lib/fetchJsonWithTimeout';
import { attributionNote, safePagePath } from '@/lib/leadAttribution';
import { createLeadToken, verifyLeadToken } from '@/lib/leadSecurity';
import { cities } from '@/data/cities';
import { createHash } from 'node:crypto';

// Default Hobby/Pro ceiling is 10-15s — this route awaits an outbound email
// send before falling back to a best-effort SMS/CAPI fan-out, so give it
// headroom (each outbound call below is itself capped at 10s).
export const maxDuration = 30;
const DB_TIMEOUT_MS = 6_000;
type Attachment = { name: string; path: string; size: number; type: string };
type EmailAcceptance = { accepted: boolean; messageId?: string };

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Per-instance in-memory rate limiter: max 5 lead submissions per IP per 10 min.
// Each outbound call (Resend + Twilio + Meta CAPI) costs real money, so we're
// stricter here than the chat route's 20/10min. Per-instance caveat: Vercel can
// run multiple warm instances — this catches the common single-instance bot/retry
// case, not a cross-instance global guarantee. Pair with a Vercel WAF rule for
// cross-instance enforcement.
const leadsRateLimitMap = new Map<string, { count: number; resetAt: number }>();
const LEADS_RATE_LIMIT = 5;
const LEADS_RATE_WINDOW_MS = 10 * 60 * 1000;

function checkLeadsRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = leadsRateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    leadsRateLimitMap.set(ip, { count: 1, resetAt: now + LEADS_RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= LEADS_RATE_LIMIT) return false;
  entry.count++;
  return true;
}

const rateLimitCleanup = setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of leadsRateLimitMap) {
    if (now > entry.resetAt) leadsRateLimitMap.delete(ip);
  }
}, LEADS_RATE_WINDOW_MS);
rateLimitCleanup.unref?.();

function parseCookies(header: string | null): Record<string, string> {
  if (!header) return {};
  const out: Record<string, string> = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const name = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (name) out[name] = value;
  }
  return out;
}

function firstIp(header: string | null): string | null {
  if (!header) return null;
  const first = header.split(",")[0]?.trim();
  return first || null;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

const VALID_HELP_TYPES = new Set(['denied', 'underpaid', 'new_claim', 'protect', 'appraisal', 'other']);
const VALID_SERVICE_PAGES = new Set([
  // service pages
  'storm-hurricane', 'water-damage', 'fire-smoke', 'roof-claims', 'appraisal', 'contact', 'homepage',
  'mold-claims', 'denied-claims', 'commercial-property', 'do-i-need-a-public-adjuster', 'services', 'areas',
  // spanish (/es) pages
  'es-homepage', 'es-contact',
  // city area pages
  'miami-lakes', 'hialeah', 'miami', 'doral', 'miami-gardens', 'homestead', 'kendall',
  'coral-gables', 'north-miami', 'miami-beach', 'fort-lauderdale', 'hollywood',
  'pembroke-pines', 'miramar', 'coral-springs', 'pompano-beach', 'boca-raton',
  'west-palm-beach', 'boynton-beach', 'delray-beach', 'jupiter', 'tampa',
  'st-petersburg', 'clearwater', 'sarasota', 'fort-myers', 'naples', 'orlando',
  'jacksonville', 'tallahassee', 'gainesville', 'daytona-beach', 'ocala', 'key-west',
]);
for (const city of cities) {
  VALID_SERVICE_PAGES.add(city.slug);
  VALID_SERVICE_PAGES.add(`es-area-${city.slug}`);
}
for (const page of [...VALID_SERVICE_PAGES]) {
  if (!page.startsWith('es-')) VALID_SERVICE_PAGES.add(`es-${page}`);
}

/**
 * Build the persisted message, folding ZIP + "already filed?" into the existing
 * `message` column so they survive in the DB record without a schema change.
 * Deterministic from the request body, so Step 1 (insert) and Step 2 (update)
 * produce the same string — the enrichment update never clobbers these extras.
 */
function composeLeadMessage(body: Record<string, unknown>, existingMessage?: string | null): string | null {
  // Enrichment retains the original saved attribution rather than trusting a
  // later request to rewrite its first touch. No new database columns required.
  const marker = '[Website attribution]\n';
  let previousBase = existingMessage?.trim() || '';
  let sourceNote = attributionNote(body.attribution);
  const markerIndex = previousBase.lastIndexOf(marker);
  if (markerIndex >= 0) {
    try {
      JSON.parse(previousBase.slice(markerIndex + marker.length));
      // This was already sanitized when saved; retaining it also preserves an
      // old first touch that has aged past the browser's capture expiration.
      sourceNote = previousBase.slice(markerIndex);
      previousBase = previousBase.slice(0, markerIndex).trimEnd();
    } catch { /* A literal marker in a customer's message is not metadata. */ }
  }
  const paragraphs = previousBase.split('\n\n');
  const previousExtras = paragraphs.at(-1) || '';
  const hasStoredExtras = /^(?:ZIP: [^\n·]{1,10}(?: · )?)?(?:Already filed a claim: (?:Yes|No))?$/.test(previousExtras) && Boolean(previousExtras);
  let previousZip = '';
  let previousFiled = '';
  if (hasStoredExtras) {
    previousZip = previousExtras.match(/^ZIP: ([^\n·]{1,10})/)?.[1].trim() || '';
    previousFiled = previousExtras.includes('Already filed a claim: Yes') ? 'yes' : previousExtras.includes('Already filed a claim: No') ? 'no' : '';
    paragraphs.pop();
    previousBase = paragraphs.join('\n\n');
  }
  const base = typeof body.message === 'string' ? body.message.trim() : previousBase;
  const zip = typeof body.zip === 'string' ? body.zip.trim() : previousZip;
  const filed = typeof body.filed_claim === 'string' ? body.filed_claim : previousFiled;
  const extras: string[] = [];
  if (zip) extras.push(`ZIP: ${zip}`);
  if (filed === 'yes') extras.push('Already filed a claim: Yes');
  else if (filed === 'no') extras.push('Already filed a claim: No');
  const composed = [base, extras.length ? extras.join(' · ') : '', sourceNote]
    .filter(Boolean)
    .join('\n\n');
  return composed || null;
}

function canonicalAttachments(attachments: Attachment[]): string {
  return JSON.stringify(attachments.map(({ path, name, size, type }) => ({ path, name, size, type })).sort((a, b) => a.path.localeCompare(b.path)));
}

export async function POST(request: NextRequest) {
  try {
    // Payload size guard — reject anything over 32 KB
    const contentLength = request.headers.get('content-length');
    if (contentLength && parseInt(contentLength, 10) > 32_768) {
      return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
    }

    // Rate limit before parsing the body to minimize work for bot traffic
    const clientIpForRateLimit =
      firstIp(request.headers.get('x-forwarded-for')) ??
      request.headers.get('x-real-ip') ??
      'unknown';
    if (!checkLeadsRateLimit(clientIpForRateLimit)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes and try again.' },
        { status: 429 }
      );
    }

    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).length > 32_768) {
      return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
    }
    let body;
    try { body = JSON.parse(rawBody); } catch {
      return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    // Honeypot — bots fill hidden fields, humans don't
    if (body.website || body.company) {
      return NextResponse.json({ message: 'Lead submitted successfully', saved: false, emailAccepted: false }, { status: 201 });
    }

    for (const key of ['phone', 'service_page', 'full_name', 'email', 'claim_number', 'zip', 'message', 'help_type', 'filed_claim', 'locale', 'step']) {
      if (body[key] !== undefined && typeof body[key] !== 'string') {
        return NextResponse.json({ error: 'Invalid field type' }, { status: 400 });
      }
    }

    const { phone, service_page } = body;
    if (!phone || !service_page) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (!/^[+\d\s().-]+$/.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
      return NextResponse.json({ error: 'Invalid phone number' }, { status: 400 });
    }
    if (body.step && body.step !== 'initial' && body.step !== 'complete') {
      return NextResponse.json({ error: 'Invalid step' }, { status: 400 });
    }

    // Field length caps — only check fields that were provided
    if (
      (body.full_name && body.full_name.length > 120) ||
      phone.length > 30 ||
      (body.email && body.email.length > 254) ||
      (body.claim_number && body.claim_number.length > 60) ||
      (body.zip && body.zip.length > 10) ||
      (body.message && body.message.length > 2000)
    ) {
      return NextResponse.json({ error: 'Field value too long' }, { status: 400 });
    }

    // Email format only validated if provided (Step 1 of 2-step form has no email yet)
    if (body.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(body.email)) {
        return NextResponse.json(
          { error: 'Invalid email address' },
          { status: 400 }
        );
      }
    }

    // Allowlist enum fields only if provided
    if (body.help_type && !VALID_HELP_TYPES.has(body.help_type)) {
      return NextResponse.json({ error: 'Invalid help_type' }, { status: 400 });
    }
    if (body.filed_claim && body.filed_claim !== 'yes' && body.filed_claim !== 'no') {
      return NextResponse.json({ error: 'Invalid filed_claim' }, { status: 400 });
    }
    if (!VALID_SERVICE_PAGES.has(service_page)) {
      return NextResponse.json({ error: 'Invalid service_page' }, { status: 400 });
    }

    // Locale tag — only 'en'/'es' supported; default 'en'. Lets the team know to
    // call a /es lead back in Spanish.
    const locale = body.locale === 'es' ? 'es' : 'en';

    // Validate attachments shape if provided
    let attachments: Attachment[] = [];
    if (body.attachments !== undefined && !Array.isArray(body.attachments)) {
      return NextResponse.json({ error: 'Invalid attachments' }, { status: 400 });
    }
    if (Array.isArray(body.attachments) && body.attachments.length > 0) {
      if (body.attachments.length > 5) {
        return NextResponse.json({ error: 'Too many attachments' }, { status: 400 });
      }
      attachments = body.attachments
        .filter(
          (a: unknown): a is { name: string; path: string; size: number; type: string } =>
            typeof a === 'object' &&
            a !== null &&
            typeof (a as { name: unknown }).name === 'string' &&
            typeof (a as { path: unknown }).path === 'string' &&
            typeof (a as { size: unknown }).size === 'number' &&
            typeof (a as { type: unknown }).type === 'string'
        )
        .slice(0, 5);
      if (attachments.length !== body.attachments.length || attachments.some((a) =>
        a.name.length > 180 || a.type.length > 100 || !Number.isFinite(a.size) || a.size <= 0 || a.size > 4 * 1024 * 1024 ||
        !/^\d{4}-\d{2}-\d{2}\/[0-9a-f-]{36}\/\d+-[a-zA-Z0-9._-]{1,80}$/.test(a.path)
      )) {
        return NextResponse.json({ error: 'Invalid attachment metadata' }, { status: 400 });
      }
    }

    // Step 2 ("complete") with a lead_id from Step 1 → UPDATE the existing row,
    // notify staff about changed details without creating another lead/conversion.
    const leadIdRaw = body.lead_id;
    const leadId =
      typeof leadIdRaw === 'number' || (typeof leadIdRaw === 'string' && /^\d+$/.test(leadIdRaw))
        ? Number(leadIdRaw)
        : null;
    const isEnrichmentUpdate = body.step === 'complete' && leadId !== null;

    if (isEnrichmentUpdate) {
      const secret = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
      if (!verifyLeadToken(body.lead_token, leadId, secret)) {
        return NextResponse.json({ error: 'Invalid or expired request. Please share additional details with our team.' }, { status: 403 });
      }
      const { data: existing, error: lookupError } = await supabaseServer.from('leads')
        .select('id,full_name,phone,email,claim_number,help_type,message,service_page,locale,attachments')
        .eq('id', leadId).abortSignal(AbortSignal.timeout(DB_TIMEOUT_MS)).single();
      if (lookupError || !existing) {
        return NextResponse.json({ error: 'Unable to load the original request', emailAccepted: false }, { status: lookupError ? 503 : 404 });
      }
      const updatePayload: Record<string, unknown> = {};
      for (const field of ['full_name', 'email', 'claim_number', 'help_type'] as const) {
        if (typeof body[field] === 'string' && body[field].trim() && body[field].trim() !== existing[field]) {
          updatePayload[field] = body[field].trim();
        }
      }
      if (typeof body.message === 'string' || typeof body.zip === 'string' || typeof body.filed_claim === 'string') {
        const nextMessage = composeLeadMessage(body, existing.message);
        if (nextMessage !== existing.message) updatePayload.message = nextMessage;
      }
      const existingAttachments: Attachment[] = Array.isArray(existing.attachments) ? existing.attachments : [];
      if (attachments.length > 0 && canonicalAttachments(attachments) !== canonicalAttachments(existingAttachments)) updatePayload.attachments = attachments;

      if (Object.keys(updatePayload).length === 0) {
        return NextResponse.json({ message: 'Nothing to update', leadId, saved: true, enriched: true, changed: false, emailAccepted: false, notificationSkipped: true }, { status: 200 });
      }

      const { error: updateError } = await supabaseServer
        .from('leads')
        .update(updatePayload)
        .eq('id', leadId)
        .abortSignal(AbortSignal.timeout(DB_TIMEOUT_MS));

      if (updateError) {
        console.error('[leads] update_failed', { leadId, code: updateError.code });
        return NextResponse.json({ error: 'Failed to update lead', emailAccepted: false }, { status: 500 });
      }

      const merged = { ...existing, ...updatePayload };
      const nextAttachments = updatePayload.attachments ? attachments : existingAttachments;
      const revision = createHash('sha256').update(JSON.stringify({
        full_name: merged.full_name, email: merged.email, claim_number: merged.claim_number,
        help_type: merged.help_type, message: merged.message, attachments: canonicalAttachments(nextAttachments),
      })).digest('hex');
      let notification: EmailAcceptance = { accepted: false };
      try {
        notification = await sendEmailNotification(merged, nextAttachments, {
          leadId, kind: 'details', idempotencyKey: `cra-lead-details/${leadId}/${revision}`,
        });
      } catch {
        console.error('[leads] notification_failed', { leadId, kind: 'details' });
      }
      return NextResponse.json({ message: 'Lead enriched', leadId, saved: true, enriched: true, changed: true, emailAccepted: notification.accepted }, { status: 200 });
    }
    // Optional details must never silently become a second new lead if the
    // original request was captured by email during a database outage.
    if (body.step === 'complete') {
      return NextResponse.json({ error: 'Share additional details with our team by phone or WhatsApp.' }, { status: 400 });
    }

    // Otherwise: INSERT a new row (Step 1 or single-step submit).
    // Supabase `leads` table has NOT NULL on full_name/email/help_type and likely
    // a CHECK constraint on help_type. Use safe defaults for partial Step-1 submits.
    const payload = {
      full_name: body.full_name || 'Pending',
      phone: body.phone,
      email: body.email || '',
      claim_number: body.claim_number || null,
      help_type: body.help_type || 'other',
      message: composeLeadMessage(body),
      service_page: body.service_page,
      locale,
      status: 'new',
      attachments,
    };

    let inserted: { id: number } | null = null;
    let error: { code?: string; message?: string } | null = null;
    try {
      const result = await supabaseServer
        .from('leads')
        .insert([payload])
        .select('id')
        .abortSignal(AbortSignal.timeout(DB_TIMEOUT_MS))
        .single();
      inserted = result.data;
      error = result.error;
    } catch {
      // Missing configuration and thrown connection errors must also reach the
      // email fallback, rather than exit before the team's copy can be captured.
      error = { code: 'CONNECTION_ERROR', message: 'Database capture unavailable' };
    }

    // Safety net: if the DB write fails, DON'T bail here. Fall through and try to
    // deliver the lead via email/SMS so a database outage can never silently
    // swallow a paid lead. The final response is based on whether email got through.
    const dbFailed = Boolean(error) || !Number.isSafeInteger(inserted?.id);
    if (error) {
      console.error('[leads] insert_failed', { code: error.code });
    }

    const newLeadId = inserted?.id ?? null;

    // Side-effects (email + Meta CAPI) — non-blocking, must never fail the response
    const eventId =
      typeof body.event_id === 'string' && UUID_REGEX.test(body.event_id)
        ? body.event_id
        : null;

    const cookies = parseCookies(request.headers.get('cookie'));
    const clientIp =
      firstIp(request.headers.get('x-forwarded-for')) ??
      request.headers.get('x-real-ip');
    const userAgent = request.headers.get('user-agent');
    let sourcePath = '/';
    try { sourcePath = safePagePath(new URL(request.headers.get('referer') || '').pathname); } catch { /* No referrer. */ }
    const eventSourceUrl = `https://claimremedyadjusters.com${sourcePath}`;

    // Provider acceptance is observable here; recipient delivery is a separate
    // Resend event. SMS + CAPI remain best-effort and never determine success.
    let notification: EmailAcceptance = { accepted: false };
    try {
      notification = await sendEmailNotification({ ...body, message: composeLeadMessage(body) }, attachments, { dbFailed, leadId: newLeadId, kind: 'initial' });
    } catch {
      console.error('[leads] notification_failed', { leadId: newLeadId, kind: 'initial' });
    }

    await Promise.allSettled([
      eventId && !dbFailed
        ? sendMetaCapiLead({
            eventId,
            eventSourceUrl,
            clientIp,
            userAgent,
            fbc: cookies._fbc ?? null,
            fbp: cookies._fbp ?? null,
            lead: {
              full_name: body.full_name || '',
              email: body.email || '',
              phone: body.phone,
              state: 'FL',
            },
          }).catch(() => {
            console.error('[capi] unexpected_error', { leadId: newLeadId });
          })
        : Promise.resolve(),
      sendLeadSms({
        full_name: body.full_name || '',
        phone: body.phone,
        email: body.email || '',
        help_type: body.help_type || '',
        service_page: body.service_page,
        message: composeLeadMessage(body),
        dbFailed,
      }).catch(() => {
        console.error('[twilio] unexpected_error', { leadId: newLeadId });
      }),
    ]);

    // If the DB write failed AND we couldn't even email it, the lead is genuinely
    // lost — tell the visitor so they can retry. Otherwise it was captured (via DB
    // and/or email), so return success and keep the visitor on the thank-you path.
    if (dbFailed && !notification.accepted) {
      return NextResponse.json(
        { error: 'Failed to submit lead', emailAccepted: false },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: 'Lead submitted successfully',
        leadId: newLeadId,
        saved: !dbFailed,
        captured: true,
        emailAccepted: notification.accepted,
        leadToken: !dbFailed && newLeadId !== null ? createLeadToken(newLeadId, process.env.SUPABASE_SERVICE_ROLE_KEY || '') : null,
      },
      { status: 201 }
    );
  } catch {
    console.error('[leads] request_failed');
    return NextResponse.json(
      { error: 'Internal server error', emailAccepted: false },
      { status: 500 }
    );
  }
}

async function generateAttachmentLinks(
  attachments: Attachment[]
): Promise<Array<{ name: string; size: number; signedUrl: string }>> {
  if (attachments.length === 0) return [];
  // Signing is concurrent and bounded so Storage cannot consume the entire
  // request deadline and prevent the staff notification from being attempted.
  const expiresIn = 60 * 60 * 24 * 30;
  type SignedAttachment = { name: string; size: number; signedUrl: string };
  const pending = Promise.all(attachments.map(async (att): Promise<SignedAttachment | null> => {
    try {
      const { data, error } = await supabaseServer.storage.from('lead-attachments').createSignedUrl(att.path, expiresIn);
      return !error && data?.signedUrl ? { name: att.name, size: att.size, signedUrl: data.signedUrl } : null;
    } catch { return null; }
  })).then((results) => results.filter((result): result is SignedAttachment => result !== null));
  let timeout: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      pending,
      new Promise<SignedAttachment[]>((resolve) => { timeout = setTimeout(() => resolve([]), 4_000); }),
    ]);
  } finally {
    clearTimeout(timeout);
  }
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

async function sendEmailNotification(
  lead: Record<string, string>,
  attachments: Attachment[] = [],
  opts: { dbFailed?: boolean; leadId?: number | null; kind?: 'initial' | 'details'; idempotencyKey?: string } = {}
): Promise<EmailAcceptance> {
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey || resendApiKey === 're_PLACEHOLDER_GET_FROM_RESEND') {
    console.warn('[leads] RESEND_API_KEY not configured — email notification skipped');
    return { accepted: false };
  }

  const helpTypeLabels: Record<string, string> = {
    denied: 'My claim was denied',
    underpaid: 'My claim was underpaid',
    new_claim: 'I need someone to handle my claim from the start',
    protect: 'I want to protect myself for a better settlement',
    appraisal: 'I need appraisal services',
    other: 'Other',
  };

  const servicePageLabels: Record<string, string> = {
    'storm-hurricane': 'Storm & Hurricane',
    'water-damage': 'Water Damage',
    'fire-smoke': 'Fire & Smoke',
    'roof-claims': 'Roof Claims',
    appraisal: 'Appraisal Services',
    contact: 'Contact Page',
    'es-homepage': 'Spanish — Homepage',
    'es-contact': 'Spanish — Contact',
  };

  // Escape all user-supplied fields before HTML interpolation
  const name = escapeHtml(lead.full_name ?? '');
  const phone = escapeHtml(lead.phone ?? '');
  const email = escapeHtml(lead.email ?? '');
  const claimNumber = lead.claim_number ? escapeHtml(lead.claim_number) : null;
  const message = lead.message ? escapeHtml(lead.message) : null;
  const zip = lead.zip ? escapeHtml(lead.zip) : null;
  const filedClaim =
    lead.filed_claim === 'yes' ? 'Yes' : lead.filed_claim === 'no' ? 'No' : null;
  const helpTypeLabel = helpTypeLabels[lead.help_type] ?? escapeHtml(lead.help_type ?? '');
  const servicePageLabel = servicePageLabels[lead.service_page] ?? escapeHtml(lead.service_page ?? '');

  // This link opens a review/confirmation page; the subsequent explicit POST
  // is the only action that sends a customer's review request.
  const reviewRequestUrl = opts.leadId != null ? buildReviewRequestUrl(opts.leadId) : null;
  const reviewRequestHtml = reviewRequestUrl
    ? `
        <div style="margin-top: 8px; padding: 16px; background: #0d1f1c; border: 1px solid #134e4a; border-radius: 8px;">
          <p style="color: #9999aa; font-size: 13px; margin: 0 0 10px;">Closed this claim? Review the recipient and confirm before sending a review request:</p>
          <a href="${reviewRequestUrl}" style="display: inline-block; background: #0d9488; color: #ffffff; text-decoration: none; font-weight: bold; font-size: 14px; padding: 12px 22px; border-radius: 6px;">Review and confirm for ${name || 'this client'}</a>
        </div>
      `
    : '';

  const signedAttachments = await generateAttachmentLinks(attachments);
  const unavailableLinks = attachments.length - signedAttachments.length;
  const attachmentsHtml = signedAttachments.length
    ? `
        <tr>
          <td style="padding: 8px 0; color: #9999aa; vertical-align: top;">Attachments</td>
          <td style="padding: 8px 0;">
            ${signedAttachments
              .map(
                (a) => `
              <div style="margin-bottom: 6px;">
                <a href="${escapeHtml(a.signedUrl)}" style="color: #3b82f6; text-decoration: underline;">${escapeHtml(a.name)}</a>
                <span style="color: #666677; font-size: 12px;"> · ${formatBytes(a.size)}</span>
              </div>
            `
              )
              .join('')}
            <div style="color: #666677; font-size: 11px; margin-top: 4px;">Links expire in 30 days.</div>
          </td>
        </tr>
      `
    : '';
  const attachmentWarning = unavailableLinks > 0
    ? `<tr><td colspan="2" style="padding:8px 0;color:#fbbf24;">${unavailableLinks} attachment link(s) could not be generated. Check the saved inquiry's attachments in the database.</td></tr>`
    : '';
  const notificationTitle = opts.kind === 'details' ? `Updated inquiry #${opts.leadId}` : 'New Lead';

  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #0a0a0f; color: #f0f0f5; padding: 24px; border-radius: 12px;">
        ${opts.dbFailed ? `<div style="background:#7f1d1d;color:#ffffff;padding:14px 16px;border-radius:8px;margin-bottom:16px;font-size:14px;line-height:1.5;">⚠️ <strong>DATABASE WRITE FAILED — this lead was NOT saved to your database.</strong><br>Save these details manually now. Your leads database may be down — contact your developer to restore it.</div>` : ''}
        <h2 style="color: #3b82f6; margin-top: 0;">${notificationTitle} — Claim Remedy Adjusters</h2>
        ${opts.kind === 'details' ? '<p style="font-size:13px;color:#9999aa;">Additional details for an existing inquiry. This is not a new lead.</p>' : ''}
        <hr style="border-color: #222233;">
        <table style="width: 100%; color: #f0f0f5; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #9999aa; width: 140px;">Name</td>
            <td style="padding: 8px 0; font-weight: bold;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #9999aa;">Phone</td>
            <td style="padding: 8px 0;"><a href="tel:${phone}" style="color: #3b82f6;">${phone}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #9999aa;">Email</td>
            <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #3b82f6;">${email}</a></td>
          </tr>
          ${zip ? `
          <tr>
            <td style="padding: 8px 0; color: #9999aa;">Property ZIP</td>
            <td style="padding: 8px 0;">${zip}</td>
          </tr>
          ` : ''}
          ${filedClaim ? `
          <tr>
            <td style="padding: 8px 0; color: #9999aa;">Already filed a claim?</td>
            <td style="padding: 8px 0; font-weight: bold;">${filedClaim}</td>
          </tr>
          ` : ''}
          ${claimNumber ? `
          <tr>
            <td style="padding: 8px 0; color: #9999aa;">Claim Number</td>
            <td style="padding: 8px 0;">${claimNumber}</td>
          </tr>
          ` : ''}
          <tr>
            <td style="padding: 8px 0; color: #9999aa;">How Can We Help</td>
            <td style="padding: 8px 0;">${helpTypeLabel}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #9999aa;">Service Page</td>
            <td style="padding: 8px 0; color: #22c55e; font-weight: bold;">${servicePageLabel}</td>
          </tr>
          ${message ? `
          <tr>
            <td style="padding: 8px 0; color: #9999aa; vertical-align: top;">Message</td>
            <td style="padding: 8px 0;">${message}</td>
          </tr>
          ` : ''}
          ${attachmentsHtml}
          ${attachmentWarning}
        </table>
        ${reviewRequestHtml}
        <hr style="border-color: #222233;">
        <p style="color: #666677; font-size: 12px; margin-bottom: 0;">
          This lead was submitted via claimremedyadjusters.com
        </p>
      </div>
    </div>
  `;

  const response = await fetchJsonWithTimeout('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${resendApiKey}`,
      ...(opts.idempotencyKey ? { 'Idempotency-Key': opts.idempotencyKey } : {}),
    },
    body: JSON.stringify({
      from: 'Claim Remedy Leads <leads@claimremedyadjusters.com>',
      to: ['brandonginartebusiness@gmail.com', 'office@cradjusters.com'],
      subject: `${opts.dbFailed ? '⚠️ DB DOWN (unsaved) — ' : ''}${lead.locale === 'es' ? '[ES] ' : ''}${notificationTitle}: ${name} — ${servicePageLabel}`,
      html: emailHtml,
    }),
  }, 8_000);

  if (!response.ok) {
    console.error('[leads] notification_rejected', { leadId: opts.leadId ?? null, kind: opts.kind ?? 'initial', status: response.status });
    return { accepted: false };
  }
  const result = response.data && typeof response.data === 'object' ? response.data as { id?: unknown } : null;
  const messageId = typeof result?.id === 'string' && /^[a-zA-Z0-9-]{1,100}$/.test(result.id) ? result.id : null;
  if (!messageId) {
    console.error('[leads] notification_unconfirmed', { leadId: opts.leadId ?? null, kind: opts.kind ?? 'initial', status: response.status });
    return { accepted: false };
  }
  console.info('[leads] notification_accepted', { leadId: opts.leadId ?? null, kind: opts.kind ?? 'initial', messageId, status: response.status });
  return { accepted: true, messageId };
}
