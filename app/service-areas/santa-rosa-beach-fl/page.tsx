import { JsonLd } from "@/components/json-ld";
import { ServiceAreaTemplate } from "@/components/service-area-template";
import { buildAreaServed, getServiceArea } from "@/lib/service-areas";
import { buildMetadata, buildServiceJsonLd } from "@/lib/seo";

const area = getServiceArea("santa-rosa-beach-fl");

export const metadata = buildMetadata({
  title: "Dumpster Rental Santa Rosa Beach FL | ProSite Dumpsters",
  description: area.description,
  path: area.href,
});

export default function SantaRosaBeachPage() {
  return (
    <>
      <JsonLd data={buildServiceJsonLd(area.title, area.description, buildAreaServed([area.slug]), area.href)} />
      <ServiceAreaTemplate area={area} />
    </>
  );
}
