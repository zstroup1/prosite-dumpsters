import { CustomerReviews } from "@/components/customer-reviews";
import { ProjectShowcase } from "@/components/project-showcase";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { junkRemovalQuoteHref } from "@/lib/junk-removal";
import { CTASection } from "@/components/cta-section";
import { DumpsterPricingCards } from "@/components/dumpster-pricing-cards";
import { FAQ } from "@/components/faq";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { JsonLd } from "@/components/json-ld";
import { QuoteForm } from "@/components/quote-form";
import { SectionHeading } from "@/components/section-heading";
import { ServiceAreaCard } from "@/components/service-area-card";
import { ServiceCard } from "@/components/service-card";
import {
  audiences,
  faqs,
  projectTypes,
  valueProps,
  whyProsite,
} from "@/data/site";
import { approvedAreaServed, coverageDescription, featuredServiceAreas } from "@/lib/service-areas";
import { buildMetadata, buildServiceJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Dumpster Rentals in Walton County & Northwest Florida | ProSite Dumpsters",
  description:
    "ProSite Dumpsters provides roll-off dumpster rentals for homeowners, contractors, and builders in Freeport, Santa Rosa Beach, Walton County, and surrounding Northwest Florida communities. Call or text 850-990-DUMP.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={buildServiceJsonLd(
          "Dumpster Rental",
          "Roll-off dumpster rentals for residential, construction, and commercial projects across Florida's Emerald Coast.",
          approvedAreaServed,
        )}
      />
      <Hero />
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="How easy it is"
            title="Dumpster Rental Made Simple"
            description="No complicated booking process. Send us a text and we&apos;ll take it from there."
            align="center"
          />
          <div className="mt-10">
            <HowItWorks />
          </div>
        </div>
      </section>
      <section className="section-space bg-brand-mist">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Why crews and homeowners choose ProSite"
            title="Professional dumpster service, made easy"
            description="Dependable roll-off dumpster rental for projects across the Emerald Coast."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {valueProps.map((item) => (
              <ServiceCard key={item.title} title={item.title} description={item.description} />
            ))}
          </div>
        </div>
      </section>
      <section className="section-space bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Dumpster sizes"
            title="Dumpster Rental Pricing"
            description="Straightforward rates for 15-yard and 20-yard dumpster rentals. Text us to schedule your delivery."
          />
          <div className="mt-10">
            <DumpsterPricingCards />
          </div>
          <p className="mt-6 text-sm leading-7 text-brand-ink/80">Not sure which container fits? <Link href="/dumpster-rentals/size-guide" className="font-semibold text-brand-navy underline">Compare sizes, dimensions, and rental options in our dumpster size guide.</Link></p>
        </div>
      </section>
      <section className="section-space bg-brand-mist">
        <div className="container-shell grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Who we serve"
              title="Support for homes, jobsites, and business properties"
              description="Rent a dumpster for your home, jobsite, rental property, or business. Share your project details so we can coordinate the right rental."
            />
            <p className="mt-5 text-sm leading-7 text-brand-ink/80">
              Explore <Link href="/residential-dumpster-rental" className="font-semibold underline">residential dumpster rentals</Link>,{" "}
              <Link href="/construction-dumpster-rental" className="font-semibold underline">construction dumpster rentals</Link>, and{" "}
              <Link href="/commercial-dumpster-rental" className="font-semibold underline">commercial dumpster rentals</Link> for your next project.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {audiences.map((audience) => (
                <ServiceCard key={audience} title={audience} />
              ))}
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Project types"
              title="Common reasons to rent a dumpster"
              description="Plan debris removal for cleanouts, renovations, roofing, and construction. Tell us what you need to dispose of so we can discuss material restrictions before delivery."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {projectTypes.map((project) => (
                <div key={project} className="card-surface px-5 py-4 text-sm font-semibold text-brand-navy">
                  {project}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section-space bg-brand-mist">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading eyebrow="Another way to clear the space" title="Need help loading and hauling?" description="Choose a dumpster rental to load materials yourself, or request a junk removal quote for loading and hauling approved unwanted materials." />
          <div>
            <p className="text-base leading-8 text-brand-ink/80">Professional interior and exterior junk removal for homes, vacation rentals, contractors, and businesses. Text photos of the items and their location so ProSite can evaluate the work and provide an individual quote before scheduling.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/junk-removal">Explore Junk Removal</ButtonLink>
              <ButtonLink href={junkRemovalQuoteHref} variant="secondary">Request a Removal Quote</ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Serving Florida's Emerald Coast"
            title="Dumpster rentals in Walton County and Northwest Florida"
            description={coverageDescription}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {featuredServiceAreas.map((area) => (
              <ServiceAreaCard key={area.href} area={area} />
            ))}
          </div>
        </div>
      </section>
      <section className="section-space bg-brand-mist">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeading
              eyebrow="Why ProSite Dumpsters"
              title="Reliability and local knowledge first"
              description="Coordinate your dumpster size, rental period, delivery location, and pickup with ProSite. Call, text, or request a quote to discuss your project."
            />
            <div className="mt-8 space-y-4">
              {whyProsite.map((item) => (
                <div key={item} className="card-surface flex gap-4 p-5 text-sm leading-7 text-brand-ink/80">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-brand-green" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>
      <ProjectShowcase />
      <CustomerReviews />
      <CTASection />
      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="Answers clients usually need before booking"
            description="Compare dumpster sizes, rental periods, placement considerations, and service coverage before requesting your rental."
          />
          <FAQ items={faqs} />
        </div>
      </section>
    </>
  );
}
