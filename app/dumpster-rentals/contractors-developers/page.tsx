import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { RentalContactOptions } from "@/components/rental-contact-options";
import { approvedAreaServed } from "@/lib/service-areas";
import { buildServiceJsonLd } from "@/lib/seo";
import { RentalServiceLinks } from "@/components/rental-service-links";
import { ButtonLink } from "@/components/button-link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { smsHref, telHref } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Dumpster Solutions for Contractors & Developers | ProSite Dumpsters",
  description:
    "Coordinate ongoing dumpster service, recurring rentals, and project-specific pricing with ProSite Dumpsters across the Emerald Coast.",
  path: "/dumpster-rentals/contractors-developers",
});

const benefits = [
  "Customized quotes based on project needs",
  "Recurring dumpster service",
  "Multiple container coordination",
  "Swap scheduling coordinated around the project",
  "Flexible delivery and pickup coordination",
  "Support for longer-term projects",
  "One point of contact for ongoing jobs",
];

const projectDetails = [
  "Project location",
  "Expected project duration",
  "Dumpster size needed",
  "Estimated number of containers",
  "Expected swap frequency",
  "Preferred delivery schedule",
];

export default function ContractorsDevelopersPage() {
  return (
    <>
      <JsonLd data={buildServiceJsonLd("Contractor and Developer Dumpster Rentals", "Dumpster rental coordination for builders, contractors, developers, and property managers in Northwest Florida.", approvedAreaServed, "/dumpster-rentals/contractors-developers")} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Dumpster Rentals", href: "/dumpster-rentals" }, { label: "Contractors & Developers", href: "/dumpster-rentals/contractors-developers" }]} />
      <PageHero
        eyebrow="Ongoing project service"
        title="Dumpster Solutions for Contractors & Developers"
        description="Need dumpsters on an ongoing basis? ProSite works with contractors, developers, builders, and property managers to create flexible rental arrangements based on project volume, scheduling needs, and frequency of service."
      />
      <RentalContactOptions />
      <section className="section-space bg-brand-mist">
        <div className="container-shell">
          <SectionHeading eyebrow="Built around your work" title="Rental planning for builders, trades, and property teams" description="Home builders, general contractors, remodeling and roofing contractors, property managers, and developers can discuss dumpster needs for individual jobs or ongoing construction." />
          <div className="mt-8 grid gap-6 lg:grid-cols-2 text-base leading-8 text-brand-ink/80">
            <p>Describe the work phases, materials, jobsite address, anticipated duration, and container needs. Discuss preferred delivery, scheduled pickup, and swaps before putting the rental into the project schedule. Availability and the arrangement are confirmed for each site.</p>
            <p>For recurring work, explain the expected swap frequency and any changes in access as trades and deliveries move through the property. ProSite reviews the scope and provides a project-specific quote, with container availability and scheduling confirmed for each job.</p>
          </div>
          <p className="mt-6 text-base leading-8 text-brand-ink/80">Start with <Link href="/construction-dumpster-rental" className="font-semibold underline">construction rental information</Link> and the <Link href="/dumpster-rentals/size-guide" className="font-semibold underline">dumpster size guide</Link>. Coordinate locations through our <Link href="/service-areas/freeport-fl" className="font-semibold underline">Freeport</Link>, <Link href="/service-areas/santa-rosa-beach-fl" className="font-semibold underline">Santa Rosa Beach</Link>, and <Link href="/service-areas/walton-county-fl" className="font-semibold underline">Walton County</Link> rental pages, or the full <Link href="/service-areas" className="font-semibold underline">service-area directory</Link>.</p>
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <SectionHeading
              eyebrow="Built around the job"
              title="Coordinated dumpster service for active projects"
              description="Share ongoing project needs, recurring rentals, multiple container requests, or anticipated swaps so we can discuss a customized quote and confirm the arrangement."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit} className="card-surface flex items-start gap-3 p-4 text-sm font-semibold leading-6 text-brand-navy">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-green" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          <aside className="rounded-md bg-brand-mist p-6 sm:p-8">
            <p className="eyebrow">What to send us</p>
            <h2 className="mt-3 font-heading text-3xl uppercase tracking-[0.05em] text-brand-navy">
              Project information
            </h2>
            <p className="mt-4 text-sm leading-7 text-brand-ink/80">
              A few details help us coordinate the right service plan for your project.
            </p>
            <ul className="mt-6 space-y-3">
              {projectDetails.map((detail) => (
                <li key={detail} className="flex gap-3 text-sm font-semibold text-brand-navy">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-green" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
      <section className="section-space bg-brand-navy text-white">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-4xl">
            <p className="eyebrow">Custom pricing</p>
            <h2 className="mt-3 font-heading text-4xl uppercase tracking-[0.05em] sm:text-5xl">
              Need Ongoing Dumpster Service?
            </h2>
            <p className="mt-5 text-base leading-8 text-white/85">
              If your project requires consistent dumpster service, we&apos;ll work with you to build
              a rental plan around your schedule, container volume, and service frequency.
            </p>
            <p className="mt-4 text-sm font-semibold text-brand-green">
              Project-specific quotes are evaluated based on the confirmed scope and ongoing service needs.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <ButtonLink
              contractorInquiry
              href={smsHref("Hi ProSite, I'm interested in ongoing dumpster service for a project. Here's what we need: ")}
              className="min-h-12 whitespace-nowrap px-6 text-base"
            >
              Text Us About Your Project
            </ButtonLink>
            <ButtonLink href={telHref()} variant="ghost" className="min-h-12 whitespace-nowrap px-6 text-base">
              Call Us
            </ButtonLink>
            <ButtonLink contractorInquiry href="/contact#quote-form" variant="ghost" className="min-h-12 px-6 text-base">Request a Contractor Quote</ButtonLink>
          </div>
        </div>
      </section>
      <RentalServiceLinks currentPath="/dumpster-rentals/contractors-developers" />
    </>
  );
}
