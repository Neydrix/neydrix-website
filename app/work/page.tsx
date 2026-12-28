import type { Metadata } from "next";
import Drawer from "@/components/Drawer";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import Work from "@/components/Work";

export const metadata: Metadata = {
  title: "Work | NEYDRIX",
  description: "Explore NEYDRIX projects in e-commerce, student services, and exam practice.",
};

export default function WorkPage() {
  return <>
    <SiteHeader currentPage="/work" />
    <main className="mx-auto max-w-7xl px-4 pb-16 md:px-12">
      <section aria-labelledby="work-title" className="relative isolate overflow-hidden border-b border-ink/15 py-14 sm:py-20">
        <svg aria-hidden="true" viewBox="0 0 300 205" fill="none" stroke="currentColor" className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden h-full w-1/3 text-studio/35 lg:block">
          <rect x="15" y="33" width="240" height="145" rx="15" className="fill-studio/5" />
          <path d="M15 61h240M38 47h2m8 0h2m8 0h2" strokeLinecap="round" />
          <rect x="37" y="80" width="79" height="75" rx="7" className="fill-studio/10" />
          <path d="M134 87h85m-85 15h59m-59 16h36m-36 22h33" strokeLinecap="round" />
          <rect x="206" y="95" width="75" height="103" rx="12" className="fill-paper" />
          <path d="M230 105h27m-34 18h41m-41 12h41m-41 12h25m-9 39h10" strokeLinecap="round" />
        </svg>
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-studio">Selected projects</p>
        <h1 id="work-title" className="text-5xl font-extrabold leading-none tracking-tighter sm:text-7xl">Our work.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">Explore the problems behind our projects and what we built in response. Browse project screenshots and try the interactive desktop and mobile previews.</p>
      </section>
      <Work dedicated />
      <SiteFooter />
    </main>
    <Drawer />
  </>;
}
