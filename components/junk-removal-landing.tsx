import Link from "next/link";

import { junkRemovalCategories, junkRemovalReview, junkRemovalPages, localJunkRemovalPages, type JunkRemovalPageKey } from "@/data/junk-removal";
import { junkRemovalQuoteHref, junkRemovalSmsHref } from "@/lib/junk-removal";
import { buildAreaServed, getServiceArea } from "@/lib/service-areas";
import { buildServiceJsonLd } from "@/lib/seo";
import { siteConfig, telHref } from "@/lib/site";

import { Breadcrumbs } from "./breadcrumbs";
import { ButtonLink } from "./button-link";
import { FAQ } from "./faq";
import { JsonLd } from "./json-ld";
import { PageHero } from "./page-hero";
import { SectionHeading } from "./section-heading";

export function JunkRemovalLanding({ pageKey }: { pageKey: JunkRemovalPageKey }) {
  const page = junkRemovalPages[pageKey];
  const isOverview = pageKey === "overview";
  const county = junkRemovalPages["walton-county-fl"];
  return (
    <>
      <JsonLd data={buildServiceJsonLd("Junk Removal", page.description, buildAreaServed(page.areaSlugs), page.path)} />
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Junk Removal", href: "/junk-removal" },
        ...(!isOverview && pageKey !== "walton-county-fl" ? [{ label: county.label, href: county.path }] : []),
        ...(!isOverview ? [{ label: page.label, href: page.path }] : []),
      ]} />
      <PageHero eyebrow="Professional loading and hauling" title={page.h1} description={page.description} />
      <div className="container-shell flex flex-col gap-3 py-6 sm:flex-row sm:flex-wrap">
        <ButtonLink href={junkRemovalSmsHref()}>Text About Junk Removal</ButtonLink>
        <ButtonLink href={telHref()} variant="secondary">Call {siteConfig.phoneDisplay}</ButtonLink>
        <ButtonLink href={junkRemovalQuoteHref} variant="secondary">Request a Junk Removal Quote</ButtonLink>
      </div>
      {isOverview ? (
        <section className="section-space bg-brand-mist">
          <div className="container-shell">
            <SectionHeading eyebrow="Junk removal and debris hauling" title="Flexible services for homes, properties, jobsites, and businesses" description="Interior and exterior cleanup services are tailored to the individual project. Describe the materials and access so we can evaluate the work and provide a quote." />
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {junkRemovalCategories.map((category) => (
                <li key={category.label} className="card-surface p-6">
                  <h3 className="text-lg font-semibold text-brand-navy">{category.label}</h3>
                  <p className="mt-3 text-sm leading-7 text-brand-ink/80">{category.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      {page.sections.map((section, index) => (
        <section key={section.title} className={`section-space${index % 2 === 1 ? " bg-brand-mist" : ""}`}>
          <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionHeading eyebrow={isOverview ? "Your cleanup options" : `${page.label} cleanup planning`} title={section.title} />
            <div className="space-y-5 text-base leading-8 text-brand-ink/80">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
        </section>
      ))}
      <section className="section-space bg-brand-mist">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading eyebrow="Your property and project" title={junkRemovalReview.title} />
          <div className="space-y-5 text-base leading-8 text-brand-ink/80">
            {junkRemovalReview.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>
      {isOverview ? (
        <section className="section-space bg-brand-mist">
          <div className="container-shell">
            <SectionHeading eyebrow="How it works" title="From your inquiry to approved removal" description="Junk removal is quoted for your request. Materials, loading requirements, price, and availability are confirmed before scheduling." />
            <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["1. Contact ProSite", "Call, text, or use the quote form and select Junk Removal."],
                ["2. Describe the materials", "Provide the materials, location, and access details. Text photos of the items and where they are located to help us evaluate the job before scheduling."],
                ["3. Review your quote", "ProSite reviews the request and provides customized pricing for the approved work."],
                ["4. Confirm scheduling", "Service is scheduled based on availability after the quote and scope are agreed."],
                ["5. Loading and hauling", "The approved materials are loaded and hauled away as arranged."],
              ].map(([title, description]) => <li key={title} className="card-surface p-6"><h3 className="font-semibold text-brand-navy">{title}</h3><p className="mt-3 text-sm leading-7 text-brand-ink/80">{description}</p></li>)}
            </ol>
          </div>
        </section>
      ) : null}
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading eyebrow="Local service information" title="Explore junk removal and dumpster rental options" description="Find local planning information, then confirm the scope and availability for your address." />
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {localJunkRemovalPages.filter((item) => item.path !== page.path).map((item) => <li key={item.path}><Link href={item.path} className="block rounded-md border border-brand-sand px-4 py-3 text-sm font-semibold text-brand-navy underline">Junk removal in {item.label}</Link></li>)}
            {!isOverview ? <li><Link href="/junk-removal" className="block rounded-md border border-brand-sand px-4 py-3 text-sm font-semibold text-brand-navy underline">Junk removal process and quote information</Link></li> : null}
            {"rentalAreaSlug" in page ? <li><Link href={getServiceArea(page.rentalAreaSlug).href} className="block rounded-md border border-brand-sand px-4 py-3 text-sm font-semibold text-brand-navy underline">Dumpster rental options in {page.label}</Link></li> : <li><Link href="/service-areas" className="block rounded-md border border-brand-sand px-4 py-3 text-sm font-semibold text-brand-navy underline">Northwest Florida dumpster rental service areas</Link></li>}
          </ul>
          <p className="mt-6 text-base leading-8 text-brand-ink/80">Need a container to load yourself? Explore <Link href="/residential-dumpster-rental" className="font-semibold underline">residential dumpster rentals</Link>, <Link href="/construction-dumpster-rental" className="font-semibold underline">construction dumpster rentals</Link>, and <Link href="/dumpster-rentals/contractors-developers" className="font-semibold underline">contractor rental coordination</Link>. For loading and hauling, <Link href={junkRemovalQuoteHref} className="font-semibold underline">request a junk removal quote</Link>.</p>
        </div>
      </section>
      <section className="section-space bg-brand-mist">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="Before requesting service" title={isOverview ? "Junk removal questions" : `${page.label} junk removal questions`} description="Describe the materials and ask about the work before making plans around a removal date." />
          <FAQ items={page.faqs} />
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell rounded-md bg-brand-navy px-6 py-10 text-white sm:px-10">
          <h2 className="font-heading text-4xl uppercase tracking-[0.05em]">Tell us what you need removed</h2>
          <p className="mt-4 max-w-3xl leading-8 text-white/85">Send the material description, service address, and access details. Please text photos of the items and their location so ProSite can evaluate the job, provide an individual quote, and confirm availability.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={junkRemovalSmsHref()}>Text ProSite</ButtonLink>
            <ButtonLink href={telHref()} variant="ghost">Call ProSite</ButtonLink>
            <ButtonLink href={junkRemovalQuoteHref} variant="ghost">Request a Quote</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
