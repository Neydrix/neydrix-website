import type { ReactNode } from "react";
import Drawer from "@/components/Drawer";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export default function InfoPage({ kicker, title, intro, children }: { kicker: string; title: string; intro: string; children: ReactNode }) {
  return <>
    {/* Unmatched path: sticky header with no nav item highlighted */}
    <SiteHeader currentPage={"/info" as "/work"} />
    <main className="mx-auto max-w-7xl px-4 pb-16 md:px-12">
      <section className="border-b border-ink/15 py-14 sm:py-20">
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-studio">{kicker}</p>
        <h1 className="text-5xl font-extrabold leading-none tracking-tighter sm:text-7xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">{intro}</p>
      </section>
      <div className="space-y-4 py-10 sm:py-14">{children}</div>
      <SiteFooter />
    </main>
    <Drawer />
  </>;
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return <article className="card max-w-3xl">
    <h2 className="mb-2 text-2xl font-extrabold tracking-tight">{title}</h2>
    <div className="space-y-2 leading-relaxed">{children}</div>
  </article>;
}
