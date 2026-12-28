import type { Metadata } from "next";
import Drawer from "@/components/Drawer";
import { ProjectButton, SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Services | NEYDRIX",
  description: "Explore web development, mobile app development, and UI/UX design from NEYDRIX.",
};

const services = [
  {
    title: "Web Development",
    description: "Fast, responsive websites and web apps that work as well on a phone as they do on a desk.",
    deliverables: ["Marketing sites and landing pages", "Customer portals and dashboards", "Backend and API integrations"],
    tone: "bg-studio text-white",
    icon: <><rect x="3" y="5" width="26" height="22" rx="3" /><path d="M3 11h26m-17 5-3 3 3 3m8-6 3 3-3 3" /></>,
  },
  {
    title: "Mobile App Development",
    description: "Mobile experiences built around what people need to do on the go, connected to a secure backend.",
    deliverables: ["iOS and Android app experiences", "Account and notification flows", "Backend integration and launch support"],
    tone: "bg-coral text-ink",
    icon: <><rect x="8" y="3" width="16" height="26" rx="4" /><path d="M13 7h6m-5 18h4" /><path d="m12 16 3 3 5-6" /></>,
  },
  {
    title: "UI/UX Design",
    description: "Clear flows and consistent interfaces you can test in a clickable prototype before development starts.",
    deliverables: ["User flows and wireframes", "Clickable prototypes", "Design systems and developer handoff"],
    tone: "bg-mint text-ink",
    icon: <><path d="m16 3 13 7-13 7-13-7 13-7Zm-13 13 13 7 13-7M3 22l13 7 13-7" /></>,
  },
];

export default function ServicesPage() {
  return <>
    <SiteHeader currentPage="/services" />
    <main className="mx-auto max-w-7xl px-4 pb-16 md:px-12">
      <section aria-labelledby="services-title" className="relative isolate overflow-hidden border-b border-ink/15 py-14 sm:py-20">
        <svg aria-hidden="true" viewBox="0 0 300 240" fill="none" className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden h-full w-1/3 text-studio lg:block">
          <path d="m150 18 136 69-136 69L14 87l136-69Z" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeOpacity=".2" />
          <path d="m14 114 136 69 136-69M14 140l136 69 136-69m-272 26 136 69 136-69" stroke="currentColor" strokeOpacity=".2" />
          <path d="M150 18v138M14 87l136 69 136-69" stroke="currentColor" strokeOpacity=".2" />
        </svg>
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-studio">What we do</p>
        <h1 id="services-title" className="text-5xl font-extrabold leading-none tracking-tighter sm:text-7xl">Our services.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">Work with one studio to design and build your product, from the first prototype to the website or app people use.</p>
      </section>

      <section aria-labelledby="offerings-title" className="py-10 sm:py-14">
        <h2 id="offerings-title" className="mb-6 text-3xl font-extrabold tracking-tight">Core offerings</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {services.map((service, i) => <article key={service.title} className="card flex min-w-0 flex-col">
            <div className="mb-6 flex items-center justify-between gap-3">
              <span className={`grid size-14 place-items-center rounded-2xl ${service.tone}`}>
                <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-7">{service.icon}</svg>
              </span>
              <span aria-hidden="true" className="text-sm font-bold tabular-nums">0{i + 1}</span>
            </div>
            <h3 className="text-2xl font-extrabold tracking-tight">{service.title}</h3>
            <p className="mt-2 mb-6 grow leading-relaxed">{service.description}</p>
            <ul className="space-y-2 border-t border-ink/15 pt-4 text-sm leading-relaxed">
              {service.deliverables.map((item) => <li key={item} className="flex items-start gap-2"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-studio" />{item}</li>)}
            </ul>
          </article>)}
        </div>
        <article className="mt-4 flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-dashed border-ink/30 p-6 sm:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-studio">Future offerings</p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight">Additional services</h3>
            <p className="mt-1 leading-relaxed">More offerings will be listed here. If you need something else, tell us what you’re building.</p>
          </div>
          <ProjectButton />
        </article>
      </section>
      <SiteFooter />
    </main>
    <Drawer />
  </>;
}
