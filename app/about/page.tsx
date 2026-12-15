import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { whyProsite } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About ProSite Dumpsters | Emerald Coast Dumpster Rental",
  description:
    "Learn about ProSite Dumpsters and the local, dependable service approach behind its Emerald Coast dumpster rentals.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ProSite Dumpsters"
        title="Local focus. Dependable service."
        description="ProSite Dumpsters provides roll-off dumpster rentals for homeowners, contractors, property managers, and businesses throughout Walton, Okaloosa, and Bay counties, subject to delivery availability."
      />
      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Your project, your rental"
            title="Straightforward dumpster coordination"
            description="Choose from 15-yard, 20-yard, and 30-yard dumpster options. Call or text with your location, debris type, and preferred rental period to discuss pricing and delivery."
          />
          <div className="space-y-4">
            {whyProsite.map((item) => (
              <div key={item} className="card-surface flex gap-4 p-5 text-sm leading-7 text-brand-ink/80">
                <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-brand-green" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
