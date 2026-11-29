// All database and messaging calls are mocked; real network access is disabled.
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const appRoot = fileURLToPath(new URL('../', import.meta.url));
const reviewModule = new URL('../src/lib/reviewRequest.ts', import.meta.url).href;
registerHooks({
  resolve(specifier, context, nextResolve) {
    const mocks = {
      '@/lib/supabaseServer': 'export const supabaseServer = globalThis.__reviewMocks.supabase;',
      '@/lib/reviewRequest': `export { verifyLeadToken, createReviewConfirmation, verifyReviewConfirmation } from ${JSON.stringify(reviewModule)}; export const sendReviewRequest = (...args) => globalThis.__reviewMocks.send(...args);`,
    };
    if (mocks[specifier]) return { url: `data:text/javascript,${encodeURIComponent(mocks[specifier])}`, shortCircuit: true };
    if (specifier.startsWith('@/')) return { url: pathToFileURL(path.join(appRoot, 'src', specifier.slice(2) + '.ts')).href, shortCircuit: true };
    if (specifier.startsWith('.') && context.parentURL?.startsWith('file:')) {
      const candidate = new URL(specifier + '.ts', context.parentURL);
      if (existsSync(candidate)) return { url: candidate.href, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});

globalThis.fetch = async () => { throw new Error('Network disabled in isolated review-request tests'); };
process.env.REVIEW_REQUEST_SECRET = 'isolated-review-test-secret';
const state = {};
globalThis.__reviewMocks = {
  supabase: {
    from() {
      state.queries++;
      let update;
      const filters = {};
      return {
        select() { return this; },
        eq(key, value) { filters[key] = value; return this; },
        is(key, value) { filters[key] = value; return this; },
        abortSignal() { return this; },
        single: async () => ({ data: structuredClone(state.lead), error: state.lookupError }),
        update(payload) { update = payload; state.updates.push(payload); return this; },
        async maybeSingle() {
          if (state.updateError) return { data: null, error: state.updateError };
          if (!Object.entries(filters).every(([key, value]) => state.lead[key] === value)) return { data: null, error: null };
          Object.assign(state.lead, update);
          return { data: { id: state.lead.id }, error: null };
        },
      };
    },
  },
  send: async (client) => { state.sends.push(client); return state.sendResult; },
};
const { GET, POST } = await import('../src/app/api/review-request/route.ts');
const { signLeadId, createReviewConfirmation, verifyReviewConfirmation } = await import('../src/lib/reviewRequest.ts');
const origin = 'https://claimremedyadjusters.com';
const endpoint = `${origin}/api/review-request`;

beforeEach(() => {
  Object.assign(state, {
    lead: { id: 42, full_name: '<img src=x onerror=alert(1)>', phone: '2025550100', email: 'test@example.com', status: 'new' },
    queries: 0, updates: [], sends: [], lookupError: null, updateError: null,
    sendResult: { sms: true, email: true },
  });
});

async function confirmation() {
  const response = await GET(new Request(`${endpoint}?lead=42&t=${signLeadId(42)}`));
  assert.equal(response.status, 200);
  const html = await response.text();
  const token = /name="confirmation" value="([^"]+)"/.exec(html)?.[1];
  const cookie = response.headers.get('set-cookie').split(';')[0];
  return { token, cookie, response, html };
}

function submit({ token, cookie }, changes = {}, headers = {}) {
  const body = new URLSearchParams({ lead: '42', t: signLeadId(42), confirmation: token, action: 'send', ...changes });
  return new Request(endpoint, { method: 'POST', headers: {
    origin, cookie, 'content-type': 'application/x-www-form-urlencoded', 'sec-fetch-site': 'same-origin', ...headers,
  }, body });
}

test('email scanner GET shows escaped confirmation only, with no send or database update', async () => {
  const { html, response } = await confirmation();
  assert(html.includes('Opening this page has not sent a message'));
  assert(html.includes('method="post"'));
  assert(html.includes('&lt;img'));
  assert(!html.includes('<img src=x'));
  assert.equal(state.sends.length, 0);
  assert.equal(state.updates.length, 0);
  assert.match(response.headers.get('cache-control'), /no-store/);
  assert.match(response.headers.get('x-robots-tag'), /noindex/);
  assert.match(response.headers.get('content-security-policy'), /frame-ancestors 'none'/);
  assert.match(response.headers.get('set-cookie'), /HttpOnly; SameSite=Strict/);
  assert.match(response.headers.get('set-cookie'), /Secure/);
});

test('invalid link, missing secret and unsafe numeric IDs cannot read lead details', async () => {
  for (const query of ['lead=42&t=wrong', `lead=9007199254740993&t=${signLeadId('9007199254740993')}`, `lead=-42&t=${signLeadId(-42)}`]) {
    assert.equal((await GET(new Request(`${endpoint}?${query}`))).status, 403);
  }
  const token = signLeadId(42);
  const secret = process.env.REVIEW_REQUEST_SECRET;
  delete process.env.REVIEW_REQUEST_SECRET;
  try { assert.equal((await GET(new Request(`${endpoint}?lead=42&t=${token}`))).status, 403); }
  finally { process.env.REVIEW_REQUEST_SECRET = secret; }
  assert.equal(state.queries, 0);
  assert.equal(state.sends.length, 0);
});

test('fresh confirmation is bound to lead, nonce and expiration', () => {
  const nonce = 'a'.repeat(64);
  const now = Date.now();
  const token = createReviewConfirmation(42, nonce, now);
  assert(verifyReviewConfirmation(42, nonce, token, now));
  assert(!verifyReviewConfirmation(43, nonce, token, now));
  assert(!verifyReviewConfirmation(42, 'b'.repeat(64), token, now));
  assert(!verifyReviewConfirmation(42, nonce, token, now + 15 * 60 * 1000));
  assert(!verifyReviewConfirmation(42, nonce, token + 'x', now));
});

test('cross-site, missing cookie, expired confirmation and missing explicit action cannot send', async () => {
  const context = await confirmation();
  const nonce = context.cookie.split('=')[1];
  const expired = createReviewConfirmation(42, nonce, Date.now() - 16 * 60 * 1000);
  for (const request of [
    submit(context, {}, { origin: 'https://attacker.example' }),
    submit(context, {}, { 'sec-fetch-site': 'cross-site' }),
    submit(context, {}, { cookie: '' }),
    submit(context, { confirmation: expired }),
    submit(context, { action: '' }),
    submit(context, { t: 'tampered' }),
  ]) assert.equal((await POST(request)).status, 403);
  assert.equal(state.sends.length, 0);
  assert.equal(state.updates.length, 0);
});

test('explicit authorized POST sends once, marks lead, and repeat POST does not resend', async () => {
  const context = await confirmation();
  const response = await POST(submit(context));
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Acceptance does not confirm delivery/);
  assert.equal(state.sends.length, 1);
  assert.equal(state.lead.status, 'review_requested');
  assert.match(response.headers.get('set-cookie'), /Max-Age=0/);
  assert.equal((await POST(submit(context))).status, 200);
  assert.equal(state.sends.length, 1);
});

test('unavailable database on GET never sends and returns a retryable failure', async () => {
  state.lookupError = { code: 'CONNECTION_ERROR' };
  const response = await GET(new Request(`${endpoint}?lead=42&t=${signLeadId(42)}`));
  assert.equal(response.status, 503);
  assert.equal(state.sends.length, 0);
});

test('concurrent authorized submissions claim the lead once before sending', async () => {
  const context = await confirmation();
  const responses = await Promise.all([POST(submit(context)), POST(submit(context))]);
  assert.deepEqual(responses.map((response) => response.status).sort(), [200, 409]);
  assert.equal(state.sends.length, 1);
  assert.equal(state.lead.status, 'review_requested');
});

test('failed notification remains recorded to prevent accidental retries', async () => {
  const context = await confirmation();
  state.sendResult = { sms: false, email: false };
  const failedSend = await POST(submit(context));
  assert.equal(failedSend.status, 502);
  assert.equal(state.lead.status, 'review_requested');
  assert.match(await failedSend.text(), /before manually resetting/);
  await POST(submit(context));
  assert.equal(state.sends.length, 1);
});

test('failed status persistence prevents messaging altogether', async () => {
  const context = await confirmation();
  state.updateError = { code: 'CONNECTION_ERROR' };
  const failedUpdate = await POST(submit(context));
  assert.equal(failedUpdate.status, 503);
  assert.match(await failedUpdate.text(), /No message was sent/);
  assert.equal(state.sends.length, 0);
});
