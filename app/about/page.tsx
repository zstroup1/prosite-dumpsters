import Link from "next/link";
import { BusinessAddress } from "@/components/business-address";
import { CustomerReviews } from "@/components/customer-reviews";
import { PageHero } from "@/components/page-hero";
import { ProjectShowcase } from "@/components/project-showcase";
import { RentalContactOptions } from "@/components/rental-contact-options";
import { SectionHeading } from "@/components/section-heading";
import { coverageDescription } from "@/lib/service-areas";
import { buildMetadata } from "@/lib/seo";
import { junkRemovalQuoteHref } from "@/lib/junk-removal";

export const metadata = buildMetadata({ title: "About ProSite Dumpsters | Dumpster Rentals & Junk Removal", description: "Learn about ProSite dumpster rentals and professional junk removal for homeowners, contractors, property managers, and businesses in Northwest Florida.", path: "/about" });
export default function AboutPage() {
  return <>
    <PageHero eyebrow="About ProSite Dumpsters" title="Local service. Clear coordination." description="ProSite Dumpsters provides roll-off dumpster rentals and professional junk removal for residential properties, vacation rentals, contractors, and businesses in Northwest Florida." />
    <RentalContactOptions />
    <section className="section-space"><div className="container-shell grid gap-10 lg:grid-cols-2">
      <div><SectionHeading eyebrow="Choose your service" title="Containers to load yourself, or help loading and hauling" description="Rent a 15-yard, 20-yard, or 30-yard dumpster for a project, or request an individual junk removal quote for interior or exterior cleanup." /><p className="mt-5 text-base leading-8 text-brand-ink/80">Tell us the location, materials, timing, and whether you need loading assistance. We will discuss the rental or removal options and confirm the quote, scope, and availability before scheduling.</p><p className="mt-5 text-sm leading-7"><Link href="/dumpster-rentals/size-guide" className="font-semibold underline">Compare dumpster sizes</Link> or explore <Link href="/junk-removal" className="font-semibold underline">approved junk removal services</Link>.</p></div>
      <div><SectionHeading eyebrow="Northwest Florida coverage" title="Freeport, Santa Rosa Beach, and surrounding communities" description={coverageDescription} /><p className="mt-5 text-base leading-8 text-brand-ink/80">Use the <Link href="/service-areas" className="font-semibold underline">service-area directory</Link> to find county and city information. Every job is coordinated for its actual address, access conditions, and service needs.</p><div className="mt-6 card-surface p-6"><p className="mb-3 text-sm font-semibold text-brand-navy">ProSite Dumpsters</p><BusinessAddress /></div></div>
    </div></section>
    <section className="section-space bg-brand-mist"><div className="container-shell grid gap-10 lg:grid-cols-2">
      <SectionHeading eyebrow="Homeowners and project teams" title="Straightforward communication from inquiry to pickup" description="For a rental, discuss the container, rental period, placement, and pickup or swap needs. For junk removal, describe the items and access conditions and text photos to help us evaluate the work." />
      <div className="space-y-5 text-base leading-8 text-brand-ink/80"><p>Homeowners can start with a brief quote request, even when the size or preferred date is not decided. Contractors, developers, and property managers can share expected duration, container needs, and recurring work for a customized discussion.</p><p>Junk removal jobs are individually evaluated for material type, size, weight, accessibility, labor, and property considerations. Difficult access or specialized requirements need additional review and approval.</p><p><Link href="/dumpster-rentals/contractors-developers" className="font-semibold underline">Discuss ongoing contractor rentals</Link> or <Link href={junkRemovalQuoteHref} className="font-semibold underline">request a junk removal quote</Link>.</p></div>
    </div></section>
    <ProjectShowcase /><CustomerReviews />
  </>;
}
