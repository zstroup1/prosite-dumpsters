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
      title: "Dumpster Rental Santa Rosa Beach FL",
      description: "Dumpster rentals for clean, organized projects across Santa Rosa Beach.",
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
  "defuniak-springs-fl": { label: "DeFuniak Springs", kind: "city", countySlug: "walton-county-fl" },
  "miramar-beach-fl": {
    label: "Miramar Beach", kind: "city", countySlug: "walton-county-fl",
    page: {
      title: "Dumpster Rental Miramar Beach FL",
      description: "Reliable roll-off containers for residential and commercial work in Miramar Beach.",
      highlights: ["Vacation property work", "Remodel support", "Delivery and pickup coordination"],
    },
  },
  "destin-fl": {
    label: "Destin", kind: "city", countySlug: "okaloosa-county-fl",
    page: {
      title: "Dumpster Rental Destin FL",
      description: "Responsive dumpster rentals for home projects, construction, and cleanups in Destin.",
      highlights: ["Neighborhood cleanouts", "Renovation debris", "Contractor scheduling"],
    },
  },
  "niceville-fl": { label: "Niceville", kind: "city", countySlug: "okaloosa-county-fl" },
  "inlet-beach-fl": { label: "Inlet Beach", kind: "city", countySlug: "walton-county-fl" },
  "rosemary-beach-fl": { label: "Rosemary Beach", kind: "city", countySlug: "walton-county-fl" },
  "panama-city-beach-fl": {
    label: "Panama City Beach", kind: "city", countySlug: "bay-county-fl",
    page: {
      title: "Dumpster Rental Panama City Beach FL",
      description: "Dependable dumpster rentals for projects in Panama City Beach. Contact ProSite to confirm availability for your address.",
      highlights: ["Commercial cleanouts", "Construction support", "Pickup coordination"],
    },
  },
  "30a-fl": {
    label: "Scenic Highway 30A", kind: "corridor", countySlug: "walton-county-fl",
    page: {
      title: "Dumpster Rental 30A FL",
      description: "Roll-off dumpster coordination for projects across the 30A communities, subject to delivery availability and site access.",
      highlights: ["Remodel planning", "Site access coordination", "Coastal property projects"],
    },
  },
  "okaloosa-county-fl": { label: "Okaloosa County", kind: "county" },
  "bay-county-fl": { label: "Bay County", kind: "county" },
} as const satisfies Record<string, ServiceMarket>;

export type ServiceAreaSlug = keyof typeof serviceMarkets;
export type ServiceArea = {
  slug: ServiceAreaSlug;
  href: `/service-areas/${ServiceAreaSlug}`;
  label: string;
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
export const waltonCommunities = approvedServiceMarkets.filter(
  (market) => "countySlug" in market && market.countySlug === "walton-county-fl",
);
export const priorityServiceAreaLabels = ["freeport-fl", "santa-rosa-beach-fl", "walton-county-fl"]
  .map((slug) => serviceMarkets[slug as ServiceAreaSlug].label);
export const serviceRegion = "Walton, Okaloosa, and Bay counties";
export const coverageDescription = `Serving customers throughout ${serviceRegion}, subject to delivery availability at your project address.`;
