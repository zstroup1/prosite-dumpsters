import { siteConfig } from "./site";
import { serviceAreas } from "./service-areas";

export type AnalyticsService = "dumpster_rental" | "junk_removal" | "unspecified";
export type AnalyticsSize = "not_sure" | "15_yard" | "20_yard" | "30_yard";
export const conversionEvents = ["phone_click", "sms_click", "quote_form_start", "quote_submit_success", "quote_service_select", "dumpster_size_select", "contractor_inquiry_click"] as const;
export type ConversionEvent = (typeof conversionEvents)[number];
export type ConversionContext = { service?: AnalyticsService; size?: AnalyticsSize };
export type AnalyticsConfig = { enabled: boolean; privacyApproved: boolean; measurementId: string };

export const analyticsConfig: AnalyticsConfig = {
  enabled: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true",
  privacyApproved: process.env.NEXT_PUBLIC_ANALYTICS_PRIVACY_APPROVED === "true",
  measurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "",
};
export function analyticsReady(config: AnalyticsConfig) {
  return config.enabled && config.privacyApproved && /^G-[A-Z0-9]{6,15}$/.test(config.measurementId);
}
export function analyticsService(value: string): AnalyticsService {
  return value === "Junk Removal" || value === "junk_removal" ? "junk_removal" : value === "Dumpster Rental" || value === "dumpster_rental" ? "dumpster_rental" : "unspecified";
}
export function analyticsSize(value: string): AnalyticsSize {
  return value === "15 Yard" || value === "15_yard" ? "15_yard" : value === "20 Yard" || value === "20_yard" ? "20_yard" : value === "30 Yard" || value === "30_yard" ? "30_yard" : "not_sure";
}
const publicPaths = new Set([
  "/", "/about", "/contact", "/dumpster-rentals", "/residential-dumpster-rental", "/construction-dumpster-rental", "/commercial-dumpster-rental",
  "/dumpster-rentals/15-yard", "/dumpster-rentals/20-yard", "/dumpster-rentals/30-yard", "/dumpster-rentals/size-guide", "/dumpster-rentals/contractors-developers",
  "/service-areas", "/junk-removal", "/junk-removal/freeport-fl", "/junk-removal/santa-rosa-beach-fl", "/junk-removal/walton-county-fl", "/projects",
  ...serviceAreas.map((area) => area.href),
]);
export function analyticsPath(value: string) {
  const path = value.split(/[?#]/)[0];
  return publicPaths.has(path) ? path : path.startsWith("/projects/") ? "/projects/project" : "/other";
}

/** Strict allowlist: free text, link destinations, queries, and form values cannot be forwarded. */
export function createConversionTracker(
  config: AnalyticsConfig,
  consent: () => boolean,
  sink: (event: ConversionEvent, params: Record<string, string>) => void,
) {
  const seen = new Set<string>();
  return (event: ConversionEvent, context: ConversionContext, pathname: string, dedupeKey?: string) => {
    if (!analyticsReady(config) || !consent() || !conversionEvents.includes(event)) return false;
    if (dedupeKey && seen.has(`${event}:${dedupeKey}`)) return false;
    const params: Record<string, string> = { service: analyticsService(context.service ?? ""), page_path: analyticsPath(pathname) };
    if (context.size && ["not_sure", "15_yard", "20_yard", "30_yard"].includes(context.size)) params.dumpster_size = context.size;
    sink(event, params);
    if (dedupeKey) seen.add(`${event}:${dedupeKey}`);
    return true;
  };
}

declare global {
  interface Window {
    prositeAnalyticsConsent?: boolean;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
const browserTracker = createConversionTracker(analyticsConfig,
  () => typeof window !== "undefined" && window.prositeAnalyticsConsent === true && typeof window.gtag === "function",
  (event, params) => window.gtag?.("event", event, {
    ...params,
    page_location: `${siteConfig.siteUrl}${params.page_path}`,
    page_referrer: "", page_title: "ProSite Dumpsters",
  }),
);
export function recordConversion(event: ConversionEvent, context: ConversionContext = {}, dedupeKey?: string) {
  if (typeof window === "undefined") return false;
  return browserTracker(event, context, window.location.pathname, dedupeKey);
}

/** Call only from an approved consent UI; no consent is inferred or persisted here. */
export function setAnalyticsConsent(granted: boolean) {
  if (typeof window === "undefined" || !analyticsReady(analyticsConfig)) return false;
  window.prositeAnalyticsConsent = granted;
  window.dispatchEvent(new Event("prosite-analytics-consent"));
  return true;
}
