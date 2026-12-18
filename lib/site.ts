import { approvedServiceMarkets, serviceRegion } from "./service-areas";

const defaultPhone = "+18509903867";
const defaultPhoneDisplay = "850-990-DUMP";

/**
 * Business contact details live here so every text and call action stays in sync.
 * Override these fallback values with environment variables only when needed.
 */
export const siteConfig = {
  businessName: "ProSite Dumpsters",
  shortName: "ProSite",
  address: {
    streetAddress: "38 Loral Road, Suite 2",
    addressLocality: "Santa Rosa Beach",
    addressRegion: "FL",
    postalCode: "32459",
    addressCountry: "US",
  },
  phone: process.env.NEXT_PUBLIC_PROSITE_PHONE ?? defaultPhone,
  phoneDisplay: process.env.NEXT_PUBLIC_PROSITE_PHONE_DISPLAY ?? defaultPhoneDisplay,
  smsMessage: "Hi ProSite, I need a dumpster. My delivery address is: ",
  serviceAreas: approvedServiceMarkets.map((market) => market.label),
  tagline: "On Site. On Time.",
  googleBusinessProfileUrl: "",
  googleReviewUrl: "",
  googleLinksVerified: false,
  quoteAnchor: "/contact#quote-form",
  serviceRegion,
  siteUrl: "https://www.prositedumpsters.com",
  description:
    "Fast, reliable roll-off dumpster delivery for homeowners, contractors, property managers, and businesses across Florida's Emerald Coast.",
} as const;

export function smsHref(message: string = siteConfig.smsMessage) {
  return `sms:${siteConfig.phone}?body=${encodeURIComponent(message)}`;
}

export function telHref() {
  return `tel:${siteConfig.phone}`;
}

export function mapsHref() {
  const address = siteConfig.address;
  const query = `${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
