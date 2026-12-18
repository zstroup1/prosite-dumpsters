import { coverageDescription } from "@/lib/service-areas";

export { serviceAreas } from "@/lib/service-areas";
export type { ServiceArea } from "@/lib/service-areas";

export type NavItem = {
  href: string;
  label: string;
};

export type DumpsterPricing = {
  size: string;
  durations: Array<{
    label: string;
    cardTitle: string;
    price: string;
  }>;
  swapPrice: string;
  includedTonnage: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export const navItems: NavItem[] = [
  { href: "/dumpster-rentals", label: "Dumpster Rentals" },
  { href: "/junk-removal", label: "Junk Removal" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/residential-dumpster-rental", label: "Residential" },
  { href: "/construction-dumpster-rental", label: "Construction" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const dumpsterRentalNavItems: NavItem[] = [
  { href: "/dumpster-rentals/15-yard", label: "15 Yard Dumpster" },
  { href: "/dumpster-rentals/20-yard", label: "20 Yard Dumpster" },
  { href: "/dumpster-rentals/30-yard", label: "30 Yard Dumpster" },
  { href: "/dumpster-rentals/contractors-developers", label: "Contractors & Developers" },
  { href: "/dumpster-rentals/size-guide", label: "Dumpster Size Guide" },
];

export const dumpsterRentalOptions = [
  {
    href: "/dumpster-rentals/15-yard",
    size: "15 Yard Dumpster",
    description: "A practical option for cleanouts, smaller renovations, and project debris.",
    pricing: ["Up to 7 Days: $495", "Up to 30 Days: $575 initial drop", "30-Day Plan: $485 per additional swap"],
  },
  {
    href: "/dumpster-rentals/20-yard",
    size: "20 Yard Dumpster",
    description: "Built for larger cleanouts, roofing, remodeling, and construction debris.",
    pricing: ["Up to 7 Days: $525", "Up to 30 Days: $615 initial drop", "30-Day Plan: $525 per additional swap"],
  },
  {
    href: "/dumpster-rentals/30-yard",
    size: "30 Yard Dumpster",
    description: "For larger cleanouts, construction work, and contractor-led projects.",
    pricing: null,
  },
];

export const valueProps = [
  {
    title: "Fast Delivery",
    description: "Responsive scheduling for projects that need containers on-site without delays.",
  },
  {
    title: "Local Service",
    description: "Dumpster rentals throughout Walton, Okaloosa, and Bay counties, subject to delivery availability.",
  },
  {
    title: "Straightforward Rentals",
    description: "Simple scheduling, clear communication, and a process that keeps your project moving.",
  },
  {
    title: "Residential and Contractor Friendly",
    description: "Built for cleanouts, remodels, roofing, construction, and recurring commercial needs.",
  },
];

export const dumpsterPricing: DumpsterPricing[] = [
  {
    size: "15 Yard Dumpster",
    durations: [
      { label: "Up to 7 Days", cardTitle: "Up to 7 Day Rental", price: "$495" },
      { label: "Up to 30 Days", cardTitle: "Up to 30 Day Rental", price: "$575" },
    ],
    swapPrice: "$485",
    includedTonnage: "Up to 3 tons included",
  },
  {
    size: "20 Yard Dumpster",
    durations: [
      { label: "Up to 7 Days", cardTitle: "Up to 7 Day Rental", price: "$525" },
      { label: "Up to 30 Days", cardTitle: "Up to 30 Day Rental", price: "$615" },
    ],
    swapPrice: "$525",
    includedTonnage: "Up to 4 tons included",
  },
];

export const additionalRentalDayRate = "$10/day";

export const includedTonnageNotice =
  `Need a little more time? Additional rental days are ${additionalRentalDayRate} for all dumpster sizes. Loads exceeding the included weight allowance are charged at $85 per additional ton.`;

export const additionalFees = [
  { label: "Driveway protection boards (pavers/pool decks)", detail: "Included on request, or $25 flat" },
  { label: "Trip fee for locked gate / no access on arrival", detail: "$75" },
  { label: "Relocation of dumpster on-site", detail: "$50" },
  { label: "Same-day/rush delivery", detail: "$50–$75" },
  { label: "Prohibited item found in load", detail: "$25–$75 per item" },
  { label: "Permit assistance (public right-of-way placement)", detail: "Quote-based + $25 admin fee" },
];

export const howItWorksSteps = [
  {
    title: "Text Us",
    description: "Tell us where you need the dumpster and what you're working on.",
  },
  {
    title: "We Schedule It",
    description: "We'll confirm the right dumpster, pricing, and delivery details.",
  },
  {
    title: "We Deliver",
    description: "Your dumpster shows up where you need it, when you need it.",
  },
];

export const audiences = [
  "Homeowners",
  "Contractors",
  "Property Managers",
  "Businesses",
];

export const projectTypes = [
  "Home cleanouts",
  "Remodeling",
  "Roofing",
  "Construction debris",
  "Property cleanups",
  "Estate cleanouts",
  "Commercial projects",
  "Landscaping debris",
];

export const whyProsite = [
  "Dependable delivery windows that support active jobsites and home projects.",
  "Consistent communication before delivery, during the rental, and at pickup.",
  "Service for Freeport, Santa Rosa Beach, and surrounding Northwest Florida communities, subject to availability.",
  "Scheduling that works for homeowners, contractors, and property teams.",
  "Clean, professional equipment backed by the promise: On Site. On Time.",
];

export const faqs: FAQItem[] = [
  {
    question: "What size dumpster do I need?",
    answer:
      "ProSite offers 15-yard, 20-yard, and 30-yard dumpster options. Text us about your project, and we will help you choose the right option.",
  },
  {
    question: "How long can I keep the dumpster?",
    answer:
      "15-yard and 20-yard rentals are available for up to 7 days or up to 30 days. Additional rental days are $10/day for all dumpster sizes. Text us to coordinate a 30-yard dumpster rental.",
  },
  {
    question: "How much are the initial drop and additional swaps on the 30-day plan?",
    answer:
      "The 15-yard plan costs $575 for the initial drop and $485 per additional swap. The 20-yard plan costs $615 for the initial drop and $525 per additional swap. Additional swaps are part of the existing 30-day plan and do not start a new 30-day rental.",
  },
  {
    question: "What can I put in a dumpster?",
    answer:
      "Common construction, renovation, cleanout, and property cleanup debris are often acceptable, but material rules can vary by load type. Use the project details field to describe debris so any restrictions can be addressed before delivery.",
  },
  {
    question: "Where can the dumpster be placed?",
    answer:
      "Placement depends on access, surface conditions, and local site requirements. Driveways, jobsites, and commercial lots are common options when there is safe clearance for delivery and pickup.",
  },
  {
    question: "Do I need to be home for delivery?",
    answer:
      "Not always. Clear placement instructions, site access, and contact details usually matter more than being physically on site.",
  },
  {
    question: "What areas do you serve?",
    answer: coverageDescription,
  },
];

export const servicePageContent = {
  rentals: {
    title: "Dumpster Rentals Across the Emerald Coast",
    intro:
      "ProSite Dumpsters provides roll-off dumpster rentals for homeowners, contractors, property managers, and businesses throughout Walton, Okaloosa, and Bay counties, subject to delivery availability.",
    bullets: [
      "15-yard, 20-yard, and 30-yard options for cleanouts, renovations, and construction debris.",
      "Scheduling built to keep driveways, renovations, and jobsites moving.",
      coverageDescription,
    ],
  },
  residential: {
    title: "Residential Dumpster Rental",
    intro:
      "Residential dumpster rentals help keep driveways, remodels, cleanouts, and storm-related cleanup projects organized from start to finish.",
    bullets: [
      "Good for garage cleanouts, moving prep, remodeling debris, and yard waste projects.",
      "Simple scheduling for homeowners who want straightforward delivery and pickup.",
      "Container guidance based on project size, debris volume, and space constraints.",
    ],
  },
  construction: {
    title: "Construction Dumpster Rental",
    intro:
      "Construction projects need dependable dumpster service that supports active crews, changing timelines, and coordinated pickups.",
    bullets: [
      "Built for contractors handling demolition, framing, roofing, renovation, and site cleanup.",
      "Contact us to coordinate repeat job scheduling throughout Walton, Okaloosa, and Bay counties.",
      "Focus on clear communication and efficient placement planning for jobsites.",
    ],
  },
  commercial: {
    title: "Commercial Dumpster Rental",
    intro:
      "Commercial dumpster rentals support property turnover, retail updates, office cleanouts, and maintenance projects that need organized waste handling.",
    bullets: [
      "Useful for property managers, facility teams, business owners, and specialty contractors.",
      "Fits cleanup phases, renovation schedules, and short-duration commercial projects.",
      "Service designed for professionalism, responsiveness, and clean equipment.",
    ],
  },
};

export const quoteFormOptions = {
  projectTypes: [
    "Home cleanout",
    "Remodeling",
    "Roofing",
    "Construction debris",
    "Property cleanup",
    "Estate cleanout",
    "Commercial project",
    "Landscaping debris",
  ],
  dumpsterSizes: ["Not Sure", "15 Yard", "20 Yard", "30 Yard"],
  timeframes: ["Up to 7 days", "Up to 30 days"],
};
