import { existsSync } from "node:fs";
import path from "node:path";
import { serviceAreas, serviceMarkets, type ServiceAreaSlug } from "@/lib/service-areas";
import type { DumpsterSizeSlug } from "@/data/equipment";

export type CompletedProject = {
  approved: boolean;
  slug: string;
  title: string;
  areaSlug: ServiceAreaSlug;
  projectType: string;
  service: "Dumpster Rental" | "Junk Removal";
  dumpsterSize?: DumpsterSizeSlug;
  description: string;
  completedAt?: string;
  photographs: readonly { src: string; alt: string; width: number; height: number; original: boolean; approved: boolean }[];
  relatedServices: readonly { href: string; label: string }[];
};

// Add only genuine completed jobs with owner approval and original, approved photos.
// Instructions: docs/phase-5-setup.txt. Empty data produces no public section or URLs.
export const completedProjects: readonly CompletedProject[] = [];
const allowedServiceLinks = new Set([
  "/junk-removal", "/junk-removal/freeport-fl", "/junk-removal/santa-rosa-beach-fl", "/junk-removal/walton-county-fl",
  "/dumpster-rentals", "/dumpster-rentals/15-yard", "/dumpster-rentals/20-yard", "/dumpster-rentals/30-yard",
  "/dumpster-rentals/size-guide", "/dumpster-rentals/contractors-developers", "/residential-dumpster-rental", "/construction-dumpster-rental", "/commercial-dumpster-rental",
]);
export function projectIsPublishable(project: CompletedProject) {
  return project.approved && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) &&
    Boolean(project.title.trim() && project.projectType.trim() && project.description.trim()) &&
    project.areaSlug in serviceMarkets && ["Dumpster Rental", "Junk Removal"].includes(project.service) &&
    (!project.dumpsterSize || ["15-yard", "20-yard", "30-yard"].includes(project.dumpsterSize)) &&
    (!project.completedAt || (/^\d{4}-\d{2}-\d{2}$/.test(project.completedAt) && !Number.isNaN(Date.parse(project.completedAt)) && new Date(project.completedAt).toISOString().slice(0, 10) === project.completedAt)) &&
    project.photographs.length > 0 && project.photographs.every((photo) =>
      photo.original && photo.approved && photo.alt.trim() && photo.width > 0 && photo.height > 0 &&
      /^\/projects\/[a-zA-Z0-9/_-]+\.(?:jpe?g|png|webp|avif)$/.test(photo.src) && existsSync(path.join(process.cwd(), "public", photo.src))) &&
    project.relatedServices.every((link) => link.label.trim() && allowedServiceLinks.has(link.href));
}
const publishableProjects = completedProjects.filter(projectIsPublishable);
// Duplicate URLs are withheld rather than publishing ambiguous project records.
export const approvedProjects = publishableProjects.filter((project) => publishableProjects.filter((item) => item.slug === project.slug).length === 1);
export function projectAreaLink(project: CompletedProject) {
  const direct = serviceAreas.find((area) => area.slug === project.areaSlug);
  if (direct) return direct;
  const market = serviceMarkets[project.areaSlug];
  return "countySlug" in market ? serviceAreas.find((area) => area.slug === market.countySlug) : undefined;
}
