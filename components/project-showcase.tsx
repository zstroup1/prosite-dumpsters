import Image from "next/image";
import Link from "next/link";
import { approvedProjects } from "@/data/projects";
import { serviceMarkets } from "@/lib/service-areas";
import { SectionHeading } from "./section-heading";

export function ProjectShowcase() {
  if (!approvedProjects.length) return null;
  return <section className="section-space"><div className="container-shell">
    <SectionHeading eyebrow="Completed work" title="Projects from our service area" />
    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{approvedProjects.map((project) => {
      const photo = project.photographs[0];
      return <article key={project.slug} className="card-surface overflow-hidden">
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
        <div className="p-6"><p className="eyebrow">{serviceMarkets[project.areaSlug].label}</p><h3 className="mt-3 text-xl font-semibold text-brand-navy"><Link href={`/projects/${project.slug}`} className="underline">{project.title}</Link></h3><p className="mt-3 text-sm leading-7">{project.description}</p></div>
      </article>;
    })}</div>
  </div></section>;
}
