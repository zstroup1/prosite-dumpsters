import Link from "next/link";

import { LocalServiceLanding } from "@/components/local-service-landing";
import { SectionHeading } from "@/components/section-heading";
import { getServiceArea } from "@/lib/service-areas";
import { buildMetadata } from "@/lib/seo";

const area = getServiceArea("freeport-fl");

export const metadata = buildMetadata({
  title: "Dumpster Rental Freeport, FL | ProSite Dumpsters",
  description: area.description,
  path: area.href,
});

const faqs = [
  {
    question: "Can I request a dumpster for a home renovation in Freeport?",
    answer: "Yes. Share your Freeport project address, the type of renovation debris, and your preferred dates. ProSite will discuss size options, material restrictions, and delivery availability before scheduling.",
  },
  {
    question: "Which dumpster sizes can I discuss for my project?",
    answer: "ProSite offers 15-yard, 20-yard, and 30-yard dumpster options. The 15-yard option suits smaller renovations and cleanouts; the 20-yard option supports larger cleanouts, remodeling, and roofing projects. Contact us about a 30-yard rental for larger work. The appropriate size also depends on material weight and site access.",
  },
  {
    question: "How do I coordinate a dumpster for new construction or recurring work?",
    answer: "Tell us the project location, expected duration, number of containers, and anticipated swap frequency. Contractor and developer arrangements are evaluated for the specific project; container availability and scheduling must be confirmed.",
  },
  {
    question: "What should I send before delivery and pickup?",
    answer: "Provide the project address, placement instructions, access or gate details, debris type, and preferred dates. Discuss driveway or jobsite conditions and any property restrictions so delivery and pickup can be coordinated for your site.",
  },
  {
    question: "Where can I find rental pricing and additional charges?",
    answer: "Current 15-yard and 20-yard rates, rental periods, included weight allowances, additional-day charges, and swap pricing are shown on this page. Review the additional fees and describe your load before booking. Pricing for a 30-yard dumpster is available by request.",
  },
];

export default function FreeportPage() {
  return (
    <LocalServiceLanding area={area} faqs={faqs}>
      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Home projects" title="Residential dumpsters for Freeport renovations and cleanouts" description="A renovation or property cleanout can create debris well before the job is finished. Plan where that material will go, how long you need a container, and how a truck will reach the placement area." />
            <p className="mt-5 text-base leading-8 text-brand-ink/80">For remodeling, garage cleanouts, moving preparation, or property cleanup, describe the materials you expect to load. Volume alone does not determine the right rental: weight allowances, restricted materials, and available placement space matter too.</p>
            <p className="mt-5 text-base leading-8 text-brand-ink/80">Explore <Link href="/residential-dumpster-rental" className="font-semibold underline">residential dumpster rentals</Link> and compare the <Link href="/dumpster-rentals/15-yard" className="font-semibold underline">15-yard dumpster</Link> with the <Link href="/dumpster-rentals/20-yard" className="font-semibold underline">20-yard dumpster</Link> before requesting a quote.</p>
          </div>
          <div>
            <SectionHeading eyebrow="Builders and crews" title="Construction rentals and contractor coordination" description="New construction and remodeling projects need a debris plan that accounts for changing work phases, placement access, and pickup coordination." />
            <p className="mt-5 text-base leading-8 text-brand-ink/80">Send your expected project duration and anticipated container or swap needs. ProSite can discuss rental arrangements for ongoing work without assuming every project needs the same container size or schedule.</p>
            <p className="mt-5 text-base leading-8 text-brand-ink/80">Review <Link href="/construction-dumpster-rental" className="font-semibold underline">construction dumpster rentals</Link>, <Link href="/dumpster-rentals/contractors-developers" className="font-semibold underline">contractor and developer services</Link>, or ask about a <Link href="/dumpster-rentals/30-yard" className="font-semibold underline">30-yard dumpster for a larger project</Link>.</p>
          </div>
        </div>
      </section>
      <section className="section-space bg-brand-mist">
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <SectionHeading eyebrow="Plan the placement" title="Confirm your Freeport delivery address" description="Freeport is an intended service market within Walton County. Availability is confirmed for the actual project address and preferred dates; a city name alone does not establish truck access or a delivery window." />
          <div className="space-y-5 text-base leading-8 text-brand-ink/80">
            <p>Include gate instructions, where you want the dumpster placed, and any property or jobsite access restrictions. Coordinate pickup before the container needs to leave, and discuss whether the project may need additional time or swaps.</p>
            <p>For other communities, visit our <Link href="/service-areas/walton-county-fl" className="font-semibold underline">Walton County dumpster rental hub</Link>. Business property projects can also use our <Link href="/commercial-dumpster-rental" className="font-semibold underline">commercial rental information</Link>.</p>
          </div>
        </div>
      </section>
    </LocalServiceLanding>
  );
}
