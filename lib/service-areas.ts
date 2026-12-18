/** Intended service markets approved for website targeting, not delivery guarantees. */
type ServiceMarket = {
  label: string;
  kind: "city" | "county" | "corridor";
  countySlug?: string;
  page?: {
    title: string;
    description: string;
    highlights: string[];
  };
};

export const serviceMarkets = {
  "freeport-fl": {
    label: "Freeport", kind: "city", countySlug: "walton-county-fl",
    page: {
      title: "Dumpster Rentals in Freeport, FL",
      description: "Roll-off dumpster rentals for Freeport home renovations, property cleanouts, and construction projects. Contact ProSite to confirm delivery availability.",
      highlights: ["Residential renovations", "New construction projects", "Contractor and developer coordination"],
    },
  },
  "santa-rosa-beach-fl": {
    label: "Santa Rosa Beach", kind: "city", countySlug: "walton-county-fl",
    page: {
      title: "Dumpster Rentals in Santa Rosa Beach, FL",
      description: "Plan Santa Rosa Beach dumpster rentals for residential construction, remodeling, property cleanouts, and contractor projects. Confirm availability with ProSite.",
      highlights: ["Home cleanouts", "Roofing jobs", "Property cleanup logistics"],
    },
  },
  "walton-county-fl": {
    label: "Walton County", kind: "county",
    page: {
      title: "Dumpster Rentals in Walton County, FL",
      description: "Explore dumpster rentals for homes, businesses, and construction projects throughout Walton County, including Freeport and Santa Rosa Beach. Availability varies by address.",
      highlights: ["City and community coverage", "Residential and commercial projects", "Construction and recurring rentals"],
    },
  },
  "defuniak-springs-fl": {
    label: "DeFuniak Springs", kind: "city", countySlug: "walton-county-fl",
    page: {
      title: "Dumpster Rentals in DeFuniak Springs, FL",
      description: "Residential cleanouts, home improvements, and new construction in northern Walton County. Compare DeFuniak Springs dumpster rentals and confirm availability.",
      highlights: ["Residential cleanouts", "Home improvement debris", "Northern Walton County projects"],
    },
  },
  "miramar-beach-fl": {
    label: "Miramar Beach", kind: "city", countySlug: "walton-county-fl",
    page: {
      title: "Dumpster Rentals in Miramar Beach, FL",
      description: "Compare Miramar Beach dumpster rentals for vacation property renovations, home remodeling, and cleanouts. Review pricing and discuss site access with ProSite.",
      highlights: ["Vacation property work", "Remodel support", "Delivery and pickup coordination"],
    },
  },
  "destin-fl": {
    label: "Destin", kind: "city", countySlug: "okaloosa-county-fl",
    page: {
      title: "Dumpster Rentals in Destin, FL",
      description: "Explore Destin dumpster rentals for home and business renovations, vacation properties, and construction debris. Compare sizes and coordinate delivery with ProSite.",
      highlights: ["Neighborhood cleanouts", "Renovation debris", "Contractor scheduling"],
    },
  },
  "niceville-fl": {
    label: "Niceville", kind: "city", countySlug: "okaloosa-county-fl",
    page: {
      title: "Dumpster Rentals in Niceville, FL",
      description: "Plan Niceville dumpster rentals for residential remodeling, home cleanouts, and construction projects. Review container sizes, rental terms, and site access.",
      highlights: ["Residential remodeling", "Home cleanouts", "Construction coordination"],
    },
  },
  "inlet-beach-fl": { label: "Inlet Beach", kind: "city", countySlug: "walton-county-fl" },
  "rosemary-beach-fl": { label: "Rosemary Beach", kind: "city", countySlug: "walton-county-fl" },
  "panama-city-beach-fl": {
    label: "Panama City Beach", kind: "city", countySlug: "bay-county-fl",
    page: {
      title: "Dumpster Rentals in Panama City Beach, FL",
      description: "Find Panama City Beach dumpster rental options for residential and commercial construction, property renovations, and debris cleanup. Request availability and pricing.",
      highlights: ["Commercial cleanouts", "Construction support", "Pickup coordination"],
    },
  },
  "30a-fl": {
    label: "Scenic Highway 30A", kind: "corridor", countySlug: "walton-county-fl",
    page: {
      title: "Dumpster Rentals Along Scenic Highway 30A",
      description: "Plan dumpster rentals along Scenic Highway 30A for custom home construction, residential renovations, and contractor work. Confirm site access and availability.",
      highlights: ["Remodel planning", "Site access coordination", "Coastal property projects"],
    },
  },
  "okaloosa-county-fl": {
    label: "Okaloosa County", kind: "county",
    page: {
      title: "Dumpster Rentals in Okaloosa County, FL",
      description: "Compare dumpster rentals across Okaloosa County, with local information for Destin and Niceville. Plan home, business, and contractor rentals with ProSite.",
      highlights: ["Destin and Niceville coverage", "Home and business renovations", "Contractor rental planning"],
    },
  },
  "bay-county-fl": {
    label: "Bay County", kind: "county",
    page: {
      title: "Dumpster Rentals in Bay County, FL",
      description: "Explore Bay County dumpster rental planning for residential and commercial construction, with Panama City Beach information and address-based availability.",
      highlights: ["Panama City Beach coverage", "Construction and renovation debris", "Address-based delivery coordination"],
    },
  },
} as const satisfies Record<string, ServiceMarket>;

export type ServiceAreaSlug = keyof typeof serviceMarkets;
export type ServiceArea = {
  slug: ServiceAreaSlug;
  href: `/service-areas/${ServiceAreaSlug}`;
  label: string;
  countySlug?: ServiceAreaSlug;
  title: string;
  description: string;
  highlights: readonly string[];
};

export const approvedServiceMarkets = Object.entries(serviceMarkets).map(([slug, market]) => ({
  slug: slug as ServiceAreaSlug,
  ...market,
}));

// Published pages are derived from the same registry; unbuilt markets never produce links.
export const serviceAreas: ServiceArea[] = approvedServiceMarkets.flatMap((market) =>
  "page" in market ? [{
    slug: market.slug,
    href: `/service-areas/${market.slug}` as const,
    label: market.label,
    ...("countySlug" in market ? { countySlug: market.countySlug } : {}),
    ...market.page,
  }] : [],
);

export function getServiceArea(slug: ServiceAreaSlug): ServiceArea {
  const area = serviceAreas.find((item) => item.slug === slug);
  if (!area) throw new Error(`No published service-area page: ${slug}`);
  return area;
}

export function buildAreaServed(slugs: readonly ServiceAreaSlug[]) {
  return slugs.map((slug) => {
    const market = serviceMarkets[slug];
    return {
      "@type": market.kind === "county" ? "AdministrativeArea" : "Place",
      name: `${market.label}, Florida`,
    };
  });
}

export const approvedAreaServed = buildAreaServed(approvedServiceMarkets.map((market) => market.slug));
export const countyMarkets = approvedServiceMarkets.filter((market) => market.kind === "county");
export function getCountyCommunities(countySlug: ServiceAreaSlug) {
  return approvedServiceMarkets.filter(
    (market) => "countySlug" in market && market.countySlug === countySlug,
  );
}

export const waltonCommunities = getCountyCommunities("walton-county-fl");

// Keep the homepage's Phase 2 selection and layout stable as the directory grows.
export const featuredServiceAreas = ([
  "freeport-fl", "santa-rosa-beach-fl", "walton-county-fl", "miramar-beach-fl",
  "destin-fl", "panama-city-beach-fl", "30a-fl",
] as const).map(getServiceArea);

export const footerServiceAreas = ([
  "freeport-fl", "santa-rosa-beach-fl", "walton-county-fl",
  "okaloosa-county-fl", "bay-county-fl",
] as const).map(getServiceArea);
export const priorityServiceAreaLabels = ["freeport-fl", "santa-rosa-beach-fl", "walton-county-fl"]
  .map((slug) => serviceMarkets[slug as ServiceAreaSlug].label);
export const serviceRegion = "Walton, Okaloosa, and Bay counties";
export const coverageDescription = `Serving customers throughout ${serviceRegion}, subject to delivery availability at your project address.`;
