"use client";

import { useEffect } from "react";
import { siteConfig } from "@/lib/site";
import { analyticsConfig, analyticsReady, recordConversion } from "@/lib/analytics";

export function ConversionTracking() {
  useEffect(() => {
    if (!analyticsReady(analyticsConfig)) return;
    let listening = false;
    let initialized = Boolean(document.getElementById("prosite-analytics"));
    const measurementId = analyticsConfig.measurementId;
    function click(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!target) return;
      const href = target.getAttribute("href") ?? "";
      const formService = target.closest<HTMLElement>("[data-analytics-service]")?.dataset.analyticsService;
      const service = formService === "junk_removal" || formService === "dumpster_rental" ? formService : window.location.pathname.startsWith("/junk-removal") || href.includes("service=junk-removal") ? "junk_removal" : "dumpster_rental";
      if (target.dataset.contractorInquiry === "true" || href.split(/[?#]/)[0] === "/dumpster-rentals/contractors-developers") {
        recordConversion("contractor_inquiry_click", { service: "dumpster_rental" });
      } else if (href.startsWith("tel:")) recordConversion("phone_click", { service });
      else if (href.startsWith("sms:")) recordConversion("sms_click", { service });
    }
    function update() {
      const granted = window.prositeAnalyticsConsent === true;
      // Google's disable flag also prevents further events after consent withdrawal.
      (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = !granted;
      if (!granted) {
        if (listening) document.removeEventListener("click", click);
        listening = false;
        if (initialized) window.gtag?.("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
        return;
      }
      if (!initialized) {
        window.dataLayer ??= [];
        window.gtag ??= (...args: unknown[]) => { window.dataLayer?.push(args); };
        window.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
        window.gtag?.("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
        window.gtag("js", new Date());
        window.gtag("config", measurementId, {
          send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
          page_location: `${siteConfig.siteUrl}/`, page_referrer: "", page_title: "ProSite Dumpsters",
        });
        const script = document.createElement("script");
        script.id = "prosite-analytics"; script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
        document.head.appendChild(script);
        initialized = true;
      } else {
        window.gtag?.("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      }
      if (!listening) document.addEventListener("click", click);
      listening = true;
    }
    window.addEventListener("prosite-analytics-consent", update);
    update();
    return () => { document.removeEventListener("click", click); window.removeEventListener("prosite-analytics-consent", update); };
  }, []);
  return null;
}
