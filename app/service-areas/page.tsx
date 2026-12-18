import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ServiceAreaCard } from "@/components/service-area-card";
import { approvedAreaServed, countyMarkets, coverageDescription, getCountyCommunities, getServiceArea } from "@/lib/service-areas";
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
      <nav aria-label="Service areas by county" className="border-b border-brand-sand bg-white">
        <ul className="container-shell grid gap-3 py-6 sm:grid-cols-3">
          {countyMarkets.map((county) => (
            <li key={county.slug} className="rounded-md border border-brand-sand bg-brand-mist px-5 py-4 text-center text-sm font-semibold uppercase tracking-[0.16em] text-brand-navy">
              <Link href={`#${county.slug}`} className="underline">{county.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      {countyMarkets.map((county) => (
        <section key={county.slug} id={county.slug} className="section-space scroll-mt-24">
          <div className="container-shell">
            <SectionHeading eyebrow="Local rental information" title={`${county.label} dumpster rental coverage`} description="Explore the county hub and local project guides, then confirm delivery availability for your specific address and preferred dates." />
            <p className="mt-5 text-sm font-semibold text-brand-navy">
              <Link href={getServiceArea(county.slug).href} className="underline">Explore the {county.label} rental hub</Link>
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {getCountyCommunities(county.slug).filter((market) => "page" in market).map((market) => (
                <ServiceAreaCard key={market.slug} area={getServiceArea(market.slug)} />
              ))}
            </div>
            {county.slug === "walton-county-fl" ? (
              <p className="mt-6 text-sm leading-7 text-brand-ink/80">
                Planning a project in Inlet Beach or Rosemary Beach? Explore <Link href="/service-areas/30a-fl" className="font-semibold underline">rental guidance along Scenic Highway 30A</Link> and the <Link href="/service-areas/walton-county-fl" className="font-semibold underline">Walton County hub</Link>. Availability is confirmed for the project address.
              </p>
            ) : null}
          </div>
        </section>
      ))}
    </>
  );
}
