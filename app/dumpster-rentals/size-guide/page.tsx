import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FAQ } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { RentalContactOptions } from "@/components/rental-contact-options";
import { RentalServiceLinks } from "@/components/rental-service-links";
import { SectionHeading } from "@/components/section-heading";
import { equipmentOptions, equipmentPricing, dimensionLabel } from "@/data/equipment";
import { includedTonnageNotice } from "@/data/site";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Dumpster Size Guide | Choose the Right Dumpster | ProSite Dumpsters", description: "Compare ProSite 15-yard, 20-yard, and 30-yard dumpster options, existing rental rates, dimensions, weight allowances, and placement considerations.", path: "/dumpster-rentals/size-guide" });
const faqs = [
  { question: "What if I do not know which dumpster size to request?", answer: "Choose Not Sure in the quote form, or call or text with your materials and project location. Describe the work and placement area so ProSite can discuss the options without requiring an exact volume estimate." },
  { question: "Will bulky items and dense debris need the same size?", answer: "Not necessarily. Bulky items affect usable space, while dense debris may reach an included weight allowance before the container looks full. Confirm materials, restrictions, and the appropriate rental with ProSite." },
  { question: "How much space should I leave for delivery?", answer: "The container footprint is only part of the access question. Share gates, overhead obstructions, surface conditions, and the placement location so truck access and working clearance can be discussed. No fixed truck-clearance dimension is assumed here." },
  { question: "How do I choose a rental period?", answer: "Consider when loading starts and ends, any staged construction work, and anticipated swaps. Compare the existing 15-yard and 20-yard rental options and ask about the terms for a 30-yard rental. Confirm availability and pickup arrangements before scheduling." },
];
export default function SizeGuidePage() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: "What Size Dumpster Do I Need?", description: metadata.description, url: absoluteUrl("/dumpster-rentals/size-guide") }} />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Dumpster Rentals", href: "/dumpster-rentals" }, { label: "Size Guide", href: "/dumpster-rentals/size-guide" }]} />
    <PageHero eyebrow="Compare rental options" title="What Size Dumpster Do I Need?" description="Start with the materials, loading period, and placement area. Compare the options below, then confirm the equipment and rental details with ProSite." />
    <RentalContactOptions />
    <section className="section-space"><div className="container-shell">
      <SectionHeading eyebrow="Side-by-side comparison" title="Available dumpster sizes" description="Dimensions below are transcribed from the existing ProSite equipment illustrations. Confirm the actual equipment and site fit before booking. No 30-yard dimensions or included weight are assumed." />
      <div className="mt-8 grid gap-6 lg:grid-cols-3">{equipmentOptions.map((item) => {
        const price = equipmentPricing(item.slug);
        return <article key={item.slug} className="card-surface p-6">
          <h3 className="font-heading text-3xl uppercase text-brand-navy">{item.label}</h3>
          <dl className="mt-5 space-y-4 text-sm leading-7">
            <div><dt className="font-semibold">Dimensions</dt><dd>{dimensionLabel(item)}</dd></div>
            <div><dt className="font-semibold">Included weight</dt><dd>{price?.includedTonnage ?? "Confirm with ProSite"}</dd></div>
            <div><dt className="font-semibold">Rental pricing</dt><dd>{price ? <ul>{price.durations.map((duration) => <li key={duration.label}>{duration.label}: {duration.price}{duration.label === "Up to 30 Days" ? " initial drop" : ""}</li>)}<li>Additional swaps on the 30-day plan: {price.swapPrice} per swap</li></ul> : "Pricing and rental terms by request"}</dd></div>
          </dl>
          <ul className="mt-5 space-y-2 text-sm leading-6 text-brand-ink/80">{item.uses.map((use) => <li key={use}>{use}</li>)}</ul>
          <Link href={`/dumpster-rentals/${item.slug}`} className="mt-6 inline-block font-semibold text-brand-navy underline">View {item.label.toLowerCase()} details</Link>
        </article>;
      })}</div>
      <p className="mt-6 text-sm leading-7 text-brand-ink/80">{includedTonnageNotice} Additional swaps are part of the existing 30-day plan and do not start a new rental period.</p>
    </div></section>
    <section className="section-space bg-brand-mist"><div className="container-shell grid gap-10 lg:grid-cols-2">
      <SectionHeading eyebrow="Materials and access" title="Volume is only one part of the decision" description="Describe bulky items, dense materials, mixed loads, and the placement area. A nominal yard size does not establish how much of a specific debris type can be loaded safely or within the rental weight allowance." />
      <div className="space-y-5 text-base leading-8 text-brand-ink/80"><p>For ongoing work, think about loading phases, rental duration, and swap needs. Homeowners can explore <Link href="/residential-dumpster-rental" className="font-semibold underline">residential rentals</Link>; builders can review <Link href="/construction-dumpster-rental" className="font-semibold underline">construction rentals</Link> and <Link href="/dumpster-rentals/contractors-developers" className="font-semibold underline">contractor coordination</Link>.</p><p>If you need help loading and hauling rather than a container to load yourself, compare <Link href="/junk-removal" className="font-semibold underline">professional junk removal</Link>. For larger cleanups, discuss both options with ProSite before choosing.</p></div>
    </div></section>
    <section className="section-space"><div className="container-shell grid gap-10 lg:grid-cols-2"><SectionHeading eyebrow="Choosing a dumpster" title="Size guide questions" /><FAQ items={faqs} /></div></section>
    <RentalServiceLinks currentPath="/dumpster-rentals/size-guide" />
  </>;
}
