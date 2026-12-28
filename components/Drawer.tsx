"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { cue } from "@/lib/audio";
import { set, useStore } from "@/lib/store";
import { FOUNDERS } from "@/lib/founders";

const EMAIL = "neydrix3@gmail.com", PHONE = "9092636488";
const SCOPES = ["Landing Site", "Web App + Admin", "Mobile + Backend", "Maintenance"];
const TIMES = ["2-4 weeks", "1-2 months", "3+ months", "Flexible"];
const action = "pill px-5 py-3 text-sm";

export default function Drawer() {
  const open = useStore((s) => s.drawer), founder = useStore((s) => s.founder);
  const ref = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "", scope: SCOPES[0], timeline: TIMES[3] });
  const [done, setDone] = useState(false);
  const [note, setNote] = useState("");
  const who = founder === null ? null : FOUNDERS[founder];

  useEffect(() => { if (open) ref.current?.showModal(); else ref.current?.close(); }, [open]);
  useEffect(() => { if (who) { setForm((f) => ({ ...f, scope: who.scope })); setDone(false); } }, [who]);

  const to = { email: who?.email ?? EMAIL, phone: (who?.phone ?? PHONE).replace(/\s/g, "") };
  const brief = `NEYDRIX project brief\nFor: ${who?.name ?? "NEYDRIX team"}\nScope: ${form.scope}\nTimeline: ${form.timeline}\nFrom: ${form.name} <${form.email}>\n\n${form.message}`;
  const copy = async (label: string, text: string) => {
    try { await navigator.clipboard.writeText(text); setNote(`${label} copied`); cue(880); }
    catch { setNote(`Copy failed. Select it manually: ${text}`); }
  };
  const field = (key: "name" | "email" | "message") => ({ value: form[key], required: true, className: "field mt-1", onChange: (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value }) });
  const chips = (key: "scope" | "timeline", list: string[]) => <fieldset><legend className="mb-2 font-bold capitalize">{key}</legend><div className="flex flex-wrap gap-2">{list.map((v) => <button type="button" key={v} className={action} aria-pressed={form[key] === v} onClick={() => { setForm({ ...form, [key]: v }); cue(); }}>{v}</button>)}</div></fieldset>;
  const submit = (e: FormEvent) => { e.preventDefault(); setDone(true); cue(1000, 0.2); };

  return <dialog ref={ref} onClose={() => set({ drawer: false })} aria-label="Start a project" className="drawer">
    <div className="space-y-5 p-5 pb-[max(2rem,env(safe-area-inset-bottom))] sm:p-8">
      <div className="flex items-center justify-between gap-3"><h2 className="text-3xl font-extrabold tracking-tight">Start a project</h2><button className={action} onClick={() => set({ drawer: false })}>Close</button></div>
      {who && <p className="rounded-2xl bg-white p-4">You’re asking <b>{who.name}</b>, {who.role}. {who.hint}</p>}
      <div className="flex flex-wrap gap-3">{[EMAIL, PHONE].map((v) => <button key={v} className={action} onClick={() => copy(v, v)}>Copy {v}</button>)}</div>
      <form onSubmit={submit} onInput={() => setDone(false)} className="space-y-4">
        {chips("scope", SCOPES)}{chips("timeline", TIMES)}
        <label className="block">Name<input {...field("name")} /></label>
        <label className="block">Email<input type="email" {...field("email")} /></label>
        <label className="block">Project details<textarea rows={4} placeholder={who?.hint ?? "What are you building?"} {...field("message")} /></label>
        <button className={`${action} cta`}>Create brief</button>
      </form>
      {done && <div className="space-y-3 rounded-2xl bg-white p-4">
        <p className="font-bold">Your brief is ready. It has not been sent yet.</p>
        <p className="text-sm wrap-anywhere">Goes to {who?.name ?? "the studio"}: {to.email}</p>
        <pre className="whitespace-pre-wrap text-xs">{brief}</pre>
        <div className="flex flex-wrap gap-3">
          <a className={`${action} cta`} target="_blank" rel="noopener noreferrer" href={`https://wa.me/91${to.phone}?text=${encodeURIComponent(brief)}`}>Send on WhatsApp</a>
          <a className={action} href={`mailto:${to.email}?subject=${encodeURIComponent(form.scope + " inquiry")}&body=${encodeURIComponent(brief)}`}>Send by email</a>
          <button className={action} onClick={() => copy("Brief", brief)}>Copy brief</button>
        </div>
      </div>}
      <p role="status" className="text-sm">{note}</p>
    </div>
  </dialog>;
}
