import type { FAQItem } from "@/data/site";
import { approvedServiceMarkets, type ServiceAreaSlug } from "@/lib/service-areas";

type JunkRemovalPage = {
  path: string;
  label: string;
  title: string;
  h1: string;
  description: string;
  areaSlugs: readonly ServiceAreaSlug[];
  rentalAreaSlug?: ServiceAreaSlug;
  sections: { title: string; paragraphs: string[] }[];
  faqs: FAQItem[];
};

export const junkRemovalCategories = [
  { label: "Household junk removal", description: "Unwanted household items, with loading and hauling planned for the property." },
  { label: "Furniture removal", description: "Interior or exterior furniture removal, with size, weight, and access reviewed for the job." },
  { label: "Garage cleanouts", description: "Loading and hauling for unwanted items gathered during a garage cleanup." },
  { label: "Residential property cleanouts", description: "Cleanup services for homes and residential properties, individually quoted for the work." },
  { label: "Vacation rental property cleanouts", description: "Removal coordinated with owners, property managers, and renovation teams." },
  { label: "Outdoor furniture removal", description: "Removal of unwanted outdoor furnishings, with location and access considered." },
  { label: "Curbside and driveway junk pickup", description: "Pickup of unwanted materials placed outside, with the materials and scope confirmed." },
  { label: "Yard and fence debris removal", description: "Hauling for yard and fence cleanup debris, evaluated by material, amount, and access." },
  { label: "Construction and remodeling debris removal", description: "Debris hauling for building improvements and renovation projects." },
  { label: "Contractor job-site cleanup", description: "Cleanup and hauling coordinated around the contractor's project requirements." },
  { label: "Light commercial junk removal", description: "Junk removal for businesses, with labor, loading, and property access reviewed." },
] as const;

export const junkRemovalReview = {
  title: "Interior and exterior removal, evaluated for your property",
  paragraphs: [
    "ProSite offers interior and exterior junk removal for residential properties, vacation rentals, contractors, and businesses. Every job is individually quoted based on material type, size, weight, accessibility, labor requirements, and potential risk of property damage.",
    "Oversized or excessively heavy items, difficult stairways, tight spaces, delicate furnishings, and specialized removal requirements need additional review and approval. Send photos of the items and their location through your normal text messaging app so we can evaluate the work before scheduling.",
  ],
};

export const junkRemovalPages = {
  overview: {
    path: "/junk-removal",
    label: "Junk Removal",
    title: "Junk Removal Services in Walton County, FL | ProSite Dumpsters",
    h1: "Professional Junk Removal Services",
    description: "Professional junk removal and debris hauling in Freeport, Santa Rosa Beach, and Walton County. Interior and exterior service, individually quoted by ProSite.",
    areaSlugs: approvedServiceMarkets.map((market) => market.slug),
    sections: [
      {
        title: "Loading and hauling, with a quote for your materials",
        paragraphs: [
          "ProSite Dumpsters provides professional junk removal and debris hauling for residential properties, vacation rentals, contractors, and businesses. From unwanted furniture to property cleanouts and job-site debris, the loading and hauling plan is tailored to your project.",
          "Our services include household junk and furniture removal, garage and residential property cleanouts, vacation rental cleanouts, outdoor furniture removal, and curbside or driveway pickup. We also handle yard and fence debris, construction and remodeling debris, contractor job-site cleanup, and light commercial junk removal.",
          "Describe the materials, their location, and the amount if known. Each job is evaluated individually for the materials and work involved, with a customized quote and scheduling based on availability. Photos of the items and the surrounding access area help us evaluate the job before scheduling.",
        ],
      },
      {
        title: "Choose between a dumpster rental and junk removal",
        paragraphs: [
          "With a dumpster rental, you arrange a container and load it during the agreed rental period. That can suit a project producing debris over time. With junk removal, you request loading and hauling for the materials and scope approved in your quote.",
          "For larger cleanup projects or work that produces debris over time, a dumpster rental is another option if you plan to load the container yourself. If you need loading assistance, describe the full cleanup so ProSite can discuss a junk removal plan. Junk removal is individually quoted; the listed dumpster rental rates apply to the separate container service.",
        ],
      },
      {
        title: "Professional local junk removal across Northwest Florida",
        paragraphs: [
          "Freeport, Santa Rosa Beach, and Walton County have dedicated junk removal information below. ProSite serves residential properties, vacation rentals, contractors, and businesses across the Walton, Okaloosa, and Bay county service area, with actual availability confirmed for the project address and work.",
          "Send the complete service location rather than a city name alone. Include where the materials are located, any gates or access restrictions, and your preferred timing. Photos sent through your normal text messaging app can help explain the request; they do not replace confirmation of the scope and quote.",
        ],
      },
    ],
    faqs: [
      { question: "How is junk removal different from renting a dumpster?", answer: "Dumpster rental provides a container for you to load during the agreed rental period. Junk removal is a request for approved materials to be loaded and hauled away. Describe your project so ProSite can discuss which option fits." },
      { question: "How much does junk removal cost?", answer: "Junk removal is priced by customized quote. Provide a material description, estimated amount if known, service address, and access details. The scope, accepted materials, and price are confirmed before scheduling." },
      { question: "Can I send photos of the materials?", answer: "Yes. Please text photos of the items and their location, including surrounding access space where helpful. This helps ProSite evaluate the work before scheduling. The website quote form accepts text details only; send photos through your normal text messaging app." },
      { question: "Which items can be removed?", answer: "Services include household junk and furniture removal, garage and property cleanouts, vacation rental cleanouts, outdoor furniture, curbside or driveway pickup, yard and fence debris, construction and remodeling debris, contractor job-site cleanup, and light commercial junk removal. Each job is reviewed for the specific materials, loading requirements, access, and property considerations." },
      { question: "Is a preferred service date a confirmed appointment?", answer: "No. Service is scheduled after the request and quote are reviewed, based on availability. Share your preferred timing, and confirm the final arrangement directly with ProSite." },
    ],
  },
  "freeport-fl": {
    path: "/junk-removal/freeport-fl", label: "Freeport",
    title: "Junk Removal Freeport, FL | ProSite Dumpsters",
    h1: "Junk Removal in Freeport, FL",
    description: "Professional junk removal in Freeport for household items, garage and property cleanouts, and home improvement debris. Request an individually evaluated quote.",
    areaSlugs: ["freeport-fl"], rentalAreaSlug: "freeport-fl",
    sections: [
      {
        title: "Start a Freeport home cleanout with an item description",
        paragraphs: [
          "ProSite provides household junk removal, furniture removal, garage cleanouts, and residential property cleanouts in Freeport. Interior and exterior removal can be planned for your property, based on the materials, amount, and access. Identify what needs to go and what you want to keep before requesting a quote.",
          "Share the complete Freeport address and any gate, entry, stairway, or placement details. For outdoor furniture or curbside and driveway pickup, include photos showing the items and their location. The quote reflects the reviewed loading and hauling requirements; you do not need to choose a dumpster size or rental period.",
        ],
      },
      {
        title: "Home improvement debris and property cleanup",
        paragraphs: [
          "For cleanup after repairs or remodeling, ProSite offers construction and remodeling debris removal as well as contractor job-site cleanup. Yard and fence debris removal is also available. List the materials and explain whether they are gathered in one area or located around the property so the job can be evaluated accurately.",
          "If your project will keep generating debris, compare a container rental with a loading-and-hauling request. Tell ProSite whether the material is ready now, what may be added later, and whether you need loading assistance. The appropriate service depends on the approved scope and availability.",
        ],
      },
      {
        title: "Prepare the details for a loading and hauling quote",
        paragraphs: [
          "Send a description, the estimated amount if known, and photos of both the materials and their location through your text messaging app. Note access restrictions, interior or exterior placement, and your preferred service date. ProSite evaluates each job before scheduling and provides a customized quote.",
          "Confirm the materials, quoted work, and schedule before treating the service as booked. For another Walton County property, send that location separately and use the county junk removal hub to find local information. Availability is confirmed per address and request.",
        ],
      },
    ],
    faqs: [
      { question: "What information should I send for a Freeport cleanout quote?", answer: "Provide your full address, a description of the unwanted items, where they are located, approximate amount if known, and access details. Photos sent by text may help ProSite review the request." },
      { question: "Can home improvement debris be included?", answer: "Yes. ProSite offers construction and remodeling debris removal, yard and fence debris removal, and contractor job-site cleanup. Describe the materials, amount, weight if known, and their location so the work can be individually evaluated and quoted." },
      { question: "Do I need to choose a dumpster size for junk removal?", answer: "No. Select Junk Removal in the quote form and describe the materials. Dumpster size and rental duration are not required for a junk removal inquiry." },
      { question: "What if my Freeport project will produce more debris over time?", answer: "Tell ProSite about the work schedule and compare a dumpster rental with removal of the currently approved materials. Rental pricing and junk removal quotes are separate, and service availability must be confirmed." },
    ],
  },
  "santa-rosa-beach-fl": {
    path: "/junk-removal/santa-rosa-beach-fl", label: "Santa Rosa Beach",
    title: "Junk Removal Santa Rosa Beach, FL | ProSite Dumpsters",
    h1: "Junk Removal in Santa Rosa Beach, FL",
    description: "Professional junk removal in Santa Rosa Beach for furniture, residential and vacation rental cleanouts, and renovation debris. Interior and exterior jobs quoted individually.",
    areaSlugs: ["santa-rosa-beach-fl"], rentalAreaSlug: "santa-rosa-beach-fl",
    sections: [
      {
        title: "Describe the household items or furniture you want removed",
        paragraphs: [
          "ProSite offers household junk and furniture removal, garage cleanouts, and residential property cleanouts in Santa Rosa Beach. We handle interior and exterior removal, including outdoor furniture and curbside or driveway pickup, with each job evaluated for its individual requirements.",
          "List the items and where they are located, and text photos that show the furnishings and surrounding access space. Oversized or excessively heavy items, difficult stairways, tight spaces, delicate furnishings, and specialized requirements need additional review and approval before scheduling.",
        ],
      },
      {
        title: "Vacation rental property cleanouts and renovation coordination",
        paragraphs: [
          "Vacation rental property cleanouts can be coordinated with owners, managers, and contractors. Describe the items, furnishings, or renovation materials to remove and identify who will approve the work and provide access. Share preferred timing around the renovation or next property use so availability can be discussed.",
          "Ask ProSite to confirm service availability before relying on a removal date. Send the full property address, item description, and any restrictions affecting the request. Photos may help show the materials, but the work and price still need confirmation before service is scheduled.",
        ],
      },
      {
        title: "Renovation debris: ready for removal or still accumulating?",
        paragraphs: [
          "ProSite provides construction and remodeling debris removal, contractor job-site cleanup, and light commercial junk removal. For a renovation cleanup, describe the materials and whether they are ready to go or will continue to accumulate. The quote is based on the actual loading, access, labor, and hauling requirements.",
          "If you need a container while the project continues, explore residential or construction dumpster rentals as an alternative. Tell ProSite whether you plan to load material yourself or need help with removal. This helps distinguish a rental request from a junk removal quote.",
        ],
      },
    ],
    faqs: [
      { question: "Can I ask about unwanted furniture in Santa Rosa Beach?", answer: "Yes. ProSite offers furniture and outdoor furniture removal, including interior and exterior work. Text photos of the items and their location. Size, weight, stairs, tight spaces, delicate furnishings, and other job requirements are reviewed before the quote and schedule are confirmed." },
      { question: "What should a vacation property manager provide?", answer: "Send the property address, materials to remove, access instructions, preferred dates, and the contact approving the work. Confirm scope and availability before planning around a removal appointment." },
      { question: "Does the quote form accept renovation debris inquiries?", answer: "Yes. Construction and remodeling debris removal is part of the service scope. Select Junk Removal, describe the materials and amount if known, and include access information. The job is individually evaluated and quoted before scheduling." },
      { question: "How do I decide between a dumpster and junk removal?", answer: "A container rental may fit debris that you will load over a project period. Junk removal is an inquiry for loading and hauling approved materials. Explain whether the material is ready now and whether you need loading help." },
    ],
  },
  "walton-county-fl": {
    path: "/junk-removal/walton-county-fl", label: "Walton County",
    title: "Junk Removal in Walton County, FL | ProSite Dumpsters",
    h1: "Junk Removal Across Walton County, FL",
    description: "Professional junk removal and debris hauling across Walton County, including Freeport and Santa Rosa Beach. Home, vacation rental, contractor, and business cleanups.",
    areaSlugs: ["walton-county-fl"], rentalAreaSlug: "walton-county-fl",
    sections: [
      {
        title: "Find local junk removal information within Walton County",
        paragraphs: [
          "Start with the Freeport or Santa Rosa Beach junk removal pages for local planning questions. For DeFuniak Springs, Miramar Beach, Inlet Beach, Rosemary Beach, or a property along Scenic Highway 30A, provide the complete service address and requested work to discuss actual availability.",
          "Interior and exterior junk removal is available for residential properties, vacation rentals, contractors, and businesses. Each job is evaluated by material type, size, weight, access, labor, and potential property damage risk, with address-specific availability confirmed before scheduling.",
        ],
      },
      {
        title: "Household, property, contractor, and business cleanups",
        paragraphs: [
          "Services include household junk and furniture removal, garage and residential property cleanouts, vacation rental cleanouts, outdoor furniture removal, and curbside or driveway pickup. ProSite also provides yard and fence debris removal, construction and remodeling debris hauling, contractor job-site cleanup, and light commercial junk removal.",
          "For property managers and contractors coordinating more than one location, provide the details for each address. Do not assume that approval of one load or date applies to another property. Pricing is quote-based and reflects the approved request rather than dumpster rental rates.",
        ],
      },
      {
        title: "Request the service that matches your cleanup plan",
        paragraphs: [
          "Choose Junk Removal when requesting assistance with loading and hauling. The inquiry asks for your contact information, location, and a description of the materials, with optional amount, date, and access notes. Helpful photos can be sent separately through your normal text app.",
          "For larger cleanup projects, a dumpster rental is an alternative when you plan to load a container over an agreed period. The county and city dumpster guides explain sizes and rental terms. If you need loading assistance or are undecided, describe the full project so ProSite can discuss a suitable cleanup plan.",
        ],
      },
    ],
    faqs: [
      { question: "Where can I find local Walton County junk removal pages?", answer: "Freeport and Santa Rosa Beach have dedicated junk removal pages linked here. For other Walton County communities, send the project address and requested work to confirm actual availability." },
      { question: "Does the county listing guarantee pickup at my property?", answer: "No. Material acceptance, loading requirements, access, price, and scheduling are confirmed for each request. Provide the complete address and preferred timing before treating service as booked." },
      { question: "Can a property manager inquire about several locations?", answer: "Yes. Provide the address, materials, access details, and preferred timing for each location. ProSite will review the requests individually; one quote or appointment does not automatically cover another property." },
      { question: "Are junk removal prices the same as the listed dumpster rental prices?", answer: "No. Junk removal uses a customized quote for the approved loading and hauling request. Dumpster rental prices cover the separate container rental service and its existing terms." },
    ],
  },
} satisfies Record<string, JunkRemovalPage>;

export type JunkRemovalPageKey = keyof typeof junkRemovalPages;
export const localJunkRemovalPages = [
  junkRemovalPages["freeport-fl"], junkRemovalPages["santa-rosa-beach-fl"], junkRemovalPages["walton-county-fl"],
];
