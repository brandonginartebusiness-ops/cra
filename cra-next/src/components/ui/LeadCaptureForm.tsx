"use client";

import { useState, useRef, useEffect, type FormEvent, type ChangeEvent } from "react";
import { m } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import { trackLead, trackEvent } from "@/lib/tracking";
import { captureAttribution, type LeadAttribution } from "@/lib/leadAttribution";
import { getDict, type Locale } from "@/i18n/dictionaries";
import { googleRating, googleReviewsUrl, totalGoogleReviewCount, googleReviewsCheckedAt } from "@/data/reviews";

interface LeadCaptureFormProps {
  servicePage: string;
  ctaText?: string;
  locale?: Locale;
}

type FormStatus = "idle" | "submitting" | "step2" | "step2-submitting" | "step2-error" | "success" | "error";

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  helpType: string;
  message: string;
  zip: string;
  filedClaim: string;
}

interface FieldErrors {
  phone?: string;
  email?: string;
}

interface Attachment {
  name: string;
  path: string;
  size: number;
  type: string;
}

const MAX_FILES = 5;
// Vercel rejects request bodies over 4.5 MB with a 413 before our route runs,
// so cap each file at 4 MB and upload one file per request (see handleFileChange).
const MAX_FILE_SIZE = 4 * 1024 * 1024;
const ACCEPT =
  ".pdf,.jpg,.jpeg,.png,.webp,.heic,.heif,.doc,.docx,.txt,application/pdf,image/jpeg,image/png,image/webp,image/heic,image/heif,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const inputClass =
  "w-full bg-cra-card-hover border rounded-lg px-4 py-3 text-base text-cra-text placeholder-cra-dim focus:outline-none focus:ring-2 focus:ring-cra-blue/40 focus:border-cra-blue/50 transition-colors";

export default function LeadCaptureForm({
  servicePage,
  ctaText,
  locale = "en",
}: LeadCaptureFormProps) {
  const t = getDict(locale).leadForm;
  const ctaLabel = ctaText ?? t.ctaDefault;

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    phone: "",
    email: "",
    helpType: "",
    message: "",
    zip: "",
    filedClaim: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [leadId, setLeadId] = useState<number | null>(null);
  const [emailAlertPending, setEmailAlertPending] = useState(false);
  const leadTokenRef = useRef<string | null>(null);
  const eventIdRef = useRef<string | null>(null);
  const attributionRef = useRef<LeadAttribution | null>(null);
  const formStartedRef = useRef(false);
  const canEnrichRef = useRef(false);
  const honeypotRef = useRef({ website: "", company: "" });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const step2HeadingRef = useRef<HTMLHeadingElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const requestPendingRef = useRef(false);
  const resetFocusRef = useRef(false);
  const savingDetails = status === "step2-submitting";
  const detailsBusy = savingDetails || uploadingFiles;

  const reportFormError = (errorType: "validation" | "network" | "server" | "rate_limit" | "upload", field = "form", step = "initial") => {
    trackEvent("form_error", { form_id: "claim_review", service_page: servicePage, locale, form_step: step, error_type: errorType, field });
  };

  const markFormStarted = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    attributionRef.current = captureAttribution();
    trackEvent("form_start", { form_id: "claim_review", service_page: servicePage, locale, form_step: "initial" });
  };

  // Move focus to the new step's heading so keyboard/screen-reader users
  // aren't silently dropped when one <form> unmounts and the next mounts.
  useEffect(() => {
    if (status === "step2") step2HeadingRef.current?.focus();
    if (status === "success") successHeadingRef.current?.focus();
    if (status === "error" || status === "step2-error") errorRef.current?.focus();
    if (status === "idle" && resetFocusRef.current) {
      phoneInputRef.current?.focus();
      resetFocusRef.current = false;
    }
  }, [status]);

  useEffect(() => {
    if (errors.phone) phoneInputRef.current?.focus();
  }, [errors]);

  const validateStep1 = (): boolean => {
    const newErrors: FieldErrors = {};
    if (!formData.phone.trim()) {
      newErrors.phone = t.errPhoneRequired;
    } else if (!/^[+\d\s().-]+$/.test(formData.phone) || formData.phone.replace(/\D/g, "").length < 10 || formData.phone.replace(/\D/g, "").length > 15) {
      newErrors.phone = t.errPhoneInvalid;
    }
    setErrors(newErrors);
    if (newErrors.phone) reportFormError("validation", "phone");
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (requestPendingRef.current || uploadingFiles) return;
    setUploadError(null);
    const picked = Array.from(e.target.files ?? []);
    if (picked.length === 0) return;

    const remainingSlots = MAX_FILES - attachments.length;
    if (picked.length > remainingSlots) {
      reportFormError("upload", "attachment", "details");
      setUploadError(t.errSlots(MAX_FILES, remainingSlots));
      e.target.value = "";
      return;
    }
    for (const f of picked) {
      if (f.size > MAX_FILE_SIZE) {
        reportFormError("upload", "attachment", "details");
        setUploadError(t.errTooBig(f.name));
        e.target.value = "";
        return;
      }
    }

    setUploadingFiles(true);
    try {
      // Upload one file per request. Batching several phone photos into a single
      // request can exceed Vercel's 4.5 MB body limit and 413 before the route
      // runs — a silent failure. Sequential single-file uploads stay well under.
      const uploadedAll: Attachment[] = [];
      for (const f of picked) {
        const fd = new FormData();
        fd.append("files", f);
        const res = await fetch("/api/leads/upload", { method: "POST", body: fd });
        if (!res.ok) {
          reportFormError("upload", "attachment", "details");
          // 413 = body too large (may not carry a JSON body). Show the size error
          // rather than failing silently.
          if (res.status === 413) {
            setUploadError(t.errTooBig(f.name));
          } else {
            const err = await res.json().catch(() => ({}));
            setUploadError(err.error || t.errUploadFailed);
          }
          break;
        }
        const { attachments: uploaded } = (await res.json()) as { attachments: Attachment[] };
        uploadedAll.push(...uploaded);
      }
      if (uploadedAll.length > 0) {
        setAttachments((prev) => [...prev, ...uploadedAll]);
      }
    } catch {
      reportFormError("upload", "attachment", "details");
      setUploadError(t.errUploadRetry);
    } finally {
      setUploadingFiles(false);
      e.target.value = "";
    }
  };

  const removeAttachment = (path: string) => {
    setAttachments((prev) => prev.filter((a) => a.path !== path));
  };

  const submitLead = async (final: boolean) => {
    const eventId = eventIdRef.current ?? crypto.randomUUID();
    eventIdRef.current = eventId;
    attributionRef.current ??= captureAttribution();

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: formData.fullName || undefined,
          phone: formData.phone,
          email: formData.email || undefined,
          help_type: formData.helpType || undefined,
          message: formData.message || undefined,
          zip: formData.zip || undefined,
          filed_claim: formData.filedClaim || undefined,
          service_page: servicePage,
          locale,
          event_id: eventId,
          step: final ? "complete" : "initial",
          attachments: attachments.length > 0 ? attachments : undefined,
          lead_id: final ? leadId : undefined,
          lead_token: final ? leadTokenRef.current : undefined,
          attribution: attributionRef.current,
          ...honeypotRef.current,
        }),
      });

      if (!response.ok) {
        reportFormError(response.status === 429 ? "rate_limit" : response.status < 500 ? "validation" : "server", "form", final ? "details" : "initial");
        return false;
      }

      // Capture the row id from Step 1 so Step 2 updates it instead of inserting again.
      const data = (await response.json().catch(() => ({}))) as { leadId?: number | null; leadToken?: string; saved?: boolean; captured?: boolean; enriched?: boolean; emailAccepted?: boolean; notificationSkipped?: boolean };
      if (!data.saved && !data.captured) return false;
      if (typeof data.emailAccepted === "boolean" && !data.notificationSkipped) {
        setEmailAlertPending(!data.emailAccepted);
      }
      if (typeof data.leadId === "number" && leadId === null) {
        setLeadId(data.leadId);
      }
      if (data.leadToken) leadTokenRef.current = data.leadToken;
      if (!final) canEnrichRef.current = Boolean(data.saved && data.leadId && data.leadToken);

      // Only fire client-side Meta pixel Lead event on the FIRST submit. Step 2 is
      // server-side enrichment and shouldn't dedupe a second Lead event.
      if (!final && data.saved && !data.enriched) {
        void trackLead({
          eventId,
          saved: true,
          servicePage,
          locale,
        });
      }
      return true;
    } catch {
      reportFormError("network", "form", final ? "details" : "initial");
      return false;
    }
  };

  const handleStep1 = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (requestPendingRef.current) return;
    markFormStarted();
    for (const name of ["website", "company"] as const) {
      const input = e.currentTarget.elements.namedItem(name);
      honeypotRef.current[name] = input instanceof HTMLInputElement ? input.value : "";
    }
    if (!validateStep1()) return;
    requestPendingRef.current = true;
    setStatus("submitting");
    const ok = await submitLead(false);
    requestPendingRef.current = false;
    if (ok) {
      setStatus(canEnrichRef.current ? "step2" : "success");
    } else {
      setStatus("error");
    }
  };

  const handleStep2 = async (e: FormEvent) => {
    e.preventDefault();
    if (requestPendingRef.current || uploadingFiles) return;
    requestPendingRef.current = true;
    setStatus("step2-submitting");
    const ok = await submitLead(true);
    requestPendingRef.current = false;
    setStatus(ok ? "success" : "step2-error");
  };

  const skipStep2 = async () => {
    if (requestPendingRef.current || uploadingFiles) return;
    if (attachments.length > 0) {
      requestPendingRef.current = true;
      setStatus("step2-submitting");
      const ok = await submitLead(true);
      requestPendingRef.current = false;
      if (!ok) {
        setStatus("step2-error");
        return;
      }
    }
    setStatus("success");
  };

  const startAnotherReview = () => {
    setFormData({ fullName: "", phone: "", email: "", helpType: "", message: "", zip: "", filedClaim: "" });
    setAttachments([]);
    setUploadError(null);
    setErrors({});
    setLeadId(null);
    setEmailAlertPending(false);
    leadTokenRef.current = null;
    eventIdRef.current = null;
    formStartedRef.current = false;
    canEnrichRef.current = false;
    resetFocusRef.current = true;
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <m.div
        id="claim-form"
        role="status"
        aria-live="polite"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-cra-card border border-cra-text/8 rounded-2xl p-6 sm:p-8 text-center"
      >
        <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-cra-teal/10 text-cra-teal flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h3
          ref={successHeadingRef}
          tabIndex={-1}
          className="font-bebas text-2xl text-cra-text mb-2"
        >
          {t.successHeading}
        </h3>
        <p className="text-sm text-cra-muted mb-6">
          {emailAlertPending ? (
            locale === "es"
              ? "Su solicitud se guardó, pero no pudimos confirmar el aviso a nuestro equipo. Llámenos o envíenos un mensaje por WhatsApp."
              : "Your request is saved, but we couldn’t confirm the alert to our team. Please call or send us a WhatsApp message."
          ) : (
            <>{t.successBodyPre}{" "}{formData.phone || t.youWord}{" "}{t.successBodyPost}</>
          )}
        </p>
        <p className="text-xs text-cra-dim mb-3">{t.successNeedSooner}</p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="https://wa.me/13057331670"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-cra-teal hover:underline"
          >
            WhatsApp
          </a>
          <a
            href="tel:+13057331670"
            className="inline-flex items-center gap-2 text-sm text-cra-blue hover:underline"
          >
            (305) 733-1670
          </a>
        </div>
        <button type="button" onClick={startAnotherReview} className="mt-6 text-sm text-cra-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cra-blue">
          {t.startAnotherReview}
        </button>
      </m.div>
    );
  }

  // ── Step 2 — optional enrichment after lead already captured ──
  if (status === "step2" || status === "step2-submitting" || status === "step2-error") {
    return (
      <m.form
        id="claim-form"
        aria-busy={savingDetails}
        onSubmit={handleStep2}
        onInvalidCapture={() => reportFormError("validation", "email", "details")}
        method="post"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-cra-card border border-cra-text/8 rounded-2xl p-6 sm:p-7 flex flex-col gap-4"
      >
        <div className="flex items-center gap-2 text-[length:calc(0.6rem*var(--cra-type-scale))] font-bold uppercase tracking-[0.22em] text-cra-teal">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          {t.step2Badge}
        </div>
        <h3
          ref={step2HeadingRef}
          tabIndex={-1}
          className="font-bebas text-2xl text-cra-text leading-tight"
        >
          {t.step2HeadingPre}{" "}
          <em className="font-serif italic font-medium text-cra-blue">
            {t.step2HeadingEm}
          </em>{" "}
          {t.step2HeadingPost}
        </h3>
        <p className="text-sm text-cra-muted -mt-2">
          {t.step2Sub}
        </p>
        {status === "step2-error" && (
          <div ref={errorRef} tabIndex={-1} role="alert" className="border border-cra-blue/30 bg-cra-blue/5 rounded-lg px-4 py-3 text-sm text-cra-text focus:outline-2 focus:outline-cra-blue">
            {t.errDetails}
          </div>
        )}

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-cra-text mb-1.5">
            {t.emailLabel}
          </label>
          <input
            type="email"
            disabled={detailsBusy}
            id="email"
            name="email"
            autoComplete="email"
            maxLength={254}
            value={formData.email}
            onChange={handleChange}
            className={`${inputClass} border-cra-text/12`}
            placeholder={t.emailPlaceholder}
          />
        </div>

        <div>
          <label htmlFor="helpType" className="block text-sm font-medium text-cra-text mb-1.5">
            {t.helpTypeLabel}
          </label>
          <select
            disabled={detailsBusy}
            id="helpType"
            name="helpType"
            value={formData.helpType}
            onChange={handleChange}
            className={`${inputClass} border-cra-text/12 appearance-none`}
          >
            <option value="">{t.helpSelect}</option>
            <option value="denied">{t.helpDenied}</option>
            <option value="underpaid">{t.helpUnderpaid}</option>
            <option value="new_claim">{t.helpNewClaim}</option>
            <option value="protect">{t.helpProtect}</option>
            <option value="appraisal">{t.helpAppraisal}</option>
            <option value="other">{t.helpOther}</option>
          </select>
        </div>

        {/* ZIP + filed-yet — qualifiers, deferred from step 1 to keep first touch light */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="zip-2" className="block text-sm font-medium text-cra-text mb-1.5">
              {t.zipLabel}
            </label>
            <input
              type="text"
              disabled={detailsBusy}
              id="zip-2"
              name="zip"
              value={formData.zip}
              onChange={handleChange}
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={10}
              className={`${inputClass} border-cra-text/12`}
              placeholder={t.zipPlaceholder}
            />
          </div>
          <div>
            <span className="block text-sm font-medium text-cra-text mb-1.5">
              {t.filedLabel}
            </span>
            <div role="radiogroup" aria-label={t.filedAria} className="flex gap-2">
              {[
                { value: "yes", label: t.yes },
                { value: "no", label: t.no },
              ].map((opt) => {
                const active = formData.filedClaim === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="radio"
                    disabled={detailsBusy}
                    aria-checked={active}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        filedClaim: prev.filedClaim === opt.value ? "" : opt.value,
                      }))
                    }
                    className={`flex-1 rounded-lg border px-4 py-3 text-sm font-medium transition-[background-color,border-color,color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cra-blue/40 ${
                      active
                        ? "bg-cra-blue border-cra-blue text-white"
                        : "bg-cra-card-hover border-cra-text/12 text-cra-text hover:border-cra-blue/40"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* File uploads — denial letters, claim photos, policy documents */}
        <div>
          <label className="block text-sm font-medium text-cra-text">
            {t.attachLabel}
          </label>
          <p className="text-xs text-cra-dim mb-2">
            {t.attachHint}
          </p>

          {attachments.length > 0 && (
            <ul className="mb-3 flex flex-col gap-2">
              {attachments.map((a) => (
                <li
                  key={a.path}
                  className="flex items-center gap-2 text-cra-blue bg-cra-card-hover border border-cra-text/8 rounded-lg px-3 py-2 text-sm"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <span className="flex-1 truncate text-cra-text">{a.name}</span>
                  <span className="text-xs text-cra-muted">{formatBytes(a.size)}</span>
                  <button
                    type="button"
                    onClick={() => removeAttachment(a.path)}
                    disabled={detailsBusy}
                    className="text-cra-muted hover:text-red-500 transition-colors p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cra-blue/60 rounded"
                    aria-label={t.removeAria(a.name)}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {attachments.length < MAX_FILES && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPT}
                multiple
                onChange={handleFileChange}
                disabled={detailsBusy}
                className="sr-only"
                id="lead-attachments"
              />
              <label
                htmlFor="lead-attachments"
                className={`inline-flex items-center gap-2 cursor-pointer bg-cra-card-hover border border-dashed border-cra-text/20 text-sm text-cra-text px-4 py-2.5 rounded-lg hover:border-cra-blue/40 hover:bg-cra-card-hover transition-colors ${uploadingFiles ? "opacity-60 cursor-wait" : ""}`}
              >
                {uploadingFiles ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {t.uploading}
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    {attachments.length === 0 ? t.chooseFiles : t.addMore}
                  </>
                )}
              </label>
              <p className="text-xs text-cra-dim mt-1.5">
                {t.fileMeta(MAX_FILES - attachments.length)}
              </p>
            </>
          )}

          {uploadError && (
            <p role="alert" className="text-xs text-red-500 mt-2">{uploadError}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={detailsBusy}
          className="w-full bg-cra-blue text-white font-semibold py-3.5 rounded-lg hover:opacity-90 hover:shadow-[0_0_24px_rgba(37,99,235,0.25)] transition-[opacity,box-shadow] duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {savingDetails ? t.submitting : t.sendButton(attachments.length)}
        </button>
        <button
          type="button"
          onClick={skipStep2}
          disabled={detailsBusy}
          className="text-xs text-cra-dim underline hover:text-cra-muted self-center"
        >
          {t.skip}
        </button>
      </m.form>
    );
  }

  // ── Step 1 — phone + quick message, full-commitment CTA ──
  return (
    <m.form
      id="claim-form"
      aria-busy={status === "submitting"}
      onSubmit={handleStep1}
      onFocusCapture={markFormStarted}
      method="post"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeInUp}
      className="bg-cra-card border border-cra-text/8 rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
    >
      <div>
        <h2 className="font-serif text-2xl text-cra-text">{locale === "es" ? "Revisión gratuita de su reclamo" : "Get a free claim review"}</h2>
        <p className="mt-2 text-sm leading-relaxed text-cra-muted">{locale === "es" ? "Cuéntenos qué pasó. Le ayudamos con el siguiente paso." : "Tell us what happened. We’ll help with the next step."}</p>
      </div>

      {/* Honeypot */}
      <input type="text" name="website" tabIndex={-1} aria-hidden="true" style={{ display: "none" }} />
      <input type="text" name="company" tabIndex={-1} aria-hidden="true" style={{ display: "none" }} />

      {status === "error" && (
        <div ref={errorRef} tabIndex={-1} role="alert" aria-atomic="true" className="bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-sm text-red-600">
          {t.errBannerPre}
          <a href="tel:+13057331670" className="underline font-semibold">(305) 733-1670</a>
          {t.errBannerPost}
        </div>
      )}

      {/* Name (optional, helps personalize the callback) */}
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-cra-text mb-1.5">
          {t.nameLabel} <span className="text-cra-dim font-normal">{t.optional}</span>
        </label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          disabled={status === "submitting"}
          autoComplete="name"
          maxLength={120}
          className={`${inputClass} border-cra-text/12`}
          placeholder={t.namePlaceholder}
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-cra-text mb-1.5">
          {t.phoneLabel}
        </label>
        <input
          type="tel"
          ref={phoneInputRef}
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          disabled={status === "submitting"}
          autoComplete="tel"
          maxLength={30}
          aria-required="true"
          inputMode="tel"
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          className={`${inputClass} ${errors.phone ? "border-red-500/50" : "border-cra-text/12"}`}
          placeholder={t.phonePlaceholder}
        />
        {errors.phone && <p id="phone-error" className="text-xs text-red-500 mt-1">{errors.phone}</p>}
      </div>

      {/* Quick message — one optional line of context, nothing more on step 1 */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-cra-text mb-1.5">
          {t.messageLabel} <span className="text-cra-dim font-normal">{t.optional}</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={2}
          maxLength={2000}
          value={formData.message}
          onChange={handleChange}
          disabled={status === "submitting"}
          className={`${inputClass} border-cra-text/12 resize-none`}
          placeholder={t.messagePlaceholder}
        />
      </div>

      {/* Submit — two-line promise button */}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-cra-blue text-white rounded-lg px-6 py-4 hover:opacity-90 hover:shadow-[0_0_24px_rgba(37,99,235,0.25)] transition-[opacity,box-shadow] duration-300 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex flex-col items-center gap-0.5"
      >
        {status === "submitting" ? (
          <span className="inline-flex items-center gap-2 py-1">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            {t.submitting}
          </span>
        ) : (
          <>
            <span className="font-semibold text-sm uppercase tracking-[0.08em]">
              {ctaLabel}
            </span>
            <span className="text-xs font-normal text-white/95">
              {t.ctaSub}
            </span>
          </>
        )}
      </button>

      {/* Google review proof with a direct link to the current profile. */}
      <p className="flex items-center justify-center gap-2 text-xs text-cra-muted font-medium">
        <span aria-hidden="true">⭐</span>
        <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="text-center underline underline-offset-4 hover:text-cra-blue">
          {t.reviewProof(totalGoogleReviewCount, googleRating)}
          <span className="mt-1 block text-xs"><time dateTime={googleReviewsCheckedAt}>{locale === "es" ? "Al 14 de septiembre de 2026 · Ver reseñas actuales" : "As of September 14, 2026 · See current reviews"}</time></span>
        </a>
      </p>

      {/* TCPA opt-in */}
      <p className="text-xs text-cra-dim leading-relaxed text-center">
        {t.tcpa}{" "}
        <a href={locale === "es" ? "/es/privacy" : "/privacy"} className="underline underline-offset-2 text-cra-muted hover:text-cra-blue">{t.privacyLink}</a>
      </p>
    </m.form>
  );
}
