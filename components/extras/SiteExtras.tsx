"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Ambient from "./Ambient";

const dockButton = "grid size-11 place-items-center rounded-full border border-ink/15 bg-paper/90 text-ink shadow-lg backdrop-blur-md transition-transform hover:scale-105";
const links = [["About", "/about"], ["FAQ", "/faq"], ["Privacy", "/privacy"], ["Terms", "/terms"]] as const;

const Icon = ({ d }: { d: string }) => <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5"><path d={d} /></svg>;

export default function SiteExtras() {
  const [deep, setDeep] = useState(false);

  useEffect(() => {
    const onScroll = () => setDeep(scrollY > innerHeight);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return <>
    <div aria-hidden="true" className="aurora" />
    <Ambient />
    <footer aria-label="Site links" className="relative z-10 border-t border-ink/15 bg-paper/80 px-4 pt-8 pb-24 text-sm backdrop-blur-md md:px-12">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} NEYDRIX. All rights reserved.</p>
        <nav aria-label="Company" className="flex flex-wrap gap-x-5">
          {links.map(([label, href]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center font-semibold hover:underline">{label}</Link>)}
        </nav>
      </div>
    </footer>
    {deep && <button type="button" className={`extras-dock fixed bottom-4 left-4 z-20 ${dockButton}`} onClick={() => scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" title="Back to top"><Icon d="m5 14 7-7 7 7" /></button>}
  </>;
}
