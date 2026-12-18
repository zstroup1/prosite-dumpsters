import { ServiceAreaTemplate } from "@/components/service-area-template";
import { getServiceArea } from "@/lib/service-areas";
import { buildMetadata } from "@/lib/seo";

const area = getServiceArea("panama-city-beach-fl");

export const metadata = buildMetadata({
  title: `Dumpster Rental ${area.label}, FL | ProSite Dumpsters`,
  description: area.description,
  path: area.href,
});

export default function ServiceAreaPage() {
  return <ServiceAreaTemplate area={area} />;
}
