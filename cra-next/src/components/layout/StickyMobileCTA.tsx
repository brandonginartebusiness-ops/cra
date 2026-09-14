"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function StickyMobileCTA({ children }: { children?: ReactNode }) {
  const pathname = usePathname();
  const spanish = pathname === "/es" || pathname.startsWith("/es/");
  const onFormPage = ["/", "/es", "/contact", "/es/contact"].includes(pathname);
  const reviewHref = onFormPage ? "#claim-form" : spanish ? "/es/contact#claim-form" : "/contact#claim-form";
  return (
    <div className="floating-cta fixed inset-x-0 bottom-0 z-40 border-t border-cra-border bg-cra-card px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden" role="region" aria-label={spanish ? "Contacto rápido" : "Quick contact"}>
      <div className="mx-auto flex max-w-lg items-center gap-2">
        <a href="tel:+13057331670" aria-label={spanish ? "Llamar al (305) 733-1670" : "Call Claim Remedy Adjusters at (305) 733-1670"} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-lg border border-cra-border px-4 text-sm font-semibold text-cra-text hover:bg-cra-bg">
          {spanish ? "Llamar" : "Call"}
        </a>
        <a href={reviewHref} className="inline-flex min-h-12 flex-1 items-center justify-center rounded-lg bg-cra-blue px-3 text-center text-sm font-semibold text-white hover:opacity-90">
          {spanish ? "Revisión gratis" : "Free claim review"}
        </a>
        {children}
      </div>
    </div>
  );
}
