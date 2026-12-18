import Link from "next/link";
import type { ReactNode } from "react";

import type { FAQItem } from "@/data/site";
import type { ServiceArea } from "@/lib/service-areas";
import { buildAreaServed, getServiceArea } from "@/lib/service-areas";
import { buildServiceJsonLd } from "@/lib/seo";
import { siteConfig, smsHref, telHref } from "@/lib/site";

import { AdditionalFees } from "./additional-fees";
import { Breadcrumbs } from "./breadcrumbs";
import { ButtonLink } from "./button-link";
import { DumpsterPricingCards } from "./dumpster-pricing-cards";
import { FAQ } from "./faq";
import { JsonLd } from "./json-ld";
import { PageHero } from "./page-hero";
import { RentalServiceLinks } from "./rental-service-links";
import { SectionHeading } from "./section-heading";

export function LocalServiceLanding({ area, children, faqs }: {
  area: ServiceArea;
  children: ReactNode;
  faqs: FAQItem[];
}) {
  return (
    <>
      <JsonLd data={buildServiceJsonLd(area.title, area.description, buildAreaServed([area.slug]), area.href)} />
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Service Areas", href: "/service-areas" },
        ...(area.countySlug ? [{ label: getServiceArea(area.countySlug).label, href: getServiceArea(area.countySlug).href }] : []),
        { label: area.label, href: area.href },
      ]} />
      <PageHero eyebrow="Local dumpster rentals" title={area.title} description={area.description} />
      <div className="container-shell flex flex-col gap-3 py-6 sm:flex-row sm:flex-wrap">
        <ButtonLink href={smsHref()}>Text to Schedule</ButtonLink>
        <ButtonLink href={telHref()} variant="secondary">Call {siteConfig.phoneDisplay}</ButtonLink>
        <ButtonLink href={siteConfig.quoteAnchor} variant="secondary">Request a Dumpster Quote</ButtonLink>
      </div>
      {area.countySlug ? (
        <p className="container-shell pb-6 text-sm leading-7 text-brand-ink/80">
          Explore <Link href={getServiceArea(area.countySlug).href} className="font-semibold underline">dumpster rental coverage in {getServiceArea(area.countySlug).label}</Link> for other project locations. Availability is confirmed for each address.
        </p>
      ) : null}
      {children}
      <section className="section-space bg-brand-mist">
        <div className="container-shell">
          <SectionHeading eyebrow="Rental pricing and terms" title="Compare 15-yard and 20-yard rentals" description="Review current rental rates, included weight, additional days, and swap pricing below. Contact ProSite for 30-yard pricing and to confirm availability for your address." />
          <div className="mt-10"><DumpsterPricingCards /></div>
        </div>
      </section>
      <AdditionalFees />
      <RentalServiceLinks currentPath={area.href} />
      <section className="section-space bg-brand-mist">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="Before you book" title={`${area.label} dumpster rental questions`} description="Call, text, or request a quote if you need help matching the rental to your project." />
          <FAQ items={faqs} />
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell rounded-md bg-brand-navy px-6 py-10 text-white sm:px-10">
          <h2 className="font-heading text-4xl uppercase tracking-[0.05em]">Plan your dumpster rental in {area.label}</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/85">Send your project address, debris type, and preferred dates. We will discuss availability, rental options, and delivery and pickup coordination.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={smsHref()}>Text ProSite</ButtonLink>
            <ButtonLink href={telHref()} variant="ghost">Call ProSite</ButtonLink>
            <ButtonLink href={siteConfig.quoteAnchor} variant="ghost">Request a Quote</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
