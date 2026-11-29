// Read-only checks: no lead rows, files, messages, or credentials are printed.
// Run from cra-next: node --env-file=.env.local scripts/check-lead-services.mjs
// Use the environment you intend to verify; local configuration is NOT proof
// of the production deployment's configuration.
import { lookup } from 'node:dns/promises';

const report = { checkedAt: new Date().toISOString(), scope: 'process environment', database: {}, email: {} };
const safeError = (error) => ({ error: error?.cause?.code || error?.code || error?.name || 'UNKNOWN' });
const get = (url, headers) => fetch(url, { headers, signal: AbortSignal.timeout(10000), redirect: 'error' });

async function database() {
  const configuredUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!configuredUrl || !key) return { configured: false };
  let url;
  try { url = new URL(configuredUrl); } catch { return { configured: true, error: 'INVALID_URL' }; }
  if (url.protocol !== 'https:' || !/^[a-z0-9]+\.supabase\.co$/.test(url.hostname) || url.username || url.password) {
    return { configured: true, error: 'UNEXPECTED_PROVIDER_URL' };
  }
  const result = { configured: true, projectRef: url.hostname.split('.')[0] };
  try { await lookup(url.hostname); } catch (error) { return { ...result, dns: false, ...safeError(error) }; }
  result.dns = true;
  const headers = { apikey: key, Authorization: `Bearer ${key}` };
  try {
    // limit=0 validates table/column access without selecting customer data.
    const columns = 'id,full_name,phone,email,service_page,help_type,claim_number,message,locale,status,attachments,created_at';
    const response = await get(new URL(`/rest/v1/leads?select=${columns}&limit=0`, url), headers);
    result.schemaHttpStatus = response.status;
    result.requiredColumnsAccessible = response.ok;
    await response.body?.cancel();
    const bucket = await get(new URL('/storage/v1/bucket/lead-attachments', url), headers);
    result.storageHttpStatus = bucket.status;
    if (bucket.ok) {
      const metadata = await bucket.json();
      result.attachmentBucketExists = metadata.id === 'lead-attachments';
      result.attachmentBucketPrivate = metadata.public === false;
    } else {
      await bucket.body?.cancel();
    }
  } catch (error) { Object.assign(result, safeError(error)); }
  return result;
}

async function email() {
  const key = process.env.RESEND_API_KEY;
  if (!key || key.includes('PLACEHOLDER')) return { configured: false };
  try {
    const response = await get('https://api.resend.com/domains', { Authorization: `Bearer ${key}` });
    if (!response.ok) {
      await response.body?.cancel();
      return { configured: true, httpStatus: response.status, verified: false, note: 'Domain inspection may require a full-access key; no send attempted.' };
    }
    const result = await response.json();
    const domain = result.data?.find((item) => item.name === 'claimremedyadjusters.com');
    return {
      configured: true, httpStatus: response.status,
      senderDomainFound: Boolean(domain), senderDomainStatus: domain?.status ?? null,
      deliveryTested: false, ...(result.has_more && !domain ? { note: 'Domain list is paginated; absence is inconclusive.' } : {}),
    };
  } catch (error) { return { configured: true, ...safeError(error) }; }
}

[report.database, report.email] = await Promise.all([database(), email()]);
console.log(JSON.stringify(report, null, 2));
if (!report.database.requiredColumnsAccessible || !report.database.attachmentBucketPrivate || report.email.senderDomainStatus !== 'verified') {
  process.exitCode = 1;
}
