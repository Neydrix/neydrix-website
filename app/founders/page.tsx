import type { Metadata } from "next";
import Drawer from "@/components/Drawer";
import Founders from "@/components/Founders";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Founders | NEYDRIX",
  description: "Meet the three founders behind NEYDRIX and learn what each brings to the studio.",
};

export default function FoundersPage() {
  return <>
    <SiteHeader currentPage="/founders" />
    <main className="mx-auto max-w-7xl px-4 pb-16 md:px-12">
      <section aria-labelledby="founders-title" className="relative isolate overflow-hidden border-b border-ink/15 py-14 sm:py-20">
        <svg aria-hidden="true" viewBox="0 0 300 205" className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden h-full w-1/3 lg:block">
          <circle cx="100" cy="94" r="68" className="fill-studio/10 stroke-studio/30" />
          <circle cx="201" cy="94" r="68" className="fill-coral/15 stroke-coral/40" />
          <circle cx="150" cy="134" r="68" className="fill-mint/15 stroke-mint/40" />
        </svg>
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-studio">The people behind NEYDRIX</p>
        <h1 id="founders-title" className="text-5xl font-extrabold leading-none tracking-tighter sm:text-7xl">Our founders.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">Three founders, one studio. We bring backend engineering, interface design, and mobile development together on the same team.</p>
      </section>
      <Founders glass />
      <SiteFooter />
    </main>
    <Drawer />
  </>;
}
