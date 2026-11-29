import { createHmac, timingSafeEqual } from "node:crypto";

const TOKEN_TTL = 24 * 60 * 60 * 1000;

function signature(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(`cra-lead-enrichment:${payload}`).digest("base64url");
}

/** A short-lived capability, so knowing a sequential row ID cannot edit a lead. */
export function createLeadToken(leadId: number, secret: string, now = Date.now()): string {
  const payload = `${leadId}.${now + TOKEN_TTL}`;
  return `${payload}.${signature(payload, secret)}`;
}

export function verifyLeadToken(token: unknown, leadId: number, secret: string, now = Date.now()): boolean {
  if (!secret || typeof token !== "string" || token.length > 160 || !Number.isSafeInteger(leadId) || leadId < 1) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== String(leadId) || !/^\d+$/.test(parts[1])) return false;
  const expires = Number(parts[1]);
  if (expires <= now || expires > now + TOKEN_TTL) return false;
  const actual = Buffer.from(parts[2]);
  const expected = Buffer.from(signature(`${parts[0]}.${parts[1]}`, secret));
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
