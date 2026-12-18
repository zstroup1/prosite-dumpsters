import Link from "next/link";
import { equipment, equipmentPricing, dimensionLabel, type DumpsterSizeSlug } from "@/data/equipment";
import { additionalRentalDayRate, includedTonnageNotice } from "@/data/site";
import { SectionHeading } from "./section-heading";
import { FAQ } from "./faq";

export function EquipmentDetails({ slug }: { slug: DumpsterSizeSlug }) {
  const item = equipment[slug];
  const pricing = equipmentPricing(slug);
  return <>
    <section className="section-space bg-brand-mist">
      <div className="container-shell grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Project fit" title={`Choosing a ${item.label.toLowerCase()}`} description={item.selection} />
          <ul className="mt-6 space-y-3 text-sm leading-7 text-brand-ink/80">{item.uses.map((use) => <li key={use} className="card-surface px-4 py-3">{use}</li>)}</ul>
          <p className="mt-5 text-sm leading-7">Compare all options in the <Link href="/dumpster-rentals/size-guide" className="font-semibold underline">dumpster size guide</Link>. If you need loading assistance, explore <Link href="/junk-removal" className="font-semibold underline">junk removal and debris hauling</Link>.</p>
        </div>
        <div className="card-surface p-6">
          <h2 className="font-heading text-3xl uppercase text-brand-navy">Equipment and rental details</h2>
          <dl className="mt-5 space-y-4 text-sm leading-7">
            <div><dt className="font-semibold">Dimensions</dt><dd>{dimensionLabel(item)}</dd></div>
            <div><dt className="font-semibold">Included weight</dt><dd>{pricing?.includedTonnage ?? "Confirm the allowance with your 30-yard quote"}</dd></div>
            <div><dt className="font-semibold">Rental periods</dt><dd>{pricing ? pricing.durations.map((duration) => duration.label).join(" or ") : "Confirm the rental period with ProSite"}</dd></div>
            <div><dt className="font-semibold">Additional days</dt><dd>{additionalRentalDayRate}</dd></div>
          </dl>
          {item.dimensions ? <p className="mt-5 text-xs leading-6 text-brand-ink/70">{item.dimensions.source} Confirm the equipment and site clearance before scheduling.</p> : null}
          <p className="mt-5 text-sm leading-7 text-brand-ink/80">{includedTonnageNotice}</p>
        </div>
      </div>
    </section>
    <section className="section-space">
      <div className="container-shell grid gap-10 lg:grid-cols-2">
        <SectionHeading eyebrow="Before delivery" title="Plan for the truck as well as the container" description="Share the proposed placement area, surface conditions, overhead obstructions, gate access, and space needed for other vehicles or work. Container dimensions alone do not establish safe truck clearance." />
        <div className="space-y-5 text-base leading-8 text-brand-ink/80"><p>Discuss property restrictions and placement instructions before scheduling. Keep the route clear for delivery, pickup, and any swaps, and tell ProSite if the site or work schedule changes.</p><p>For dense or mixed materials, confirm restrictions and included weight before loading. The listed included tonnage is a rental allowance, not a published structural weight capacity. Explore <Link href="/construction-dumpster-rental" className="font-semibold underline">construction rentals</Link> or <Link href="/residential-dumpster-rental" className="font-semibold underline">residential rentals</Link> for your project.</p></div>
      </div>
    </section>
    <section className="section-space bg-brand-mist"><div className="container-shell grid gap-10 lg:grid-cols-2"><SectionHeading eyebrow="Rental questions" title={`${item.label} FAQs`} /><FAQ items={item.faqs} /></div></section>
  </>;
}
