import Link from "next/link";

import { LocalServiceLanding } from "@/components/local-service-landing";
import { SectionHeading } from "@/components/section-heading";
import { getServiceArea, waltonCommunities } from "@/lib/service-areas";
import { buildMetadata } from "@/lib/seo";

const area = getServiceArea("walton-county-fl");

export const metadata = buildMetadata({
  title: "Dumpster Rental Walton County, FL | ProSite Dumpsters",
  description: area.description,
  path: area.href,
});

const faqs = [
  {
    question: "Which Walton County communities can request service?",
    answer: `Our intended Walton County markets include ${waltonCommunities.map((market) => market.label).join(", ")}. Contact ProSite with your project address and preferred dates to confirm actual delivery availability.`,
  },
  {
    question: "Do residential and business projects use the same inquiry process?",
    answer: "Homeowners, business owners, property managers, and contractors can call, text, or request a quote. Tell us your location, debris type, rental duration, and access details so the options can be discussed for your project.",
  },
  {
    question: "How do I compare dumpster sizes and rental periods?",
    answer: "Review the 15-yard and 20-yard pricing below, including up-to-7-day and up-to-30-day options and their included weight allowances. A 30-yard option is also available to discuss, with pricing by request. Describe the debris and placement area if you are unsure which size fits.",
  },
  {
    question: "Can I coordinate rentals across multiple jobsites?",
    answer: "Send each project location, anticipated duration, container needs, and swap frequency. ProSite will discuss contractor and developer arrangements, with availability and scheduling confirmed for each site.",
  },
  {
    question: "Does being listed in the service area guarantee a delivery date?",
    answer: "No. Delivery availability, container selection, and access must be confirmed for the specific address and dates. Share any gate, placement, or property restrictions when requesting your rental.",
  },
];

export default function WaltonCountyPage() {
  return (
    <LocalServiceLanding area={area} faqs={faqs}>
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading eyebrow="Walton County coverage" title="Find rental information for your community" description="Use this county hub to plan a rental and find local information. ProSite serves customers throughout Walton County, subject to delivery availability at the project address." />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {waltonCommunities.map((market) => (
              <li key={market.slug} className="card-surface px-5 py-4 text-sm font-semibold text-brand-navy">
                {"page" in market ? <Link href={`/service-areas/${market.slug}`} className="underline">Dumpster rentals in {market.label}</Link> : market.label}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base leading-8 text-brand-ink/80">Planning work in DeFuniak Springs, Inlet Beach, or Rosemary Beach? Send the complete project address and preferred rental dates. For projects elsewhere in Northwest Florida, our <Link href="/service-areas" className="font-semibold underline">service-area directory</Link> also covers intended markets in Okaloosa and Bay counties.</p>
        </div>
      </section>
      <section className="section-space bg-brand-mist">
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Homes and properties" title="Residential and commercial rental options" description="A home cleanout, renovation, property turnover, or business cleanup each starts with understanding what needs to leave the property and where the container can go." />
            <p className="mt-5 text-base leading-8 text-brand-ink/80">Review <Link href="/residential-dumpster-rental" className="font-semibold underline">residential dumpster options</Link> for home projects and <Link href="/commercial-dumpster-rental" className="font-semibold underline">commercial dumpster rentals</Link> for business and property-management work. Include debris details so restrictions and weight allowances can be discussed before scheduling.</p>
          </div>
          <div>
            <SectionHeading eyebrow="Construction and recurring work" title="Coordinate containers around your project" description="Builders and contractors can discuss rental needs for individual construction phases, multiple containers, and recurring swaps." />
            <p className="mt-5 text-base leading-8 text-brand-ink/80">Visit our <Link href="/construction-dumpster-rental" className="font-semibold underline">construction rental page</Link> and <Link href="/dumpster-rentals/contractors-developers" className="font-semibold underline">contractor and developer service page</Link>. Provide expected duration and swap frequency; pricing and scheduling arrangements depend on the project.</p>
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading eyebrow="Rental process" title="From project details to pickup" description="Start with your address and debris type, then coordinate the container, rental period, and site access." />
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ["1. Share your project", "Call, text, or request a quote with the job address, materials, preferred dates, and any placement restrictions."],
              ["2. Confirm the rental", "Discuss size, availability, pricing, included weight, and rental duration before delivery is scheduled."],
              ["3. Coordinate delivery and pickup", "Provide clear placement and access instructions. Discuss pickup timing, additional days, or swap needs as the project progresses."],
            ].map(([title, description]) => (
              <li key={title} className="card-surface p-6"><h3 className="text-lg font-semibold text-brand-navy">{title}</h3><p className="mt-4 text-sm leading-7 text-brand-ink/80">{description}</p></li>
            ))}
          </ol>
        </div>
      </section>
    </LocalServiceLanding>
  );
}
