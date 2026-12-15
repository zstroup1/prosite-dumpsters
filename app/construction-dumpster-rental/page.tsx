import { JsonLd } from "@/components/json-ld";
import { ServicePageTemplate } from "@/components/service-page-template";
import { servicePageContent } from "@/data/site";
import { approvedAreaServed } from "@/lib/service-areas";
import { buildMetadata, buildServiceJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Construction Dumpster Rental Emerald Coast FL | ProSite Dumpsters",
  description:
    "Construction dumpster rentals for contractors and jobsites in Freeport, Santa Rosa Beach, and Northwest Florida, subject to availability.",
  path: "/construction-dumpster-rental",
});

export default function ConstructionDumpsterRentalPage() {
  const content = servicePageContent.construction;

  return (
    <>
      <JsonLd
        data={buildServiceJsonLd(content.title, content.intro, approvedAreaServed)}
      />
      <ServicePageTemplate
        eyebrow="Construction services"
        title={content.title}
        description={content.intro}
        bullets={content.bullets}
      />
    </>
  );
}
