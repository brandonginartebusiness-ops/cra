import { fetchWithTimeout } from "./fetchWithTimeout";

export interface LeadSmsInput {
  full_name: string;
  phone: string;
  email: string;
  help_type: string;
  service_page: string;
  message?: string | null;
  /** When true, the DB write failed — flag the notify SMS so Brandon saves it manually. */
  dbFailed?: boolean;
}

const HELP_TYPE_LABELS: Record<string, string> = {
  denied: "Claim denied",
  underpaid: "Claim underpaid",
  new_claim: "New claim",
  protect: "Wants protection",
  appraisal: "Appraisal services",
  other: "Other",
};

async function twilioSend(
  accountSid: string,
  authToken: string,
  from: string,
  to: string,
  body: string,
  tag: string
): Promise<void> {
  const params = new URLSearchParams();
  params.append("To", to);
  params.append("From", from);
  params.append("Body", body);

  const basic = Buffer.from(`${accountSid}:${authToken}`).toString("base64");
  const res = await fetchWithTimeout(
    `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    }
  );

  if (!res.ok) {
    console.error(`[twilio:${tag}] send failed`, res.status);
    return;
  }
  console.info(`[twilio:${tag}] sent`, { status: res.status });
}

export async function sendLeadSms(lead: LeadSmsInput): Promise<void> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_FROM_NUMBER;
  const notificationNumber = process.env.TWILIO_NOTIFICATION_NUMBER;

  if (!accountSid || !authToken || !fromNumber) {
    console.warn("[twilio] skipped — credentials not configured");
    return;
  }

  const helpLabel = HELP_TYPE_LABELS[lead.help_type] ?? lead.help_type;

  const tasks: Array<Promise<void>> = [];

  // Internal staff alert only. Website visitors receive no automatic SMS.
  // Any future customer messaging needs explicit opt-in and a verified opt-out flow.

  if (notificationNumber) {
    const notifyBody = [
      lead.dbFailed ? "⚠️ DB DOWN — LEAD NOT SAVED. Save these details now:" : null,
      `New lead — ${lead.full_name}`,
      `Phone: ${lead.phone}`,
      `Email: ${lead.email}`,
      `Type: ${helpLabel}`,
      `Page: ${lead.service_page}`,
      lead.message ? `Message: ${lead.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    tasks.push(
      twilioSend(
        accountSid,
        authToken,
        fromNumber,
        notificationNumber,
        notifyBody,
        "notify"
      ).catch((err) => {
        console.error("[twilio:notify] unexpected error", err instanceof Error ? err.message : "unknown");
      })
    );
  }

  await Promise.allSettled(tasks);
}
