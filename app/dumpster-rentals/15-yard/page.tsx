import { equipment } from "@/data/equipment";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EquipmentDetails } from "@/components/equipment-details";
import { RentalContactOptions } from "@/components/rental-contact-options";
import { JsonLd } from "@/components/json-ld";
import { approvedAreaServed } from "@/lib/service-areas";
import { buildServiceJsonLd } from "@/lib/seo";
import { RentalServiceLinks } from "@/components/rental-service-links";
import { DumpsterPricingCards } from "@/components/dumpster-pricing-cards";
import { DumpsterPageHero } from "@/components/dumpster-page-hero";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "15 Yard Dumpster Rental | ProSite Dumpsters",
  description:
    "View 15-yard dumpster rental pricing for cleanouts and projects across Florida's Emerald Coast.",
  path: "/dumpster-rentals/15-yard",
});

const item = equipment["15-yard"];

export default function FifteenYardDumpsterPage() {
  return (
    <>
      <JsonLd data={buildServiceJsonLd("15 Yard Dumpster Rental", "15-yard dumpster rental coordination for Northwest Florida projects.", approvedAreaServed, "/dumpster-rentals/15-yard")} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Dumpster Rentals", href: "/dumpster-rentals" }, { label: "15 Yard", href: "/dumpster-rentals/15-yard" }]} />
      <DumpsterPageHero
        eyebrow="Dumpster rental"
        title="15 Yard Dumpster Rental"
        description={item.description}
        imageSrc={item.image!}
        imageAlt="ProSite 15 yard dumpster with dimensions"
      />
      <RentalContactOptions />
      <section className="py-10 sm:py-12 lg:py-14">
        <div className="container-shell">
          <div>
            <h2 className="font-heading text-3xl uppercase tracking-[0.05em] text-brand-navy sm:text-4xl">
              Rental Options
            </h2>
            <p className="mt-2 text-sm leading-7 text-brand-ink/80 sm:text-base">
              Choose the rental period that fits your project.
            </p>
          </div>
          <div className="mt-6">
            <DumpsterPricingCards sizes={["15 Yard Dumpster"]} showGroupHeading={false} />
          </div>
        </div>
      </section>
      <EquipmentDetails slug="15-yard" />
      <RentalServiceLinks currentPath="/dumpster-rentals/15-yard" />
    </>
  );
}
