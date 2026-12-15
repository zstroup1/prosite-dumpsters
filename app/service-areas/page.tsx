import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ServiceAreaCard } from "@/components/service-area-card";
import { serviceAreas } from "@/data/site";
import { approvedAreaServed, approvedServiceMarkets, countyMarkets, coverageDescription } from "@/lib/service-areas";
import { buildMetadata, buildServiceJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Dumpster Rental Service Areas in Northwest Florida | ProSite Dumpsters",
  description: "Explore dumpster rental coverage in Freeport, Santa Rosa Beach, and Walton, Okaloosa, and Bay counties. Contact ProSite to confirm delivery availability.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd data={buildServiceJsonLd("Northwest Florida Dumpster Rental Service Area", coverageDescription, approvedAreaServed, "/service-areas")} />
      <PageHero eyebrow="Service area" title="Dumpster Rentals Across Northwest Florida" description={coverageDescription} />
      <section className="border-b border-brand-sand bg-white">
        <div className="container-shell grid gap-3 py-6 sm:grid-cols-3">
          {countyMarkets.map((county) => (
            <div key={county.slug} className="rounded-md border border-brand-sand bg-brand-mist px-5 py-4 text-center text-sm font-semibold uppercase tracking-[0.16em] text-brand-navy">
              {"page" in county ? <Link href={`/service-areas/${county.slug}`} className="underline">{county.label}</Link> : county.label}
            </div>
          ))}
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading eyebrow="Local rental information" title="Explore our service areas" description="Start with Freeport, Santa Rosa Beach, or our Walton County hub, and explore rental information for other Northwest Florida communities." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {serviceAreas.map((area) => <ServiceAreaCard key={area.href} area={area} />)}
          </div>
          <h2 className="mt-10 font-heading text-3xl uppercase tracking-[0.05em] text-brand-navy">Cities and communities we serve</h2>
          <p className="mt-4 text-sm leading-7 text-brand-ink/80">Share your project address and preferred dates so we can confirm delivery availability and discuss site access.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {approvedServiceMarkets.filter((market) => market.kind !== "county").map((market) => (
              <li key={market.slug} className="text-sm text-brand-navy">
                {"page" in market ? <Link href={`/service-areas/${market.slug}`} className="font-semibold underline">{market.label}</Link> : market.label}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
