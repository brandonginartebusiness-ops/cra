"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution } from "@/lib/leadAttribution";
import { trackEvent, trackPageView } from "@/lib/tracking";

export default function ContactAnalytics() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    captureAttribution();
    if (process.env.NODE_ENV === "production" && previousPath.current !== pathname) {
      // Google page views are manual so queries containing personal information
      // do not become page_location. The initial Meta/TikTok view is in their init.
      trackPageView(pathname, previousPath.current !== null);
      previousPath.current = pathname;
    }
  }, [pathname]);

  useEffect(() => {
    function handleContact(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(target instanceof HTMLAnchorElement)) return;
      const href = target.getAttribute("href") || "";
      let contactMethod: "phone" | "email" | "whatsapp" | undefined;
      if (href.startsWith("tel:")) contactMethod = "phone";
      else if (href.startsWith("mailto:")) contactMethod = "email";
      else {
        try {
          const url = new URL(href, window.location.origin);
          if (url.hostname === "wa.me" || url.hostname === "api.whatsapp.com") contactMethod = "whatsapp";
        } catch { /* Non-URL anchor. */ }
      }
      if (contactMethod) trackEvent("contact_intent", { contact_method: contactMethod, locale: pathname.startsWith("/es") ? "es" : "en" });
    }
    document.addEventListener("click", handleContact);
    return () => document.removeEventListener("click", handleContact);
  }, [pathname]);

  return null;
}
