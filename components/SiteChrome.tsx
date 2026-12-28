"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent, type Ref } from "react";
import { cue } from "@/lib/audio";
import { set, useStore } from "@/lib/store";
import ThemeToggle from "./extras/ThemeToggle";
import Logo from "./Logo";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
const navPill = `pill inline-flex min-h-11 items-center ${focusRing}`;
const openContact = () => set({ drawer: true, founder: null });

function magnet(e: PointerEvent<HTMLButtonElement>) {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.transform = `translate(${(e.clientX - r.x - r.width / 2) * 0.2}px, ${(e.clientY - r.y - r.height / 2) * 0.35}px)`;
}

export function ProjectButton() {
  return <button type="button" className={`${navPill} cta`} onPointerMove={magnet} onPointerLeave={(e) => (e.currentTarget.style.transform = "")} onClick={openContact}>Start a Project</button>;
}

const pages = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Founders", href: "/founders" },
] as const;

export function SiteHeader({ currentPage, progress }: { currentPage?: (typeof pages)[number]["href"]; progress?: Ref<HTMLDivElement> }) {
  const muted = useStore((s) => s.muted);
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const show = () => { menu.current?.showModal(); setOpen(true); cue(); };
  const hide = () => menu.current?.close();

  useEffect(() => {
    const wide = matchMedia("(min-width: 768px)");
    const onWide = () => { if (wide.matches) menu.current?.close(); };
    wide.addEventListener("change", onWide);
    return () => wide.removeEventListener("change", onWide);
  }, []);

  const home = currentPage ? "/" : "#";
  const brand = <>
    <img src="/logo-mark.png" alt="" width={629} height={455} className="h-7 w-auto" />
    <img src="/logo-word.png" alt="" width={686} height={165} className="h-4 w-auto" />
  </>;
  const sound = () => { set({ muted: !muted }); cue(); };

  return <header className={`${currentPage ? "sticky" : "fixed inset-x-0"} site-header top-0 z-30 border-b border-ink/10 bg-paper/80 backdrop-blur-xl`}>
    <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 md:px-12">
      <Link href={home} aria-label="NEYDRIX home" className={`flex min-h-11 items-center gap-2 ${focusRing}`}>{brand}</Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm md:flex">
        {[...pages, { label: "About", href: "/about" }].map(({ label, href }) => <Link key={href} href={href} className="nav-link" aria-current={(currentPage as string | undefined) === href ? "page" : undefined}>{label}</Link>)}
      </nav>
      <div className="flex items-center gap-1">
        <ThemeToggle />
        {!currentPage && <button type="button" className={`nav-icon hidden! md:grid! ${focusRing}`} aria-pressed={!muted} aria-label={muted ? "Sound off" : "Sound on"} title={muted ? "Sound off" : "Sound on"} onClick={sound}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5"><path d={muted ? "M11 5 6 9H3v6h3l5 4V5Zm5 4 6 6m0-6-6 6" : "M11 5 6 9H3v6h3l5 4V5Zm4 3a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14"} /></svg>
        </button>}
        <button type="button" className={`pill cta ml-2 hidden! min-h-9 text-sm md:inline-flex! items-center ${focusRing}`} onClick={openContact}>Contact</button>
        <button type="button" className={`nav-icon md:hidden! ${focusRing}`} aria-label="Open menu" aria-haspopup="dialog" aria-expanded={open} onClick={show}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="size-6"><path d="M4 8h16M4 16h16" /></svg>
        </button>
      </div>
    </div>
    {progress && <div ref={progress} aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-studio" style={{ transform: "scaleX(0)" }} />}

    <dialog ref={menu} aria-label="Menu" className="menu" onClose={() => setOpen(false)}>
      <div className="flex h-14 items-center justify-between px-4">
        <span className="flex items-center gap-2">{brand}</span>
        <button type="button" className={`nav-icon ${focusRing}`} aria-label="Close menu" onClick={hide}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="size-6"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </div>
      <nav aria-label="Menu navigation" className="flex flex-col px-7 pt-6 pb-10">
        {[{ label: "Home", href: "/" }, ...pages, { label: "About", href: "/about" }, { label: "FAQ", href: "/faq" }].map(({ label, href }, i) =>
          <Link key={href} href={href} onClick={hide} className="menu-item" style={{ animationDelay: `${60 + i * 45}ms` }} aria-current={(currentPage as string | undefined) === href ? "page" : undefined}>
            {label}<span aria-hidden="true">›</span>
          </Link>)}
        <div className="menu-item border-b-0! gap-3 pt-7" style={{ animationDelay: "340ms" }}>
          <button type="button" className={`pill cta min-h-12 grow text-base ${focusRing}`} onClick={() => { hide(); openContact(); }}>Contact</button>
          {!currentPage && <button type="button" className={`pill min-h-12 text-base ${focusRing}`} aria-pressed={!muted} onClick={sound}>{muted ? "Sound off" : "Sound on"}</button>}
        </div>
      </nav>
    </dialog>
  </header>;
}

const contactMethods = [
  {
    label: "Email us",
    value: "neydrix3@gmail.com",
    href: "mailto:neydrix3@gmail.com",
    icon: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>,
  },
  {
    label: "Call us",
    value: "+91 90926 36488",
    href: "tel:+919092636488",
    icon: <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a12 12 0 0 1-6-6l2-2-2-5Z" />,
  },
];

export function SiteFooter() {
  return <footer id="contact" aria-labelledby="contact-title" className="relative isolate scroll-mt-40 overflow-hidden rounded-3xl border border-white/90 bg-linear-to-br from-studio/12 via-paper to-mint/15 p-5 shadow-lg shadow-ink/5 sm:p-8 lg:p-10">
    <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-12 -z-10 size-72 rounded-full bg-studio/12 blur-2xl" />
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 size-64 rounded-full bg-mint/15 blur-2xl" />
    <div className="mb-6 flex items-center gap-3 sm:gap-4">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white bg-white/75 shadow-sm backdrop-blur-md sm:size-14"><Logo compact /></span>
      <h2 id="contact-title" className="text-3xl leading-none font-extrabold tracking-tighter sm:text-4xl">Tell us your idea.</h2>
    </div>
    <div className="grid gap-3 sm:grid-cols-2">
      {contactMethods.map(({ label, value, href, icon }) => <Link key={href} href={href} className={`group grid min-h-20 min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-white bg-white/70 p-3 text-ink shadow-sm backdrop-blur-xl transition-colors hover:bg-white/95 sm:p-4 ${focusRing}`}>
        <span className="grid size-10 place-items-center rounded-xl bg-studio text-white sm:size-11">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5">{icon}</svg>
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold">{label}</span>
          <span className="block text-base font-extrabold wrap-anywhere group-hover:underline sm:text-lg">{value}</span>
        </span>
        <span aria-hidden="true" className="text-lg font-bold text-studio">↗</span>
      </Link>)}
    </div>
    <div className="mt-5"><ProjectButton /></div>
  </footer>;
}
