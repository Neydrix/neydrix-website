"use client";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { cue } from "@/lib/audio";

const Pill = ({ children, tone = "bg-ink/5" }: { children: ReactNode; tone?: string }) => <span className={`rounded-full px-2 py-1 text-xs font-bold ${tone}`}>{children}</span>;
const control = "pill min-h-11 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

type Project = {
  name: string; organization?: string; tags: string[]; problem: string; built: string;
} & ({ screenshot: string } | { title: string; bar: string; body: (mobile: boolean) => ReactNode });

const PROJECTS: Project[] = [
  { name: "Student On-duty Tracker", organization: "SRM Institute of Science and Technology",
    screenshot: "/student-on-duty-tracker.webp", tags: ["Student portal", "On-duty requests", "Approval tracking"],
    problem: "Students need one place to submit on-duty requests and check their approval status.",
    built: "A portal for students to submit on-duty requests, track mentor approvals, and view official event activity records." },
  { name: "KRIVE Fashions", title: "KRIVE", bar: "bg-rose-900", tags: ["E-commerce", "Catalog", "Checkout flow"],
    problem: "Saree shoppers need to browse by fabric and occasion, not just by price.", built: "A saree-first storefront with visual catalog browsing and a simple cart.",
    body: (m: boolean) => <div className={`grid gap-2 ${m ? "grid-cols-2" : "grid-cols-3"}`}>{["#be185d", "#0f766e", "#b45309"].slice(0, m ? 2 : 3).map((c, i) => <div key={c}><div className="h-28 rounded-lg" style={{ background: `repeating-linear-gradient(115deg, ${c} 0 12px, #fbbf24 12px 15px)` }} />{["Silk", "Cotton", "Festive"][i]}</div>)}</div> },
  { name: "SRM Grievance Portal (Web Page)", title: "Grievances", bar: "bg-blue-900", tags: ["Role-based access", "Ticket tracking", "Admin view"],
    problem: "Students need to raise an issue and see where it stands.", built: "A web portal for students to report issues, track their status, and communicate with mentors.",
    body: () => <>{[["Hostel water", "Open", "bg-amber-200"], ["Library card", "In review", "bg-blue-200"], ["Lab system", "Resolved", "bg-emerald-200"]].map(([a, b, c]) => <div key={a} className="flex justify-between rounded-lg bg-white p-2 shadow-sm"><span>{a}</span><Pill tone={c}>{b}</Pill></div>)}</> },
  { name: "AI Viva Platform", title: "Viva session", bar: "bg-indigo-900", tags: ["AI feedback", "Voice practice", "Question bank"],
    problem: "Oral exams are hard to practise alone and it is even harder when there is no one to ask queries.", built: "Timed viva sessions with AI-assisted feedback on answers.",
    body: () => <><b className="block">How does an index speed up a query?</b><div className="flex h-16 items-end gap-1">{Array.from({ length: 20 }, (_, i) => <i key={i} className="flex-1 rounded bg-indigo-500" style={{ height: `${20 + ((i * 37) % 80)}%` }} />)}</div><Pill tone="bg-rose-200">Recording</Pill></> },
];

function Card({ p }: { p: Project }) {
  const [mobile, setMobile] = useState(false);
  const [built, setBuilt] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  return <article className="card flex min-w-0 flex-col gap-3">
    {"screenshot" in p ? <>
      <div className="flex h-60 items-center justify-center overflow-hidden rounded-2xl bg-blue-50 p-2">
        {imageFailed ? <p className="p-4 text-center text-sm">Project screenshot unavailable.</p> :
          <Image src={p.screenshot} alt="Student On-duty Tracker portal with sign-in options for students, mentors, and heads of department" width={1600} height={916} sizes="(min-width: 1280px) 540px, (min-width: 768px) 45vw, 90vw" className="h-full w-full object-contain" onError={() => setImageFailed(true)} />}
      </div>
      <a href={p.screenshot} target="_blank" rel="noopener noreferrer" className={`${control} inline-flex items-center gap-2 self-start`} aria-label="View screenshot (opens in a new tab)">View screenshot <span aria-hidden="true">↗</span></a>
    </> : <>
      <div className="flex h-60 items-center justify-center rounded-2xl bg-ink/5 p-2">
      <div className={`h-full overflow-hidden border-ink bg-paper text-sm motion-safe:transition-all motion-safe:duration-300 ${mobile ? "w-48 rounded-3xl border-4" : "w-full rounded-xl border"}`}>
        <div className={`flex justify-between px-3 py-2 font-bold text-white ${p.bar}`}><span>{p.title}</span><span>☰</span></div>
        <div className="space-y-2 p-2">{p.body(mobile)}</div>
      </div>
      </div>
      <button type="button" className={`${control} self-start`} aria-pressed={mobile} onClick={() => { setMobile(!mobile); cue(); }}>Mobile preview</button>
    </>}
    <div>
      <h3 className="text-xl font-bold">{p.name}</h3>
      {p.organization && <p className="mt-1 text-sm font-semibold">{p.organization}</p>}
    </div>
    <div className="flex flex-wrap gap-1">{p.tags.map((t) => <Pill key={t}>{t}</Pill>)}</div>
    <div className="flex flex-wrap gap-2">{["Problem", "What we built"].map((t, i) => <button type="button" key={t} className={control} aria-pressed={built === !!i} onClick={() => { setBuilt(!!i); cue(); }}>{t}</button>)}</div>
    <p aria-live="polite">{built ? p.built : p.problem}</p>
  </article>;
}

export default function Work({ dedicated = false }: { dedicated?: boolean }) {
  return <section id="work" aria-labelledby="work-heading" className={dedicated ? "py-10 sm:py-14" : "scroll-mt-24"}><h2 id="work-heading" className={`${dedicated ? "text-3xl" : "text-4xl"} mb-6 font-extrabold tracking-tight`}>{dedicated ? "Project showcases" : "Our work"}</h2>
    <div className="grid gap-5 md:grid-cols-2">{PROJECTS.map((p) => <Card key={p.name} p={p} />)}</div>
  </section>;
}
