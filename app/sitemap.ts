import { approvedProjects } from "@/data/projects";
import type { MetadataRoute } from "next";

import { junkRemovalPages } from "@/data/junk-removal";
import { serviceAreas } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/dumpster-rentals",
    "/dumpster-rentals/15-yard",
    "/dumpster-rentals/20-yard",
    "/dumpster-rentals/30-yard",
    "/dumpster-rentals/size-guide",
    "/dumpster-rentals/contractors-developers",
    "/residential-dumpster-rental",
    "/construction-dumpster-rental",
    "/commercial-dumpster-rental",
    "/service-areas",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    ...(approvedProjects.length ? ["/projects", ...approvedProjects.map((project) => `/projects/${project.slug}`)] : []),
    ...serviceAreas.map((area) => area.href),
    ...Object.values(junkRemovalPages).map((page) => page.path),
  ];

  return pages.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
