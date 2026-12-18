import { Breadcrumbs } from "@/components/breadcrumbs";
import { EquipmentDetails } from "@/components/equipment-details";
import { RentalContactOptions } from "@/components/rental-contact-options";
import { JsonLd } from "@/components/json-ld";
import { approvedAreaServed } from "@/lib/service-areas";
import { buildServiceJsonLd } from "@/lib/seo";
import { RentalServiceLinks } from "@/components/rental-service-links";
import { ButtonLink } from "@/components/button-link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { smsHref } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "30 Yard Dumpster Rental | ProSite Dumpsters",
  description:
    "Coordinate a 30-yard dumpster rental for larger projects across Florida's Emerald Coast with ProSite Dumpsters.",
  path: "/dumpster-rentals/30-yard",
});

const projectUses = ["Large cleanouts", "Construction projects", "Contractor-led jobsites", "Major renovation debris"];

export default function ThirtyYardDumpsterPage() {
  return (
    <>
      <JsonLd data={buildServiceJsonLd("30 Yard Dumpster Rental", "30-yard dumpster rental coordination for Northwest Florida projects.", approvedAreaServed, "/dumpster-rentals/30-yard")} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Dumpster Rentals", href: "/dumpster-rentals" }, { label: "30 Yard", href: "/dumpster-rentals/30-yard" }]} />
      <PageHero
        eyebrow="Larger project rentals"
        title="30 Yard Dumpster"
        description="A larger dumpster option for coordinated cleanouts, construction work, and contractor-led projects across the Emerald Coast."
      />
      <RentalContactOptions />
      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="rounded-md border border-brand-sand bg-brand-navy p-8 text-white shadow-card">
            <h2 className="font-heading text-3xl uppercase">Plan the larger cleanup</h2>
            <p className="mt-5 leading-8">Send your location, materials, expected project duration, and access details. We will confirm the equipment, terms, quote, and availability for your request.</p>
          </div>
          <div>
            <SectionHeading
              eyebrow="Built for larger projects"
              title="Coordinate your rental with ProSite"
              description="30-yard dumpster pricing is available by request. Text ProSite and we&apos;ll help coordinate the right rental for your project."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {projectUses.map((use) => (
                <li key={use} className="rounded-md border border-brand-sand bg-white px-4 py-3 text-sm font-semibold text-brand-navy">
                  {use}
                </li>
              ))}
            </ul>
            <ButtonLink
              href={smsHref("Hi ProSite, I'd like to coordinate a 30-yard dumpster. My delivery address is: ")}
              className="mt-8 min-h-12 px-6 text-base"
            >
              Text Us About a 30 Yard Dumpster
            </ButtonLink>
          </div>
        </div>
      </section>
      <EquipmentDetails slug="30-yard" />
      <RentalServiceLinks currentPath="/dumpster-rentals/30-yard" />
    </>
  );
}
