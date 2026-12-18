import type { Metadata } from "next";

import { approvedAreaServed } from "./service-areas";
import { siteConfig } from "./site";

export { siteConfig } from "./site";

type MetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.siteUrl).toString();
}

export function buildMetadata({ title, description, path }: MetadataInput): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: siteConfig.businessName,
      images: [
        {
          url: absoluteUrl("/og-default.jpg"),
          width: 1200,
          height: 630,
          alt: `${siteConfig.businessName}: dumpster rentals and junk removal in Northwest Florida`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/og-default.jpg")],
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.siteUrl}/#business`,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      ...siteConfig.address,
    },
    name: siteConfig.businessName,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    areaServed: approvedAreaServed,
    knowsAbout: [
      "Residential dumpster rental",
      "Construction dumpster rental",
      "Commercial dumpster rental",
      "Roll-off dumpsters",
      "Junk removal",
    ],
  };
}

export function buildServiceJsonLd(
  name: string,
  description: string,
  areaServed: readonly (string | { "@type": string; name: string })[],
  path?: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    ...(path ? { "@id": `${absoluteUrl(path)}#service`, url: absoluteUrl(path) } : {}),
    name,
    serviceType: name,
    provider: {
      "@id": `${siteConfig.siteUrl}/#business`,
    },
    description,
    areaServed,
  };
}
