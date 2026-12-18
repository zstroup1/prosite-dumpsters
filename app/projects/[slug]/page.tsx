import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHero } from "@/components/page-hero";
import { RentalContactOptions } from "@/components/rental-contact-options";
import { approvedProjects, projectAreaLink } from "@/data/projects";
import { equipment } from "@/data/equipment";
import { serviceMarkets } from "@/lib/service-areas";
import { buildMetadata } from "@/lib/seo";
import { junkRemovalQuoteHref } from "@/lib/junk-removal";
// Unknown slugs are rejected by the approved-project lookup, including an empty catalog.
export const dynamicParams = true;
export function generateStaticParams() { return approvedProjects.map((project) => ({ slug: project.slug })); }
function getProject(slug: string) { const project = approvedProjects.find((item) => item.slug === slug); if (!project) notFound(); return project; }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  return buildMetadata({ title: `${project.title} | ProSite Dumpsters`, description: project.description, path: `/projects/${project.slug}` });
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  const area = projectAreaLink(project);
  return <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: project.title, href: `/projects/${project.slug}` }]} />
    <PageHero eyebrow={serviceMarkets[project.areaSlug].label} title={project.title} description={project.description} />
    <section className="section-space"><div className="container-shell">
      <dl className="grid gap-4 sm:grid-cols-2 text-sm leading-7"><div><dt className="font-semibold">Project type</dt><dd>{project.projectType}</dd></div><div><dt className="font-semibold">Service</dt><dd>{project.service}{project.dumpsterSize ? ` — ${equipment[project.dumpsterSize].label}` : ""}</dd></div>{project.completedAt ? <div><dt className="font-semibold">Completed</dt><dd><time dateTime={project.completedAt}>{project.completedAt}</time></dd></div> : null}</dl>
      <div className="mt-8 grid gap-6 md:grid-cols-2">{project.photographs.map((photo) => <Image key={photo.src} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full rounded-md" />)}</div>
      <ul className="mt-8 space-y-3 text-sm font-semibold text-brand-navy">{project.relatedServices.map((link) => <li key={link.href}><Link href={link.href} className="underline">{link.label}</Link></li>)}{area ? <li><Link href={area.href} className="underline">Service information for {area.label}</Link></li> : null}</ul>
      {project.service === "Junk Removal" ? <p className="mt-6"><Link href={junkRemovalQuoteHref} className="font-semibold underline">Request a junk removal quote</Link></p> : null}
    </div></section>
    <RentalContactOptions service={project.service} />
  </>;
}
