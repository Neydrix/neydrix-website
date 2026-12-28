"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cue } from "@/lib/audio";
import { FINISHES, getState, readUrl, scroll, set, useStore } from "@/lib/store";
import { useLowFps, useQuality } from "@/lib/useQuality";
import Configurator from "./Configurator";
import Drawer from "./Drawer";
import Founders from "./Founders";
import { ProjectButton, SiteFooter, SiteHeader } from "./SiteChrome";
import Work from "./Work";

const Scene = dynamic(() => import("@/three/Scene"), { ssr: false });
const STAGES = [
  ["We build things people enjoy using.", "A three-founder studio for web, mobile and UI/UX."],
  ["Open it up", "Good products start with a screen that makes sense."],
  ["Every layer, considered", "Screen, UI layer, backend core and base are planned together."],
  ["Put back together", "One team ships the whole thing, so nothing gets lost in handover."],
];
const SERVICES = [
  ["Web Development", "Fast, responsive sites, portals and dashboards.", "bg-studio text-white"],
  ["Mobile Apps", "Smooth app experiences connected to a secure API.", "bg-coral"],
  ["UI/UX Design", "Clickable prototypes and consistent design systems.", "bg-mint"],
];
const STEPS = [["Idea", "We agree on goals and scope."], ["Design", "You try the prototype."], ["Build", "You see regular demos."], ["Launch", "We ship and support it."]];
const TABS = {
  Web: [
    ["Dashboard", "Real-time metrics, charts & active users", "Next.js SSR · Live query cache"],
    ["Orders", "Status tracking, filters & bulk export", "Paginated table · Instant search"],
    ["Settings", "Role permissions, billing & preferences", "RBAC guards · Audit-ready logs"],
  ],
  Mobile: [
    ["Home feed", "Gesture scrolling & personalized cards", "React Native · Offline-first sync"],
    ["Push alerts", "Real-time order & status notifications", "FCM / APNs · Deep-link routing"],
    ["Profile", "Saved items, history & device sessions", "Biometric auth · Encrypted storage"],
  ],
  API: [
    ["POST /auth/login", "Verifies credentials & issues access token", "200 OK · JWT + Refresh cookie"],
    ["GET /orders", "Fetches filtered orders with pagination", "200 OK · Indexed PostgreSQL query"],
    ["POST /api/v1/leads", "Validates & stores new project inquiries", "Draft / Lead payload"],
  ],
};

function Workspace() {
  const [tab, setTab] = useState<keyof typeof TABS>("Web");
  return <div className="workspace card w-full max-w-3xl">
    <h2 className="text-3xl font-extrabold tracking-tight">Inside the screen</h2>
    <div className="my-4 flex gap-2">{(Object.keys(TABS) as (keyof typeof TABS)[]).map((t) => <button key={t} className="pill" aria-pressed={tab === t} onClick={() => { setTab(t); cue(); }}>{t}</button>)}</div>
    <div className="grid auto-rows-fr gap-2 md:grid-cols-3 md:gap-3">{TABS[tab].map(([title, detail, status], i) => <div key={title} className="flex min-w-0 flex-col rounded-2xl p-3 text-white md:min-h-36 md:p-4" style={{ background: ["#2563EB", "#0e7490", "#111827"][i] }}>
      <h3 className="font-bold wrap-anywhere">{title}</h3>
      <p className="mt-1 text-xs leading-snug md:mt-3">{detail}</p>
      <p className="mt-auto pt-2"><span className="inline-block rounded-md bg-black/35 px-2 py-1 font-mono text-[11px] leading-snug">{status}</span></p>
    </div>)}</div>
    <p className="mt-3 text-sm">A sample workspace preview.</p>
  </div>;
}

export default function Experience() {
  const story = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const workspace = useRef<HTMLDivElement>(null);
  const focusY = useRef(0);
  const { quality, reduced } = useQuality();
  const finish = useStore((s) => s.finish), focus = useStore((s) => s.focus);
  const bookmark = useStore((s) => s.bookmark);
  const low = useLowFps(quality !== "Lite");

  useEffect(() => { focusY.current = scrollY; }, [bookmark]);
  useEffect(() => {
    readUrl();
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target as Element).closest("input, textarea, select, dialog")) return;
      const k = e.key.toLowerCase();
      if (k === "r") set({ orbit: false, focus: null, bookmark: null, lid: null });
      if (k === "e") set({ exploded: !getState().exploded, lid: null });
      if (k === "escape") set({ drawer: false, panel: false });
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--accent", FINISHES[finish]);
    root.setProperty("--on-accent", finish === "Blue" ? "#fff" : "#111827");
    return () => { root.removeProperty("--accent"); root.removeProperty("--on-accent"); };
  }, [finish]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      const { focus, bookmark, lid } = getState();
      if ((focus !== null || bookmark || lid !== null) && Math.abs(scrollY - focusY.current) > 150) { focusY.current = scrollY; set({ focus: null, bookmark: null, lid: null }); }
    };
    const onHover = (e: Event) => {
      const el = (e.target as Element).closest("button, a");
      if (el && !el.contains((e as MouseEvent).relatedTarget as Node | null)) cue(700, 0.03);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerover", onHover);
    return () => { removeEventListener("scroll", onScroll); document.removeEventListener("pointerover", onHover); };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(scroll, { p: 1, ease: "none", scrollTrigger: { trigger: story.current, start: "top top", end: "bottom bottom", scrub: reduced ? true : 0.6 } });
      if (!reduced) gsap.utils.toArray<HTMLElement>(".stage").slice(1).forEach((el) =>
        gsap.from(el, { x: -60, opacity: 0, scrollTrigger: { trigger: el, start: "top 75%", toggleActions: "play none none reverse" } }));
      if (!reduced) gsap.fromTo(workspace.current, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, scrollTrigger: { trigger: workspace.current?.parentElement, start: "top -10%", end: "top -60%", scrub: true } });
      gsap.to(scroll, { exit: 1, ease: "none", scrollTrigger: { trigger: document.getElementById("services"), start: "top bottom", end: "top 40%", scrub: true } });
    }, story);
    return () => ctx.revert();
  }, [reduced]);

  return <>
    <div className="fixed inset-0"><Scene quality={quality} reduced={reduced} /></div>
    <SiteHeader progress={progress} />
    {low && <button className="pill fixed bottom-20 right-4 z-30 bg-honey!" onClick={() => set({ quality: "Lite" })}>Frame rate is low. Switch to Lite</button>}

    <main className="pointer-events-none relative z-10">
      <div ref={story}>{STAGES.map(([title, body], i) => <section key={title} className="relative flex min-h-screen items-end px-4 pb-24 md:items-center md:px-12 md:pb-0">
        <div className="stage card max-w-md">
          {i === 0 ? <h1 className="text-5xl font-extrabold leading-none tracking-tighter md:text-6xl">{title}</h1> : <h2 className="text-3xl font-extrabold tracking-tight">{title}</h2>}
          <p className="my-4 text-lg">{body}</p>
          {i === 0 && <ProjectButton />}
        </div>
        {i === 0 && <a href="#services" className="pill absolute bottom-5 left-1/2 -translate-x-1/2 motion-safe:animate-bounce">Scroll to explore ↓</a>}
      </section>)}
        <section className="flex min-h-[180vh] items-end justify-center px-4 py-10"><div ref={workspace} className="pointer-events-auto sticky bottom-10 flex w-full justify-center"><Workspace /></div></section>
      </div>

      <section id="services" className="scroll-mt-24 flex min-h-screen flex-col justify-end gap-3 px-4 py-24 md:justify-center md:px-12">
        <h2 className="pill w-fit text-3xl font-extrabold tracking-tight">What we do</h2>
        {SERVICES.map(([name, text, tone], i) => <button key={name} aria-pressed={focus === i} onClick={() => { focusY.current = scrollY; set({ focus: i, orbit: false, bookmark: null }); cue(520); }}
          className={`pointer-events-auto max-w-sm rounded-3xl p-5 text-left shadow-lg transition-transform hover:-translate-y-1 aria-pressed:ring-4 aria-pressed:ring-ink ${tone}`}>
          <span className="block text-2xl font-bold">{name}</span><span>{text}</span>
        </button>)}
      </section>

      <div className="pointer-events-auto space-y-24 bg-paper px-4 py-24 md:px-12">
        <Work />
        <section><h2 className="mb-8 text-4xl font-extrabold tracking-tighter">How we work</h2>
          <ol className="grid gap-4 md:grid-cols-4">{STEPS.map(([name, text], i) => <li key={name} className="card border-t-8" style={{ borderColor: Object.values(FINISHES)[i] }}><h3 className="text-xl font-bold">{i + 1}. {name}</h3><p>{text}</p></li>)}</ol>
        </section>
        <Founders />
        <SiteFooter />
      </div>
    </main>
    <Configurator quality={quality} />
    <Drawer />
  </>;
}
