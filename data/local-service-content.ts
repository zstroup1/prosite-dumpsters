import type { FAQItem } from "@/data/site";
import type { ServiceAreaSlug } from "@/lib/service-areas";

type ContentLink = { href: string; label: string };
type LocalServiceContent = {
  sections: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    links: ContentLink[];
  }[];
  faqs: FAQItem[];
};

// These are project-planning topics, not claims about completed jobs or local offices.
const localServiceContent: Partial<Record<ServiceAreaSlug, LocalServiceContent>> = {
  "santa-rosa-beach-fl": {
    sections: [
      {
        eyebrow: "Residential construction and remodeling",
        title: "Plan debris removal around the work at your Santa Rosa Beach home",
        paragraphs: [
          "A kitchen remodel, interior renovation, or home addition produces different loads at different stages. Describe whether your project involves cabinets, flooring, framing material, or a general cleanout so container selection accounts for both volume and weight. Confirm material restrictions before loading mixed debris.",
          "For a lived-in home, consider where household vehicles will park and how workers will move materials while the dumpster is in place. Share the proposed placement area and any driveway concerns when you request your rental. Delivery availability and access are reviewed for the actual address.",
        ],
        links: [{ href: "/residential-dumpster-rental", label: "Residential rentals for home projects" }, { href: "/dumpster-rentals/15-yard", label: "Compare a 15-yard dumpster for smaller renovations" }],
      },
      {
        eyebrow: "Property cleanouts",
        title: "Match the container to what you need to clear",
        paragraphs: [
          "Before a garage, household, or property cleanout, separate the material you plan to discard from items you will keep. Tell ProSite about bulky items and mixed loads rather than assuming every material can go into the same container. A larger-looking load is not always the heaviest load.",
          "Compare the 15-yard and 20-yard options using the rental periods and included weight shown below. Provide a description of the cleanup and the space available for placement if you are unsure which container to request. Ask about a 30-yard option for larger projects; its pricing is by request.",
        ],
        links: [{ href: "/dumpster-rentals/20-yard", label: "Review 20-yard rental details" }, { href: "/dumpster-rentals/30-yard", label: "Discuss a 30-yard container" }],
      },
      {
        eyebrow: "Contractor rental planning",
        title: "Coordinate construction phases, access, and pickup",
        paragraphs: [
          "For residential construction in Santa Rosa Beach, send the expected project duration, container needs, and likely swap frequency. Identify where delivery access needs to remain clear as other trades and material deliveries arrive. A plan for one building phase may need to change as work progresses.",
          "Contractors and developers can discuss recurring service arrangements for their specific project. Confirm container availability, preferred delivery dates, pickup needs, and pricing before scheduling. If work spans more than one property, provide the address and access instructions for each site.",
        ],
        links: [{ href: "/construction-dumpster-rental", label: "Construction dumpster rental information" }, { href: "/dumpster-rentals/contractors-developers", label: "Contractor and developer rental coordination" }],
      },
    ],
    faqs: [
      { question: "What details help with a Santa Rosa Beach remodeling quote?", answer: "Send the project address, the rooms or work phases involved, expected debris, preferred rental dates, and placement instructions. These details help us discuss size, weight allowances, restrictions, and delivery availability." },
      { question: "Can I plan a rental while people are living at the property?", answer: "Discuss driveway access, parking, gates, and the proposed placement area before scheduling. Site access and safe delivery must be confirmed; do not assume a container can fit simply because a vehicle can enter the driveway." },
      { question: "Where are the rental terms and weight allowances?", answer: "The pricing below shows the current 15-yard and 20-yard rental periods, included weight, additional-day charges, and swap pricing. Review the additional fees and confirm restrictions for your debris before booking." },
      { question: "How should a contractor request ongoing dumpster service?", answer: "Provide the project duration, number of containers, expected swaps, and site access details. Recurring arrangements and availability are discussed for the individual job; listing a service market does not guarantee a date or container." },
    ],
  },
  "destin-fl": {
    sections: [
      {
        eyebrow: "Home and vacation property renovations",
        title: "Coordinate the rental with the property schedule in Destin",
        paragraphs: [
          "For a home renovation or vacation property update, begin with the work dates and the date the property needs to be clear again. Tell ProSite whether the load will come from a single-room remodel, a broader renovation, or a property cleanout. Container size and rental duration should follow the actual work scope.",
          "If a property manager or contractor will handle access, identify the on-site contact and share placement instructions. Coordinate delivery and pickup preferences around the renovation schedule, while allowing ProSite to confirm actual availability. Do not rely on an unconfirmed rental date when planning the next property use.",
        ],
        links: [{ href: "/residential-dumpster-rental", label: "Residential renovation dumpster options" }, { href: "/dumpster-rentals/20-yard", label: "20-yard rentals for larger renovation loads" }],
      },
      {
        eyebrow: "Commercial renovation planning",
        title: "Keep business access in mind before placing a dumpster",
        paragraphs: [
          "An office, retail, or managed-property renovation may need debris removed while other parts of the property remain in use. Share the proposed placement location, customer or tenant access needs, and the contact responsible for the project. Any property rules or permissions should be addressed before delivery.",
          "Describe the materials and expected loading period so rental options can be discussed. For work that changes in phases, identify whether the container will remain in one location or whether additional coordination may be needed. Confirm charges and arrangements rather than assuming relocation or extra time is included.",
        ],
        links: [{ href: "/commercial-dumpster-rental", label: "Commercial dumpster rentals for Destin projects" }, { href: "/dumpster-rentals", label: "Compare available dumpster sizes" }],
      },
      {
        eyebrow: "Construction debris and pickup",
        title: "Consider material weight as well as container volume",
        paragraphs: [
          "Construction and renovation debris can reach a weight allowance before a container looks full. Describe the load when requesting a quote, especially if the project produces dense materials. Confirm what is acceptable and how the included weight and extra-weight charges apply to your rental.",
          "For contractor-led work, send the anticipated project duration and swap needs. Keep the delivery and pickup route accessible and communicate changes in the schedule or placement plan. Availability is confirmed for your Destin address; other Okaloosa County project locations can be reviewed separately.",
        ],
        links: [{ href: "/construction-dumpster-rental", label: "Construction debris rental planning" }, { href: "/dumpster-rentals/contractors-developers", label: "Recurring contractor service inquiries" }],
      },
    ],
    faqs: [
      { question: "What should a vacation property manager include in a Destin inquiry?", answer: "Include the property address, renovation dates, debris description, placement area, access instructions, and the person coordinating the work. Tell us when you prefer pickup so availability can be discussed before the rental is scheduled." },
      { question: "Can I request a dumpster for a business renovation?", answer: "Yes. Describe the business project, materials, and access or parking considerations. ProSite will discuss commercial rental options and confirm address-specific availability, site access, and terms." },
      { question: "Should I choose a size based only on how much debris I see?", answer: "No. Debris weight, restrictions, rental duration, and placement space also matter. Compare the 15-yard and 20-yard details below and ask about a 30-yard option if the project is larger." },
      { question: "How do I plan delivery and pickup around construction work?", answer: "Send preferred dates and clear placement instructions, then confirm availability with ProSite. Keep access instructions current and discuss pickup or swap needs as the work progresses; no delivery window is guaranteed by this page." },
    ],
  },
  "miramar-beach-fl": {
    sections: [
      {
        eyebrow: "Vacation rental property work",
        title: "Plan a container around the renovation, not the next guest arrival",
        paragraphs: [
          "A vacation rental refresh may involve several trades, replacement materials, and a fixed period when the property is out of use. Describe the work and anticipated debris before requesting a Miramar Beach rental. Separate the preferred loading period from the date you would like the container removed.",
          "Identify who will coordinate access when the owner is away. Share any gate instructions and property rules with ProSite, and confirm whether the proposed placement area is available for the entire rental. Delivery and pickup dates must be agreed before they become part of the renovation plan.",
        ],
        links: [{ href: "/residential-dumpster-rental", label: "Residential rentals for property updates" }, { href: "/commercial-dumpster-rental", label: "Rental information for property managers" }],
      },
      {
        eyebrow: "Remodeling and cleanouts",
        title: "Separate the renovation scope from the material restrictions",
        paragraphs: [
          "For a residential remodel or property cleanout, list the material types as well as the approximate amount. Cabinets, old flooring, boxed belongings, and construction debris may create different volume and weight considerations. Ask about restricted items before placing them in the container.",
          "A 15-yard rental may be a starting point for a smaller cleanout or renovation, while a 20-yard option can be discussed for larger work. Review the current weight allowances and rental periods below. Container choice depends on the actual debris and access rather than a project label alone.",
        ],
        links: [{ href: "/dumpster-rentals/15-yard", label: "15-yard dumpster specifications and pricing" }, { href: "/dumpster-rentals/20-yard", label: "20-yard dumpster specifications and pricing" }],
      },
      {
        eyebrow: "Placement and coordination",
        title: "Share property access details before scheduling",
        paragraphs: [
          "Discuss where the dumpster will sit, how delivery access will stay clear, and whether vehicles or workers will need the same space. If the property has placement or parking restrictions, provide those details when you inquire. Do not assume a community listing confirms permission for a particular placement.",
          "For a contractor-led renovation, include the expected project duration and anticipated swaps. Ask about additional days if the work may extend beyond the selected rental period. ProSite will discuss availability for the Miramar Beach address and coordinate the delivery and pickup details with your contact.",
        ],
        links: [{ href: "/construction-dumpster-rental", label: "Construction and remodeling rental information" }, { href: "/dumpster-rentals/contractors-developers", label: "Coordinate contractor rental needs" }],
      },
    ],
    faqs: [
      { question: "Can I coordinate a Miramar Beach rental while managing the property remotely?", answer: "Provide an on-site contact, clear placement instructions, access details, and preferred dates. ProSite will discuss the rental and confirm availability. Access and placement conditions still need to be reviewed for the specific property." },
      { question: "What if the cleanup includes renovation debris and household items?", answer: "Describe both material types before booking. Confirm restrictions and weight allowances rather than assuming every item can share the same load. Container selection also depends on the available placement area." },
      { question: "Are pickup dates automatically tied to my renovation schedule?", answer: "No. Tell us your preferred removal date and confirm the arrangements with ProSite. Keep us informed of scheduling changes or additional-day needs as the work progresses." },
      { question: "Where do I compare short and longer rental periods?", answer: "The current 15-yard and 20-yard pricing below includes up-to-7-day and up-to-30-day options, weight allowances, and additional charges. A 30-yard rental can be discussed separately, with pricing by request." },
    ],
  },
  "30a-fl": {
    sections: [
      {
        eyebrow: "Custom home construction",
        title: "Plan debris handling across the phases of a 30A build",
        paragraphs: [
          "Custom home construction can change the type and quantity of debris as work moves between phases. Send the site address, expected project duration, number of containers, and anticipated swap needs. Identify who will coordinate rental changes as trades and material deliveries change the space available on site.",
          "Discuss whether a 15-yard, 20-yard, or 30-yard option fits the actual load and placement area. Larger volume does not remove the need to account for weight allowances or restrictions. Contractor arrangements and container availability are evaluated for the project rather than promised for every site along the corridor.",
        ],
        links: [{ href: "/construction-dumpster-rental", label: "Construction dumpster rental options" }, { href: "/dumpster-rentals/contractors-developers", label: "Custom project and recurring contractor coordination" }],
      },
      {
        eyebrow: "Residential renovations",
        title: "Account for the space a renovation still needs to use",
        paragraphs: [
          "For a residential renovation along Scenic Highway 30A, describe the work, debris, rental period, and proposed container location. Consider how workers, material deliveries, and household vehicles will use the property while the container is present. These details help identify questions to resolve before scheduling.",
          "Provide gate instructions and any property-specific placement requirements. If access or the loading area is uncertain, discuss it before choosing the rental. ProSite coordinates availability and site access for each address; a corridor-wide service listing does not establish that a specific driveway can accommodate delivery.",
        ],
        links: [{ href: "/residential-dumpster-rental", label: "Residential renovation rental details" }, { href: "/dumpster-rentals/15-yard", label: "15-yard options for smaller renovation loads" }, { href: "/dumpster-rentals/20-yard", label: "Compare 20-yard rentals" }],
      },
      {
        eyebrow: "30A communities",
        title: "Inlet Beach, Rosemary Beach, and nearby project locations",
        paragraphs: [
          "For projects in Inlet Beach or Rosemary Beach, use this page to compare rental options and send the complete delivery address. Share community access instructions and any property or construction requirements with your inquiry. Availability and placement need to be confirmed for the actual site.",
          "Santa Rosa Beach has its own rental information, while the Walton County hub connects the broader county coverage. If your contractor is coordinating more than one property, send the details for each address rather than assuming the same dates, access conditions, or container arrangement will apply everywhere.",
        ],
        links: [{ href: "/service-areas/santa-rosa-beach-fl", label: "Santa Rosa Beach rental planning" }, { href: "/service-areas/walton-county-fl", label: "Explore the Walton County service hub" }],
      },
    ],
    faqs: [
      { question: "How do I request a rental for Inlet Beach or Rosemary Beach?", answer: "Send the complete project address, material description, preferred rental dates, and any gate or community access instructions. These communities are covered within our 30A and Walton County information; actual delivery availability must be confirmed." },
      { question: "What should a builder send for a custom home project along 30A?", answer: "Include the expected duration, container needs, anticipated swaps, site contact, and placement or access requirements. ProSite will discuss contractor arrangements and confirm container availability for that job." },
      { question: "Does the 30A service area listing confirm driveway access?", answer: "No. Access, placement, and delivery availability depend on the specific property. Discuss the proposed placement area and applicable property requirements before scheduling the rental." },
      { question: "Can I compare rental pricing before contacting ProSite?", answer: "Yes. Current 15-yard and 20-yard rental pricing and additional fees appear below. Review duration and weight allowances, then describe the project to confirm the appropriate option. Contact us for 30-yard pricing." },
    ],
  },
  "panama-city-beach-fl": {
    sections: [
      {
        eyebrow: "Residential and commercial construction",
        title: "Build the debris plan around your Panama City Beach jobsite",
        paragraphs: [
          "New construction and building improvements can require a container while other deliveries and trades are using the property. Identify the placement area and the person responsible for coordinating access. Tell ProSite the anticipated duration and whether the project may need additional containers or swaps.",
          "For commercial work, include any access or parking considerations affecting neighboring tenants or customers. For residential construction, explain how the container location fits the site plan. Availability, placement, and scheduling are reviewed for the address before a rental is confirmed.",
        ],
        links: [{ href: "/construction-dumpster-rental", label: "Construction dumpster rental planning" }, { href: "/commercial-dumpster-rental", label: "Commercial project rental options" }],
      },
      {
        eyebrow: "Property renovations",
        title: "Choose a rental period that reflects the cleanup phases",
        paragraphs: [
          "A property renovation may create an initial cleanout load followed by remodeling debris. Describe those phases and the expected materials when requesting a quote. Discuss whether one container and rental period suit the job or whether the work may require a swap or additional time.",
          "Compare the 15-yard and 20-yard options below for volume, duration, and included weight. A 30-yard rental can be discussed for larger projects, with pricing by request. Material restrictions and site access remain part of the decision even when a larger container is being considered.",
        ],
        links: [{ href: "/residential-dumpster-rental", label: "Residential renovation and cleanout rentals" }, { href: "/dumpster-rentals/20-yard", label: "Review 20-yard rental details" }, { href: "/dumpster-rentals/30-yard", label: "Inquire about a 30-yard option" }],
      },
      {
        eyebrow: "Loading and removal",
        title: "Discuss construction materials before filling the container",
        paragraphs: [
          "Provide a debris description before booking, especially where different material types will be combined. Weight allowances and disposal restrictions may affect the rental even if there is still room in the container. Review the current extra-weight charges and additional fees rather than treating the base price as a promise for every load.",
          "Keep pickup access in mind when planning the loading area. Tell ProSite about changes to gates, site access, or the work schedule, and discuss pickup or swap needs as the job progresses. For other addresses, use the Bay County hub to start an availability inquiry.",
        ],
        links: [{ href: "/dumpster-rentals/contractors-developers", label: "Contractor service and swap coordination" }, { href: "/service-areas/bay-county-fl", label: "Bay County service coverage" }],
      },
    ],
    faqs: [
      { question: "What information is useful for a Panama City Beach construction rental?", answer: "Send the address, project type, materials, expected duration, placement instructions, and anticipated swap needs. Include the on-site contact and any business or property access requirements." },
      { question: "Can I discuss a container for a commercial property renovation?", answer: "Yes. Describe the business or property project, loading period, and access considerations. ProSite will review rental options and confirm availability for that address without assuming every commercial project needs the same arrangement." },
      { question: "What if the renovation takes longer than the initial rental period?", answer: "Discuss additional-day or swap needs with ProSite as the schedule changes. Current rates and terms are shown below; confirm any extension or pickup arrangement instead of assuming it is automatic." },
      { question: "Does Panama City Beach coverage mean every Bay County address is available?", answer: "No. The Bay County hub provides a starting point for other project inquiries. Delivery availability and access are confirmed for each specific address and requested rental dates." },
    ],
  },
  "defuniak-springs-fl": {
    sections: [
      {
        eyebrow: "Residential cleanouts",
        title: "Start a DeFuniak Springs cleanout with a material list",
        paragraphs: [
          "For a garage, household, or property cleanout, begin by describing what you plan to remove and roughly how much of it there is. Tell ProSite whether the load includes bulky items, general household material, or debris from repairs. Confirm material restrictions before combining everything in one container.",
          "The 15-yard and 20-yard options offer different capacity and included weight allowances. Compare the details below and share the available placement area if you need help choosing. Larger cleanouts can also be discussed as a 30-yard inquiry, with pricing available by request.",
        ],
        links: [{ href: "/residential-dumpster-rental", label: "Home and property cleanout rental information" }, { href: "/dumpster-rentals/15-yard", label: "15-yard dumpster details" }, { href: "/dumpster-rentals/20-yard", label: "20-yard dumpster details" }],
      },
      {
        eyebrow: "Home improvements and new construction",
        title: "Match the rental to the work phase and the debris",
        paragraphs: [
          "Home improvements and new construction produce different material streams. Describe the scope of the work and when the debris will be ready to load rather than choosing a rental from the project name alone. Included weight, additional days, and material restrictions should be part of the discussion.",
          "Builders can provide the expected duration, container needs, and swap frequency for a contractor arrangement. Share where the container will sit and how delivery and pickup access will remain clear as work changes. Container selection and scheduling depend on the site and actual availability.",
        ],
        links: [{ href: "/construction-dumpster-rental", label: "Construction dumpster options" }, { href: "/dumpster-rentals/contractors-developers", label: "Contractor and developer service planning" }],
      },
      {
        eyebrow: "Northern Walton County coverage",
        title: "Confirm the full project address before planning delivery",
        paragraphs: [
          "DeFuniak Springs is part of ProSite's intended northern Walton County service coverage. Send the complete address, preferred dates, and any gate or access instructions. The location name alone does not confirm availability or establish that the proposed placement area can accommodate delivery.",
          "For a separate project in Freeport or another Walton County community, provide that address as its own inquiry. Use the county hub to find rental information for other communities, then confirm the container, rental terms, and pickup arrangements for each property.",
        ],
        links: [{ href: "/service-areas/walton-county-fl", label: "Walton County dumpster rental coverage" }, { href: "/service-areas/freeport-fl", label: "Freeport rental information" }],
      },
    ],
    faqs: [
      { question: "Can I request a rental for a DeFuniak Springs home cleanout?", answer: "Yes. Share your full address, material types, approximate load, preferred dates, and placement instructions. ProSite will discuss options and confirm delivery availability before scheduling." },
      { question: "How should I compare a cleanout rental with a construction rental?", answer: "Describe the actual materials, expected volume, work duration, and access. Household cleanouts and construction loads can differ in weight and restrictions, so the same apparent volume does not always mean the same container choice." },
      { question: "Is northern Walton County coverage a delivery guarantee?", answer: "No. DeFuniak Springs is an intended service market, with availability and access confirmed for the specific address and preferred rental dates. Contact ProSite before treating a date as scheduled." },
      { question: "Where are the current rates and rental terms?", answer: "Review the 15-yard and 20-yard pricing, weight allowances, rental periods, additional days, and fees below. Contact ProSite for 30-yard pricing or a project-specific contractor inquiry." },
    ],
  },
  "niceville-fl": {
    sections: [
      {
        eyebrow: "Residential remodeling",
        title: "Plan a Niceville renovation rental around the materials coming out",
        paragraphs: [
          "For a room remodel or broader home improvement project, describe the debris and when it will be generated. Flooring, cabinets, and other renovation materials create different volume and weight considerations. Confirm what can be loaded and compare the included allowances before selecting a container.",
          "Discuss the placement area while the property is still being used. Consider household parking and the access workers and deliveries will need during the rental. ProSite will review address-specific availability and site access before delivery is scheduled.",
        ],
        links: [{ href: "/residential-dumpster-rental", label: "Residential remodeling rental options" }, { href: "/dumpster-rentals/15-yard", label: "15-yard rentals for smaller project loads" }],
      },
      {
        eyebrow: "Home cleanouts",
        title: "Compare capacity, duration, and weight before booking",
        paragraphs: [
          "A garage or household cleanout may be loaded over a weekend or as part of a longer property project. Tell ProSite the expected materials, amount, and loading period. Review the 15-yard and 20-yard rental options below without assuming that all household items are acceptable.",
          "If the cleanout is connected to moving or remodeling, share the preferred pickup date and any space needed for other vehicles or equipment. Ask about additional time before the selected rental period ends. Larger loads can be discussed through the 30-yard inquiry option.",
        ],
        links: [{ href: "/dumpster-rentals/20-yard", label: "Compare 20-yard capacity and terms" }, { href: "/dumpster-rentals/30-yard", label: "Ask about larger 30-yard projects" }],
      },
      {
        eyebrow: "Construction coordination",
        title: "Give crews a clear plan for placement and swaps",
        paragraphs: [
          "For construction work in Niceville, provide the duration, debris types, expected container needs, and anticipated swaps. Identify the person coordinating the rental so changes in the job schedule can be discussed. Do not assume that recurring service or multiple containers are available until the project details are reviewed.",
          "Include gate information, placement instructions, and any property restrictions before delivery. Keep access requirements in mind for pickup as well as the first drop. For another jobsite, use the Okaloosa County hub and confirm availability for that separate address.",
        ],
        links: [{ href: "/construction-dumpster-rental", label: "Construction rental information" }, { href: "/dumpster-rentals/contractors-developers", label: "Contractor rental coordination" }, { href: "/service-areas/okaloosa-county-fl", label: "Okaloosa County coverage" }],
      },
    ],
    faqs: [
      { question: "What should I send for a Niceville remodeling quote?", answer: "Include your project address, debris description, expected rental duration, preferred delivery date, and proposed placement area. Availability, access, material restrictions, and container choice are confirmed for the project." },
      { question: "Can I compare short and longer cleanout rentals?", answer: "Yes. The current 15-yard and 20-yard pricing below includes up-to-7-day and up-to-30-day options. Compare included weight and additional charges as well as duration, then discuss the actual load with ProSite." },
      { question: "How are construction swaps coordinated?", answer: "Provide the expected project duration and swap frequency when requesting the rental. Discuss changes with ProSite as work progresses; recurring arrangements and container availability must be confirmed." },
      { question: "Do I use the same inquiry for another Okaloosa County site?", answer: "You can contact ProSite about both projects, but provide the address, materials, dates, and access details for each. Availability and placement conditions are evaluated separately for each site." },
    ],
  },
  "okaloosa-county-fl": {
    sections: [
      {
        eyebrow: "County rental planning",
        title: "Start with Destin or Niceville, then confirm your project address",
        paragraphs: [
          "Use this hub to find rental information for your Okaloosa County project. The Destin page focuses on residential, commercial, and vacation property renovations; the Niceville page focuses on home remodeling, cleanouts, and construction planning.",
          "For another address in the county, send the location and preferred dates directly to ProSite. County coverage is subject to delivery availability and site access; this page does not promise service to every property or a fixed delivery window. Each project needs its own confirmed arrangement.",
        ],
        links: [{ href: "/service-areas/destin-fl", label: "Destin dumpster rentals" }, { href: "/service-areas/niceville-fl", label: "Niceville dumpster rentals" }],
      },
      {
        eyebrow: "Home and business projects",
        title: "Choose the service information that fits the work",
        paragraphs: [
          "Homeowners can compare rental options for remodeling and cleanouts, while business owners and property managers can review commercial project planning. Describe the materials and the time needed to load them so the discussion addresses volume, included weight, restrictions, and rental duration.",
          "Review the current 15-yard and 20-yard rates below and ask about a 30-yard option for larger work. If the property will remain occupied or in business use, include parking and access considerations with the placement instructions. Base pricing should be reviewed together with the additional fees and the actual project details.",
        ],
        links: [{ href: "/residential-dumpster-rental", label: "Residential rental information" }, { href: "/commercial-dumpster-rental", label: "Commercial rental information" }, { href: "/dumpster-rentals", label: "Compare all dumpster sizes" }],
      },
      {
        eyebrow: "Contractor and multi-site inquiries",
        title: "Coordinate each location instead of assuming one county-wide schedule",
        paragraphs: [
          "For construction or ongoing work, provide each jobsite address, expected duration, container count, and anticipated swaps. ProSite can discuss project-specific contractor arrangements, with actual availability confirmed for each site. A rental at one address does not automatically reserve another container elsewhere.",
          "Before scheduling, agree on the container, terms, placement instructions, and preferred delivery and pickup dates. Keep gate and access information current as work progresses. The service-area directory connects the Walton and Bay County hubs for projects that extend beyond Okaloosa County.",
        ],
        links: [{ href: "/construction-dumpster-rental", label: "Construction rental options" }, { href: "/dumpster-rentals/contractors-developers", label: "Discuss ongoing contractor service" }, { href: "/service-areas", label: "Explore all county and city service information" }],
      },
    ],
    faqs: [
      { question: "Which Okaloosa County city pages can I explore?", answer: "Destin and Niceville have dedicated rental pages linked in this hub. For other county addresses, contact ProSite with the location, debris, and preferred dates to confirm actual availability." },
      { question: "Does county coverage mean every address has the same availability?", answer: "No. Delivery availability, site access, placement, and container needs are reviewed for each project address. Do not treat a county listing as a confirmed booking or delivery guarantee." },
      { question: "Can homeowners and businesses compare the same size options?", answer: "Yes. The current 15-yard and 20-yard pricing and terms are shown below, with a 30-yard option available to discuss by request. The appropriate selection depends on the materials, load, rental duration, and site." },
      { question: "What information helps with multiple contractor jobsites?", answer: "Provide the address, project duration, container needs, access details, and swap expectations for each site. ProSite will discuss the individual arrangements and confirm availability before scheduling." },
    ],
  },
  "bay-county-fl": {
    sections: [
      {
        eyebrow: "Bay County service hub",
        title: "Use Panama City Beach information for local project planning",
        paragraphs: [
          "Start with our Panama City Beach rental guide for residential and commercial construction, property renovations, and construction debris planning. Use that page for project-specific guidance, and this hub to compare services and understand how to request coverage for another address.",
          "For other Bay County project locations, provide the complete address, preferred dates, materials, and site access information. ProSite serves customers in the county subject to actual delivery availability. Confirm the container, site access, and dates with ProSite before planning the rental around your work schedule.",
        ],
        links: [{ href: "/service-areas/panama-city-beach-fl", label: "Panama City Beach dumpster rental planning" }, { href: "/service-areas", label: "Northwest Florida service-area directory" }],
      },
      {
        eyebrow: "Construction and property improvements",
        title: "Describe the debris before selecting a container",
        paragraphs: [
          "Residential building work, business renovations, and property cleanouts can produce different combinations of debris. Tell ProSite which materials you expect, when loading will occur, and how long the container may be needed. Confirm restrictions rather than assuming a construction label makes every material acceptable.",
          "Compare the available sizes with both volume and weight in mind. Current 15-yard and 20-yard rates below show included weight, rental periods, additional days, and swaps. Ask about 30-yard pricing for a larger project and review additional fees before deciding which arrangement fits.",
        ],
        links: [{ href: "/construction-dumpster-rental", label: "Construction dumpster options" }, { href: "/commercial-dumpster-rental", label: "Commercial renovation rentals" }, { href: "/residential-dumpster-rental", label: "Residential project rentals" }],
      },
      {
        eyebrow: "From inquiry to pickup",
        title: "Confirm site details before putting the rental on the work schedule",
        paragraphs: [
          "Start by sending the address, placement instructions, debris description, and preferred dates. Discuss the container and rental terms, then confirm availability before treating delivery as scheduled. Include an on-site contact if someone else will manage access during the project.",
          "For recurring construction work, describe the expected duration and swap frequency. Keep the delivery and pickup route accessible, and discuss any changes in access or timing with ProSite. Projects in Walton or Okaloosa County can be reviewed through their county hubs with separate address details.",
        ],
        links: [{ href: "/dumpster-rentals/contractors-developers", label: "Contractor and developer coordination" }, { href: "/service-areas/walton-county-fl", label: "Walton County rentals" }, { href: "/service-areas/okaloosa-county-fl", label: "Okaloosa County rentals" }],
      },
    ],
    faqs: [
      { question: "Where can I find Panama City Beach rental details?", answer: "The Panama City Beach city page is linked in this hub and provides construction, renovation, placement, and loading guidance. Current rental pricing and contact options are available on both pages." },
      { question: "Can I inquire about a Bay County address outside Panama City Beach?", answer: "Yes. Send the full project address, preferred dates, materials, and access instructions. ProSite will confirm actual availability; the county listing is not a promise of delivery to every address." },
      { question: "How do I choose a rental for residential or commercial construction?", answer: "Describe the work phases, debris types, approximate load, rental duration, and placement area. Compare the available sizes and weight allowances, then confirm restrictions and availability before scheduling." },
      { question: "What should I confirm before arranging pickup or a swap?", answer: "Discuss your preferred timing, access instructions, and any changes to the project with ProSite. Review applicable rental terms and confirm the arrangement rather than assuming a pickup date or replacement container is automatically reserved." },
    ],
  },
};

export function getLocalServiceContent(slug: ServiceAreaSlug): LocalServiceContent {
  const content = localServiceContent[slug];
  if (!content) throw new Error(`No local service content for ${slug}`);
  return content;
}
