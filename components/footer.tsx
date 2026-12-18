import { approvedProjects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";

import { ServiceSmsLink } from "./service-sms-link";
import { BusinessAddress } from "@/components/business-address";
import { navItems } from "@/data/site";
import { footerServiceAreas } from "@/lib/service-areas";
import { siteConfig, telHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-brand-sand bg-brand-mist">
      <div className="container-shell grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <Image
            src="/logo-display.webp"
            alt={`${siteConfig.businessName} logo`}
            sizes="120px"
            width={120}
            height={80}
            className="h-20 w-auto max-w-full object-contain"
          />
          <p className="mt-4 max-w-md text-sm leading-7 text-brand-ink/80">
            Dumpster rentals and junk removal inquiries for Freeport, Santa Rosa Beach, and Northwest Florida.
            Serving Walton, Okaloosa, and Bay counties, subject to delivery availability.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-navy">
            Navigation
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-brand-ink/80 hover:text-brand-navy">
                {item.label}
              </Link>
            ))}
            <Link href="/commercial-dumpster-rental" className="text-brand-ink/80 hover:text-brand-navy">
              Commercial Dumpster Rentals
            </Link>
            {approvedProjects.length ? <Link href="/projects" className="text-brand-ink/80 hover:text-brand-navy">Completed Projects</Link> : null}
            <Link href="/privacy-policy" className="text-brand-ink/80 hover:text-brand-navy">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-brand-ink/80 hover:text-brand-navy">
              Terms
            </Link>
          </div>
          <div className="mt-6 text-sm">
            <ServiceSmsLink appearance="link" className="font-semibold text-brand-navy hover:text-brand-navy hover:underline">
              Text Us: {siteConfig.phoneDisplay}
            </ServiceSmsLink>
            <a href={telHref()} className="mt-2 block text-brand-ink/80 hover:text-brand-navy">
              Call ProSite
            </a>
            <div className="mt-3">
              <BusinessAddress />
            </div>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-navy">
            Service areas
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            {footerServiceAreas.map((area) => (
              <Link key={area.href} href={area.href} className="text-brand-ink/80 hover:text-brand-navy">
                {area.label}
              </Link>
            ))}
            <Link href="/service-areas" className="text-brand-ink/80 hover:text-brand-navy">
              All cities and service areas
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-brand-sand/70">
        <div className="container-shell flex flex-col gap-3 py-5 text-sm text-brand-ink/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.businessName}. All rights reserved.</p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
