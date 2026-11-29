// Node 24 native TypeScript execution. All lead-route side effects are mocked;
// fetch is blocked so these tests cannot write to customer systems.
import assert from 'node:assert/strict';
import { test, beforeEach } from 'node:test';
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const appRoot = fileURLToPath(new URL('../', import.meta.url));
const mockSource = {
  'next/server': 'export class NextRequest extends Request {}; export const NextResponse = Response;',
  '@/lib/supabaseServer': 'export const supabaseServer = globalThis.__craMocks.supabase;',
  '@/lib/metaCapi': 'export const sendMetaCapiLead = (...args) => globalThis.__craMocks.capi(...args);',
  '@/lib/twilioSms': 'export const sendLeadSms = (...args) => globalThis.__craMocks.sms(...args);',
  '@/lib/reviewRequest': 'export const buildReviewRequestUrl = () => null;',
  '@/lib/fetchWithTimeout': 'export const fetchWithTimeout = (...args) => globalThis.__craMocks.email(...args);',
};
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (mockSource[specifier]) return { url: `data:text/javascript,${encodeURIComponent(mockSource[specifier])}`, shortCircuit: true };
    if (specifier === './fetchWithTimeout') return { url: `data:text/javascript,${encodeURIComponent(mockSource['@/lib/fetchWithTimeout'])}`, shortCircuit: true };
    if (specifier.startsWith('@/')) return { url: pathToFileURL(path.join(appRoot, 'src', specifier.slice(2) + '.ts')).href, shortCircuit: true };
    if (specifier.startsWith('.') && context.parentURL?.startsWith('file:')) {
      const candidate = new URL(specifier + '.ts', context.parentURL);
      if (existsSync(candidate)) return { url: candidate.href, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});

const state = {};
globalThis.fetch = async () => { throw new Error('Network disabled in isolated lead tests'); };
process.env.SUPABASE_SERVICE_ROLE_KEY = 'isolated-test-secret-not-a-real-credential';
delete process.env.RESEND_API_KEY;
delete process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
delete process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL;

function builder() {
  let mode = 'lookup';
  return {
    insert(payload) { mode = 'insert'; state.inserts.push(payload); return this; },
    update(payload) { mode = 'update'; state.updates.push(payload); return this; },
    select() { return this; },
    eq() { return this; },
    abortSignal() { return this; },
    single() {
      if (mode === 'insert' && state.throwInsert) throw new Error('Mock connection failed');
      return Promise.resolve(mode === 'insert' ? state.insertResult : state.lookupResult);
    },
    then(resolve, reject) { return Promise.resolve(state.updateResult).then(resolve, reject); },
  };
}
globalThis.__craMocks = {
  supabase: { from: builder, storage: { from: () => ({ createSignedUrl: async () => ({ data: { signedUrl: 'https://example.test/attachment' } }) }) } },
  capi: async (payload) => { state.capi.push(payload); },
  sms: async (payload) => { state.sms.push(payload); },
  email: async (_url, payload) => { state.emails.push(payload); return state.emailResponse; },
};

const { createAttributionTouch, sanitizeAttribution, safePagePath, captureAttribution } = await import('../src/lib/leadAttribution.ts');
const { createLeadToken, verifyLeadToken } = await import('../src/lib/leadSecurity.ts');
const { isHumanOrStopRequest } = await import('../src/lib/chatControl.ts');
const { safeEventParameters, trackLead, trackEvent } = await import('../src/lib/tracking.ts');
const { POST } = await import('../src/app/api/leads/route.ts');
const { sendLeadSms: actualSendLeadSms } = await import('../src/lib/twilioSms.ts');
let requestNumber = 0;
function storage() {
  const entries = new Map();
  return { getItem: (key) => entries.get(key) ?? null, setItem: (key, value) => entries.set(key, value), removeItem: (key) => entries.delete(key) };
}
beforeEach(() => {
  Object.assign(state, {
    inserts: [], updates: [], capi: [], sms: [], emails: [],
    insertResult: { data: { id: 42 }, error: null },
    throwInsert: false,
    lookupResult: { data: { id: 42, message: null }, error: null },
    updateResult: { error: null },
    emailResponse: Response.json({ id: 'mock-email' }),
  });
  delete process.env.RESEND_API_KEY;
  delete process.env.TWILIO_ACCOUNT_SID;
  delete process.env.TWILIO_AUTH_TOKEN;
  delete process.env.TWILIO_FROM_NUMBER;
  delete process.env.TWILIO_NOTIFICATION_NUMBER;
  globalThis.sessionStorage = storage();
  globalThis.localStorage = storage();
  globalThis.window = { location: { href: 'https://claimremedyadjusters.com/contact?email=secret@example.com', pathname: '/contact', origin: 'https://claimremedyadjusters.com' }, dataLayer: [] };
  globalThis.document = { referrer: 'https://www.google.com/search?q=private' };
});

function request(body, headers = {}) {
  return new Request('https://claimremedyadjusters.com/api/leads', {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': `192.0.2.${++requestNumber}`, ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}
const baseLead = { phone: '(305) 555-0123', service_page: 'homepage', step: 'initial', event_id: '550e8400-e29b-41d4-a716-446655440000' };

test('attribution drops contact info, full query strings, referrer paths and unrecognized fields', () => {
  const touch = createAttributionTouch('https://claimremedyadjusters.com/contact?utm_source=facebook&utm_campaign=roof-test&utm_content=person%40example.com&utm_term=305-555-0123&email=private', 'https://google.com/search?q=private');
  assert.equal(touch.landing_path, '/contact');
  assert.equal(touch.referrer_host, 'google.com');
  assert.equal(touch.utm_source, 'facebook');
  assert.equal(touch.utm_campaign, 'roof-test');
  assert.equal(touch.utm_content, undefined);
  assert.equal(touch.utm_term, undefined);
  const safe = sanitizeAttribution({ first_touch: { ...touch, email: 'secret' }, session_touch: touch, query: 'secret' });
  assert(!JSON.stringify(safe).includes('secret'));
  assert.equal(safePagePath('/contact?phone=123#name'), '/contact');
  assert.equal(safePagePath('//evil.example/path'), '/');
  assert.equal(safePagePath('/user@example.com'), '/');
  assert.equal(safePagePath('/3055550123'), '/');
});

test('attribution rejects old/future and malformed payloads; first touch survives navigation', () => {
  const current = createAttributionTouch('https://claimremedyadjusters.com/?utm_source=facebook', '');
  assert.equal(sanitizeAttribution({ first_touch: { ...current, captured_at: '2000-01-01' }, session_touch: current }), null);
  assert.equal(sanitizeAttribution({ first_touch: [], session_touch: current }), null);
  window.location.href = 'https://claimremedyadjusters.com/?utm_source=facebook';
  const first = captureAttribution();
  window.location.href = 'https://claimremedyadjusters.com/contact';
  const later = captureAttribution();
  assert.equal(first.first_touch.utm_source, 'facebook');
  assert.deepEqual(later.first_touch, first.first_touch);
  assert.deepEqual(later.session_touch, first.session_touch);
});

test('GA4 strips all unapproved fields, queues early events and counts one saved lead only', async () => {
  assert.deepEqual(safeEventParameters({ phone: '3055550123', email: 'person@example.com', message: 'secret', page_location: '?email=secret', locale: 'es', form_id: 'claim_review' }), { form_id: 'claim_review', locale: 'es' });
  trackEvent('contact_intent', { contact_method: 'phone', phone: 'secret', locale: 'en' });
  const eventId = '650e8400-e29b-41d4-a716-446655440001';
  await trackLead({ eventId, saved: false });
  await trackLead({ eventId, saved: true, servicePage: 'homepage', locale: 'en', email: 'person@example.com' });
  await trackLead({ eventId, saved: true });
  const events = window.dataLayer.map((args) => Array.from(args));
  assert.equal(events[0][0], 'js');
  assert.equal(events[1][0], 'config');
  assert.equal(events[1][2].send_page_view, false);
  assert.equal(events.filter((event) => event[1] === 'generate_lead').length, 1);
  assert.equal(events.filter((event) => event[1] === 'contact_intent').length, 1);
  assert(!JSON.stringify(events).includes('person@example.com'));
  assert(!JSON.stringify(events).includes('?'));
  assert(!JSON.stringify(events).includes('secret'));
});

test('lead capability rejects wrong IDs, tampering and expiration', () => {
  const now = Date.now();
  const token = createLeadToken(42, 'test-secret', now);
  assert(verifyLeadToken(token, 42, 'test-secret', now));
  assert(!verifyLeadToken(token, 43, 'test-secret', now));
  assert(!verifyLeadToken(token + 'x', 42, 'test-secret', now));
  assert(!verifyLeadToken(token, 42, 'test-secret', now + 24 * 60 * 60 * 1000));
  assert(!verifyLeadToken(token, 42, '', now));
});

test('Stop and human requests in both languages are intercepted locally', () => {
  for (const text of ['STOP', 'please stop texting', 'human please', 'agent', 'not interested', 'No me interesa', 'quiero hablar con una persona', 'PARAR', 'no más mensajes']) assert(isHumanOrStopRequest(text), text);
  for (const text of ['My roof is leaking', 'Tengo daños en el techo']) assert(!isHumanOrStopRequest(text), text);
});

test('endpoint rejects malformed input without outbound effects', async () => {
  for (const body of ['{', 'null', '[]', { ...baseLead, phone: {} }, { ...baseLead, phone: '123' }, { ...baseLead, service_page: 'untrusted' }]) {
    assert.equal((await POST(request(body))).status, 400);
  }
  assert.equal(state.inserts.length, 0);
  assert.equal(state.sms.length, 0);
});

test('endpoint saves one lead with bounded attribution and a valid enrichment capability', async () => {
  const touch = createAttributionTouch('https://claimremedyadjusters.com/contact?utm_source=facebook', '');
  const response = await POST(request({ ...baseLead, attribution: { first_touch: touch, session_touch: touch } }, { referer: 'https://claimremedyadjusters.com/contact?email=secret@example.com' }));
  const result = await response.json();
  assert.equal(response.status, 201);
  assert.equal(result.saved, true);
  assert(verifyLeadToken(result.leadToken, 42, process.env.SUPABASE_SERVICE_ROLE_KEY));
  assert.equal(state.inserts.length, 1);
  assert.match(state.inserts[0][0].message, /Website attribution/);
  assert.equal(state.capi.length, 1);
  assert.equal(state.capi[0].eventSourceUrl, 'https://claimremedyadjusters.com/contact');
});

test('optional details require a capability, preserve attribution and cause no extra lead side effects', async () => {
  const touch = createAttributionTouch('https://claimremedyadjusters.com/?utm_source=facebook', '');
  state.lookupResult.data.message = `[Website attribution]\n${JSON.stringify({ first_touch: touch, session_touch: touch })}`;
  const body = { ...baseLead, step: 'complete', lead_id: 42, message: 'Additional details', zip: '33016' };
  assert.equal((await POST(request(body))).status, 403);
  body.lead_token = createLeadToken(42, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const response = await POST(request(body));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).enriched, true);
  assert.equal(state.inserts.length, 0);
  assert.equal(state.updates.length, 1);
  assert.match(state.updates[0].message, /facebook/);
  assert.equal(state.capi.length, 0);
  assert.equal(state.sms.length, 0);
  assert.equal(state.emails.length, 0);
});

test('missing email config cannot hide a failed DB write; verified email fallback is not a saved lead', async () => {
  state.insertResult = { data: null, error: { code: 'MOCK', message: 'simulated database outage' } };
  assert.equal((await POST(request(baseLead))).status, 500);
  assert.equal(state.capi.length, 0);
  process.env.RESEND_API_KEY = 'test-only-no-external-network';
  const response = await POST(request(baseLead));
  const data = await response.json();
  assert.equal(response.status, 201);
  assert.equal(data.saved, false);
  assert.equal(data.captured, true);
  assert.equal(data.leadToken, null);
  assert.equal(state.capi.length, 0);
  assert.equal(state.emails.length, 1);
  const details = await POST(request({ ...baseLead, step: 'complete' }));
  assert.equal(details.status, 400);
});

test('thrown database errors still reach verified email fallback', async () => {
  state.throwInsert = true;
  process.env.RESEND_API_KEY = 'test-only-no-external-network';
  const response = await POST(request(baseLead));
  assert.equal(response.status, 201);
  const data = await response.json();
  assert.equal(data.saved, false);
  assert.equal(data.captured, true);
  assert.equal(state.capi.length, 0);
  assert.equal(state.emails.length, 1);
});

test('new regional and Spanish service-page identifiers are accepted', async () => {
  for (const service_page of ['mold-claims', 'commercial-property', 'denied-claims', 'melbourne', 'pensacola', 'es-roof-claims', 'es-services', 'es-areas', 'es-area-miami', 'es-area-melbourne', 'es-area-pensacola']) {
    const result = await POST(request({ ...baseLead, service_page }));
    assert.equal(result.status, 201, service_page);
  }
});

test('oversized requests and unsafe attachment metadata are rejected before writes', async () => {
  assert.equal((await POST(request({ ...baseLead, message: 'x'.repeat(33_000) }))).status, 413);
  assert.equal((await POST(request({ ...baseLead, attachments: [{ name: 'file.pdf', path: '../other-client.pdf', size: 10, type: 'application/pdf' }] }))).status, 400);
  assert.equal(state.inserts.length, 0);
  assert.equal(state.emails.length, 0);
});

test('website SMS helper only alerts configured staff, never the submitted customer phone', async () => {
  process.env.TWILIO_ACCOUNT_SID = 'test-account';
  process.env.TWILIO_AUTH_TOKEN = 'test-token';
  process.env.TWILIO_FROM_NUMBER = '+15555550100';
  process.env.TWILIO_NOTIFICATION_NUMBER = '+15555550101';
  await actualSendLeadSms({ full_name: 'Test', phone: '+15555550102', email: '', help_type: 'other', service_page: 'homepage' });
  assert.equal(state.emails.length, 1);
  const body = new URLSearchParams(state.emails[0].body);
  assert.equal(body.get('To'), '+15555550101');
  assert(!body.get('Body').includes('within the hour'));
});
