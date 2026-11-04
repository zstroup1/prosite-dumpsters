import { mapsHref, siteConfig } from "@/lib/site";

export function BusinessAddress() {
  const address = siteConfig.address;

  return (
    <address className="text-sm not-italic leading-7 text-brand-ink/80">
      <a href={mapsHref()} className="hover:text-brand-navy">
        {address.streetAddress}
        <br />
        {address.addressLocality}, {address.addressRegion} {address.postalCode}
      </a>
    </address>
  );
}
