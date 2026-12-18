import Link from "next/link";

import { dumpsterRentalNavItems } from "@/data/site";
import { getServiceArea } from "@/lib/service-areas";

const links = [
  ...dumpsterRentalNavItems,
  { href: "/residential-dumpster-rental", label: "Residential dumpster rentals" },
  { href: "/construction-dumpster-rental", label: "Construction dumpster rentals" },
  { href: "/commercial-dumpster-rental", label: "Commercial dumpster rentals" },
  ...(["freeport-fl", "santa-rosa-beach-fl", "walton-county-fl"] as const).map((slug) => {
    const area = getServiceArea(slug);
    return { href: area.href, label: `Dumpster rentals in ${area.label}` };
  }),
];

export function RentalServiceLinks({ currentPath }: { currentPath?: string }) {
  return (
    <section className="section-space">
      <div className="container-shell">
        <h2 className="font-heading text-3xl uppercase tracking-[0.05em] text-brand-navy">Explore rental options and service areas</h2>
        <p className="mt-4 text-sm leading-7 text-brand-ink/80">Compare dumpster sizes and find service information for your project and location.</p>
        <p className="mt-4 text-sm leading-7 text-brand-ink/80">Need assistance loading and hauling unwanted materials? Compare <Link href="/junk-removal" className="font-semibold underline">junk removal and dumpster rental</Link> before requesting your service.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.filter((link) => link.href !== currentPath).map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="block rounded-md border border-brand-sand px-4 py-3 text-sm font-semibold text-brand-navy hover:border-brand-green">{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
