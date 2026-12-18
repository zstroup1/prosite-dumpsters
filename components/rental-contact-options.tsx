import { junkRemovalQuoteHref, junkRemovalSmsHref } from "@/lib/junk-removal";
import { siteConfig, smsHref, telHref } from "@/lib/site";
import { ButtonLink } from "./button-link";

export function RentalContactOptions({ service = "Dumpster Rental" }: { service?: "Dumpster Rental" | "Junk Removal" }) {
  return <div className="container-shell flex flex-col gap-3 py-6 sm:flex-row sm:flex-wrap">
    <ButtonLink href={service === "Junk Removal" ? junkRemovalSmsHref() : smsHref()}>Text {siteConfig.phoneDisplay}</ButtonLink>
    <ButtonLink href={telHref()} variant="secondary">Call ProSite</ButtonLink>
    <ButtonLink href={service === "Junk Removal" ? junkRemovalQuoteHref : siteConfig.quoteAnchor} variant="secondary">Request a Quote</ButtonLink>
  </div>;
}
