import { JsonLd } from "@/components/json-ld";
import { ServiceAreaTemplate } from "@/components/service-area-template";
import { buildAreaServed, getServiceArea } from "@/lib/service-areas";
import { buildMetadata, buildServiceJsonLd } from "@/lib/seo";

const area = getServiceArea("destin-fl");

export const metadata = buildMetadata({
  title: "Dumpster Rental Destin FL | ProSite Dumpsters",
  description: area.description,
  path: area.href,
});

export default function DestinPage() {
  return (
    <>
      <JsonLd data={buildServiceJsonLd(area.title, area.description, buildAreaServed([area.slug]), area.href)} />
      <ServiceAreaTemplate area={area} />
    </>
  );
}
