import type { Metadata } from "next";

import { ConversionTracking } from "@/components/conversion-tracking";
import { JsonLd } from "@/components/json-ld";
import { Footer } from "@/components/footer";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { Navbar } from "@/components/navbar";
import { buildLocalBusinessJsonLd, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  ...buildMetadata({
    title: "Dumpster Rentals in Northwest Florida | ProSite Dumpsters",
    description: siteConfig.description,
    path: "/",
  }),
  verification: process.env.GOOGLE_SITE_VERIFICATION?.trim() ? { google: process.env.GOOGLE_SITE_VERIFICATION.trim() } : undefined,
  icons: {
    icon: [32, 48, 96].map((size) => ({ url: `/icons/icon-${size}.png`, sizes: `${size}x${size}`, type: "image/png" })),
    apple: "/icons/icon-180.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={buildLocalBusinessJsonLd()} />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:p-4 focus:text-brand-navy">Skip to content</a>
        <Navbar />
        <div className="pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-0">
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
        </div>
        <MobileContactBar />
        <ConversionTracking />
      </body>
    </html>
  );
}
