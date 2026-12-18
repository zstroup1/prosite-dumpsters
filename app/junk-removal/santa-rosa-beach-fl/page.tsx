import { JunkRemovalLanding } from "@/components/junk-removal-landing";
import { junkRemovalPages } from "@/data/junk-removal";
import { buildMetadata } from "@/lib/seo";

const page = junkRemovalPages["santa-rosa-beach-fl"];
export const metadata = buildMetadata({ title: page.title, description: page.description, path: page.path });

export default function JunkRemovalPage() {
  return <JunkRemovalLanding pageKey="santa-rosa-beach-fl" />;
}
