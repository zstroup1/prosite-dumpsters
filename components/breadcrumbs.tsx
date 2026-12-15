import Link from "next/link";

import { absoluteUrl } from "@/lib/seo";
import { JsonLd } from "./json-ld";

type Breadcrumb = { label: string; href: string };

export function Breadcrumbs({ items }: { items: readonly Breadcrumb[] }) {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem", position: index + 1,
          name: item.label, item: absoluteUrl(item.href),
        })),
      }} />
      <nav aria-label="Breadcrumb" className="container-shell py-4 text-sm text-brand-ink/80">
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((item, index) => (
            <li key={item.href} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {index === items.length - 1 ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link href={item.href} className="underline hover:text-brand-navy">{item.label}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
