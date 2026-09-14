"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import StarRating from "@/components/ui/StarRating";
import { googleReviewsUrl } from "@/data/reviews";

export interface ModalResult {
  layoutId: string;
  type: string;
  initial?: number;
  initialLabel?: string;
  recovered: number;
  review?: {
    text: string;
    author: string;
    timeAgo: string;
    googleReviewUrl?: string;
    rating?: number;
    isExcerpt?: boolean;
    sourceType?: "profile";
  };
}

interface Props {
  result: ModalResult | null;
  onClose: () => void;
}

export default function CaseResultModal({ result, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!result || !dialog) return;

    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    // The native top layer escapes transformed page/animation containers.
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [result]);

  const initialDisplay = result?.initialLabel ??
    (result?.initial !== undefined ? `$${result.initial.toLocaleString("en-US")}` : "");

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom
        ) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[500px] overflow-y-auto overscroll-contain rounded-2xl border border-cra-border bg-cra-card p-5 text-cra-text shadow-2xl backdrop:bg-cra-text/60 backdrop:backdrop-blur-sm sm:p-8"
    >
      {result && (
        <>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close case result"
            className="absolute top-3 right-3 flex min-h-11 min-w-11 items-center justify-center rounded-full bg-cra-text/5 text-cra-muted transition-colors hover:bg-cra-text/10 hover:text-cra-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cra-blue"
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          <h2 id={titleId} className="mb-6 pr-12 text-sm font-bold uppercase tracking-widest text-cra-blue">
            {result.type} result
          </h2>

          <div className="mb-6 grid gap-4 border-b border-cra-border pb-6 sm:grid-cols-2">
            {initialDisplay && (
              <div>
                <p className="mb-1 text-xs text-cra-muted">Initial offer</p>
                <p className="text-xl font-semibold text-cra-muted line-through">{initialDisplay}</p>
              </div>
            )}
            <div>
              <p className="mb-1 text-xs text-cra-muted">Final recovery</p>
              <p className="font-bebas text-3xl font-bold leading-tight tracking-tight text-cra-teal">
                ${result.recovered.toLocaleString("en-US")}
              </p>
            </div>
          </div>

          {result.review && <>
          <blockquote className="mb-5 text-sm italic leading-relaxed text-cra-muted">
            &ldquo;{result.review.text}&rdquo;
          </blockquote>
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-cra-text">{result.review.author}</span>
            <StarRating count={result.review.rating ?? 5} className="text-sm" />
          </div>
          <p className="mb-6 text-xs text-cra-muted">Google review{result.review.isExcerpt ? " excerpt" : ""}{result.review.timeAgo ? ` · ${result.review.timeAgo}` : ""}</p>
          </>}

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={result.review?.googleReviewUrl ?? googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-full border border-cra-border bg-cra-text/5 px-3 py-3 text-xs font-semibold text-cra-text transition-colors hover:bg-cra-text/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cra-blue"
            >
              {result.review?.sourceType === "profile" ? "Reviewer on Google" : "Google Reviews"}
              <svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link
              href="/contact"
              onClick={onClose}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-cra-blue px-3 py-3 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cra-blue focus-visible:ring-offset-2"
            >
              Free Claim Review
            </Link>
          </div>
        </>
      )}
    </dialog>
  );
}
