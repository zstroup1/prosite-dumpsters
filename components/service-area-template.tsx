import Link from "next/link";

import type { ServiceArea } from "@/data/site";
import { getLocalServiceContent } from "@/data/local-service-content";
import { getCountyCommunities, serviceMarkets } from "@/lib/service-areas";

import { LocalServiceLanding } from "./local-service-landing";
import { SectionHeading } from "./section-heading";

type ServiceAreaTemplateProps = {
  area: ServiceArea;
};

export function ServiceAreaTemplate({ area }: ServiceAreaTemplateProps) {
  const content = getLocalServiceContent(area.slug);
  const communities = serviceMarkets[area.slug].kind === "county" ? getCountyCommunities(area.slug) : [];

  return (
    <LocalServiceLanding area={area} faqs={content.faqs}>
      {communities.length > 0 ? (
        <section className="section-space">
          <div className="container-shell">
            <SectionHeading eyebrow="Community rental information" title={`Explore ${area.label} service areas`} description="Find local rental guidance below. For another address in the county, contact ProSite to discuss delivery availability and site access." />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {communities.map((market) => (
                <li key={market.slug} className="card-surface px-5 py-4 text-sm font-semibold text-brand-navy">
                  {"page" in market ? <Link href={`/service-areas/${market.slug}`} className="underline">Dumpster rentals in {market.label}</Link> : market.label}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      {content.sections.map((section, index) => (
        <section key={section.title} className={`section-space${index % 2 === 1 ? " bg-brand-mist" : ""}`}>
          <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionHeading eyebrow={section.eyebrow} title={section.title} />
            <div>
              <div className="space-y-5 text-base leading-8 text-brand-ink/80">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <ul className="mt-6 space-y-3 text-sm font-semibold text-brand-navy">
                {section.links.map((link) => <li key={link.href}><Link href={link.href} className="underline hover:text-brand-ink">{link.label}</Link></li>)}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </LocalServiceLanding>
  );
}
