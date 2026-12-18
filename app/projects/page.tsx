import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHero } from "@/components/page-hero";
import { ProjectShowcase } from "@/components/project-showcase";
import { approvedProjects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";
export const metadata = buildMetadata({ title: "Completed Projects | ProSite Dumpsters", description: "Explore genuine, approved dumpster rental and junk removal projects from ProSite Dumpsters.", path: "/projects" });
export default function ProjectsPage() {
  if (!approvedProjects.length) notFound();
  return <><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }]} /><PageHero eyebrow="Completed work" title="ProSite Project Showcase" description="Explore completed dumpster rental and junk removal work shared with owner approval." /><ProjectShowcase /></>;
}
