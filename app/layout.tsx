import type { Metadata } from "next";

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
    title: "Dumpster Rental Destin to Panama City Beach | ProSite Dumpsters",
    description: siteConfig.description,
    path: "/",
  }),
  icons: {
    icon: "/prosite-icon.png",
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
        <Navbar />
        <div className="pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-0">
          <main>{children}</main>
          <Footer />
        </div>
        <MobileContactBar />
      </body>
    </html>
  );
}
