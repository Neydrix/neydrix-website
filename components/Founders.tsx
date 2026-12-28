"use client";

import Image from "next/image";
import { useState } from "react";
import { cue } from "@/lib/audio";
import { FOUNDERS } from "@/lib/founders";
import { set } from "@/lib/store";

const tones = ["bg-studio text-white", "bg-coral text-ink", "bg-mint text-ink"];

// Only real web addresses become links; an empty entry shows "Coming soon".
const portfolio = (url: string): [string, string] => /^https?:\/\//i.test(url) ? ["View portfolio ↗", url] : ["Coming soon", ""];

function Portrait({ founder, index, large }: { founder: (typeof FOUNDERS)[number]; index: number; large: boolean }) {
  const [failed, setFailed] = useState(false);
  return <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-2xl font-extrabold ${large ? "size-24 text-4xl" : "size-16 text-2xl"} ${tones[index]}`} aria-hidden="true">
    {founder.initial}
    {founder.photo && !failed && <Image src={founder.photo} alt="" width={512} height={512} unoptimized className="absolute inset-0 h-full w-full object-cover" onError={() => setFailed(true)} />}
  </span>;
}

export default function Founders({ glass = false }: { glass?: boolean }) {
  return <section id="founders" aria-labelledby="founders-heading" className={glass ? "scroll-mt-24 relative isolate my-10 overflow-hidden rounded-3xl border border-white/80 bg-linear-to-br from-studio/10 via-paper to-mint/15 p-4 sm:my-14 sm:p-8" : "scroll-mt-24"}>
    {glass && <svg aria-hidden="true" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice" fill="none" className="pointer-events-none absolute inset-0 -z-10 h-full w-full">
      <circle cx="140" cy="340" r="165" className="fill-studio/15" />
      <circle cx="505" cy="385" r="150" className="fill-coral/20" />
      <circle cx="835" cy="300" r="190" className="fill-mint/25" />
      <circle cx="835" cy="300" r="215" className="stroke-studio/15" />
      <circle cx="835" cy="300" r="240" className="stroke-studio/15" />
    </svg>}
    <h2 id="founders-heading" className={`${glass ? "text-3xl" : "text-4xl"} mb-6 font-extrabold tracking-tight`}>{glass ? "Meet the team" : "The founders"}</h2>
    <div className="grid gap-4 lg:grid-cols-3">
      {FOUNDERS.map((founder, index) => <article key={founder.name} className={`flex min-w-0 flex-col items-start gap-4 ${glass ? "rounded-3xl border border-white bg-white/65 p-5 shadow-lg shadow-ink/5 backdrop-blur-xl sm:p-6" : "card"}`}>
        <div className="flex w-full items-start justify-between gap-3">
          <Portrait founder={founder} index={index} large={glass} />
          {glass && <span aria-hidden="true" className="rounded-full border border-white bg-white/80 px-3 py-1 text-sm font-bold tabular-nums">0{index + 1}</span>}
        </div>
        <div>
          <h3 className="text-2xl font-extrabold tracking-tight">{founder.name}</h3>
          <p className="mt-1 font-semibold">{founder.role}</p>
        </div>
        <ul aria-label={`${founder.name} toolkit`} className="flex grow flex-wrap content-start gap-2">
          {founder.stack.split(", ").map((tool) => <li key={tool} className="rounded-full border border-ink/15 bg-white/85 px-2.5 py-1 text-sm">{tool}</li>)}
        </ul>
        <dl className="w-full space-y-1 rounded-2xl bg-ink/5 px-3 py-1 text-sm">
          {[["Email", founder.email, `mailto:${founder.email}`], ["Portfolio", ...portfolio(founder.portfolio)], ["Phone", founder.phone, `tel:+91${founder.phone.replace(/\s/g, "")}`]].map(([label, value, href]) => <div key={label} className="flex items-center gap-2">
            <dt className="w-16 shrink-0 font-semibold">{label}</dt>
            <dd className="min-w-0">{href
              ? <a href={href} {...(label === "Portfolio" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex min-h-11 items-center underline wrap-anywhere">{value}</a>
              : <span className="inline-flex min-h-11 items-center opacity-60">{value}</span>}</dd>
          </div>)}
        </dl>
        <div className="flex w-full flex-wrap gap-2">
          <a className="pill cta inline-flex min-h-11 items-center text-sm" rel="noopener noreferrer" onClick={() => cue()}
            href={`mailto:${founder.email}?subject=${encodeURIComponent(`Project enquiry for ${founder.name}`)}&body=${encodeURIComponent(`Hi ${founder.name},\n\nI found you on the NEYDRIX website and would like to talk about a project.\n\n`)}`}>
            Contact {founder.name} <span aria-hidden="true">&nbsp;↗</span>
          </a>
          <button type="button" className="pill inline-flex min-h-11 items-center text-sm" onClick={() => { set({ founder: index, drawer: true }); cue(); }}>Start a brief</button>
        </div>
      </article>)}
    </div>
  </section>;
}
