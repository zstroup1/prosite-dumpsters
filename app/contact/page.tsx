import { BusinessAddress } from "@/components/business-address";
import { siteConfig, telHref } from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { QuoteForm } from "@/components/quote-form";
import { SectionHeading } from "@/components/section-heading";
import { approvedServiceMarkets, coverageDescription } from "@/lib/service-areas";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact ProSite Dumpsters | Get a Quote",
  description:
    "Request a dumpster rental or junk removal quote in Freeport, Santa Rosa Beach, and surrounding Walton, Okaloosa, and Bay county communities.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialService = params.service === "junk-removal" ? "Junk Removal" : "Dumpster Rental";
  return (
    <>
      <PageHero
        eyebrow="Contact and quote"
        title="Dumpster Rental and Junk Removal Quotes"
        description="Call or text about your project, or choose Dumpster Rental or Junk Removal in the quote form below. Availability and the service details are confirmed for your request."
      />
      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-6">
            <div className="card-surface space-y-3 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-navy">
                {siteConfig.businessName}
              </h2>
              <a href={telHref()} className="block text-sm font-semibold text-brand-navy hover:text-brand-navy hover:underline">
                {siteConfig.phoneDisplay}
              </a>
              <BusinessAddress />
            </div>
            <SectionHeading
              eyebrow="Service coverage"
              title="Walton, Okaloosa, and Bay counties"
              description={coverageDescription}
            />
            <div className="card-surface p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-navy">
                Service markets
              </p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-brand-ink/80">
                {approvedServiceMarkets.map((area) => (
                  <li key={area.slug} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-brand-green" />
                    <span>{area.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <QuoteForm key={initialService} initialService={initialService} />
        </div>
      </section>
    </>
  );
}
