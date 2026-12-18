import { dumpsterPricing, type FAQItem } from "@/data/site";

export type DumpsterSizeSlug = "15-yard" | "20-yard" | "30-yard";
type Equipment = {
  slug: DumpsterSizeSlug; label: string; description: string;
  dimensions: { length: number; width: number; height: number; source: string } | null;
  image: string | null; uses: readonly string[]; selection: string; faqs: FAQItem[];
};

export const equipment: Record<DumpsterSizeSlug, Equipment> = {
  "15-yard": {
    slug: "15-yard", label: "15 Yard Dumpster",
    description: "A practical option for home cleanouts, smaller renovations, and project debris. Compare materials, placement, and the rental period before requesting delivery.",
    dimensions: { length: 16, width: 7, height: 4, source: "Dimensions labeled on the existing ProSite 15-yard equipment illustration." },
    image: "/prosite-15-dumpster.webp",
    uses: ["Garage and household cleanouts", "Smaller remodeling projects", "Property cleanup debris"],
    selection: "Consider a 15-yard option when the cleanup is smaller and the load can be reviewed against the included weight allowance. Item shape and material weight matter as well as the nominal container volume. Describe bulky items or dense debris before choosing a size.",
    faqs: [
      { question: "What projects might suit a 15-yard dumpster?", answer: "Home cleanouts, smaller renovations, and property cleanup are useful starting points. Describe your actual materials, volume, and placement area so ProSite can discuss whether this size fits the project." },
      { question: "What are the 15-yard dumpster dimensions?", answer: "The current ProSite illustration labels the container as 16 feet long, 7 feet wide, and 4 feet tall. Confirm the equipment and delivery clearance for your site before booking; the container footprint is not the truck's required working space." },
      { question: "Does a 15-yard container accept any load that fits?", answer: "No. Material restrictions and the included weight allowance still apply. Tell ProSite about the debris before loading and review the current extra-weight charges." },
    ],
  },
  "20-yard": {
    slug: "20-yard", label: "20 Yard Dumpster",
    description: "An option for larger cleanouts, remodeling, roofing, and construction debris. Plan for both load weight and placement access before selecting the rental.",
    dimensions: { length: 16, width: 7, height: 5, source: "Dimensions labeled on the existing ProSite 20-yard equipment illustration." },
    image: "/prosite-20-dumpster.webp",
    uses: ["Larger home and property cleanouts", "Remodeling and renovation debris", "Roofing and construction projects"],
    selection: "Compare the 20-yard option with the 15-yard rental when the project needs additional container volume. A taller container does not remove the need to review material weight, loading requirements, and delivery access. Do not choose a size from the project name alone.",
    faqs: [
      { question: "When should I compare a 20-yard dumpster with a 15-yard option?", answer: "Consider the 20-yard option for larger cleanouts, remodeling, roofing, or construction work. Discuss the debris type, bulky items, weight, and loading period rather than relying on a volume estimate alone." },
      { question: "What are the 20-yard dumpster dimensions?", answer: "The current ProSite illustration labels the container as 16 feet long, 7 feet wide, and 5 feet tall. Confirm the equipment and truck access for your property before scheduling." },
      { question: "How do roofing and other dense materials affect the rental?", answer: "Dense debris may reach an included weight allowance before a container appears full. Describe the material to ProSite and confirm restrictions and applicable charges before loading." },
    ],
  },
  "30-yard": {
    slug: "30-yard", label: "30 Yard Dumpster",
    description: "Discuss a 30-yard dumpster for larger cleanouts, major renovations, and contractor-led construction work. Pricing, equipment details, and availability are confirmed by request.",
    dimensions: null, image: null,
    uses: ["Larger property cleanouts", "Major renovation projects", "Contractor-led construction work"],
    selection: "Describe the project duration, materials, approximate amount, site access, and expected swap needs. A larger container still requires review of material weight and restrictions. Confirm dimensions, included weight, rental terms, pricing, and availability directly with ProSite before scheduling.",
    faqs: [
      { question: "How do I get 30-yard pricing and rental terms?", answer: "Call, text, or request a quote with your address and project details. ProSite will confirm pricing, rental duration, included weight, equipment details, and availability for the request." },
      { question: "Are 30-yard dimensions and weight allowances listed here?", answer: "Those details are confirmed directly with ProSite before booking. No dimension or weight specification is assumed from the 15-yard or 20-yard equipment." },
      { question: "Can a contractor discuss recurring 30-yard service?", answer: "Provide the project location, duration, container needs, and expected swaps. ProSite will discuss a customized arrangement with scheduling and availability confirmed for the job." },
    ],
  },
};
export const equipmentOptions = Object.values(equipment);
export function equipmentPricing(slug: DumpsterSizeSlug) {
  return dumpsterPricing.find((price) => price.size === equipment[slug].label);
}
export function dimensionLabel(item: Equipment) {
  return item.dimensions ? `${item.dimensions.length} ft long × ${item.dimensions.width} ft wide × ${item.dimensions.height} ft tall` : "Confirm dimensions with ProSite";
}
