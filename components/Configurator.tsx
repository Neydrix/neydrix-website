"use client";
import { useState } from "react";
import { cue } from "@/lib/audio";
import { BOOKMARKS, FINISHES, getState, set, type Bookmark, useStore, type Finish, type Quality } from "@/lib/store";

export default function Configurator({ quality }: { quality: Quality }) {
  const open = useStore((s) => s.panel), muted = useStore((s) => s.muted);
  const setOpen = (panel: boolean) => set({ panel });
  const [note, setNote] = useState("");
  const finish = useStore((s) => s.finish), orbit = useStore((s) => s.orbit);
  const exploded = useStore((s) => s.exploded), blueprint = useStore((s) => s.blueprint);

  const copy = async () => {
    const s = getState();
    const json = JSON.stringify({ studio: "NEYDRIX", theme: { name: s.finish, hex: FINISHES[s.finish] }, orbit: s.orbit, exploded: s.exploded, blueprint: s.blueprint, quality, contact: { email: "neydrix3@gmail.com", phone: "9092636488" } }, null, 2);
    try { await navigator.clipboard.writeText(json); setNote("Build summary copied"); }
    catch { setNote(json); }
    cue(880);
  };
  const toggles = [["360° orbit", orbit, "orbit"], ["Exploded view", exploded, "exploded"], ["Blueprint", blueprint, "blueprint"]] as const;

  if (!open) return <button className="pill fixed bottom-4 right-4 z-30" onClick={() => { setOpen(true); cue(); }}>Customize the laptop</button>;

  return <aside aria-label="Studio configurator" className="card fixed inset-x-3 bottom-3 z-30 max-h-[70dvh] space-y-3 overflow-auto md:left-auto md:right-4 md:w-80">
    <div className="flex items-center justify-between"><h2 className="font-bold">Make it yours</h2><button className="pill" onClick={() => setOpen(false)}>Close</button></div>
    <div className="flex gap-3">{(Object.keys(FINISHES) as Finish[]).map((f) => <button key={f} aria-label={f} aria-pressed={finish === f} onClick={() => { set({ finish: f }); cue(660); }} className="h-10 w-10 rounded-full border-4 border-white shadow aria-pressed:border-ink" style={{ background: FINISHES[f] }} />)}</div>
    <div className="flex flex-wrap gap-2">{toggles.map(([label, on, key]) => <button key={key} className="pill" aria-pressed={on} onClick={() => { set({ [key]: !on, focus: null, bookmark: null, lid: null }); cue(300, 0.12); }}>{label}</button>)}</div>
    <div className="flex flex-wrap gap-2" role="group" aria-label="Camera">{(Object.keys(BOOKMARKS) as Bookmark[]).map((b) => <button key={b} className="pill" onClick={() => { set({ bookmark: b, orbit: false, focus: null, lid: null, exploded: b === "Layers" }); cue(440); }}>{b}</button>)}</div>
    <p className="text-xs">Keys: R resets the camera, E toggles layers.</p>
    <div className="flex gap-2" role="group" aria-label="Quality">{(["High", "Balanced", "Lite"] as const).map((q) => <button key={q} className="pill" aria-pressed={quality === q} onClick={() => { set({ quality: q }); cue(); }}>{q}</button>)}</div>
    <button className="pill" aria-pressed={!muted} onClick={() => { set({ muted: !muted }); cue(); }}>{muted ? "Sound off" : "Sound on"}</button>
    <button className="pill" onClick={copy}>Copy build summary</button>
    <p role="status" className="max-h-28 overflow-auto whitespace-pre-wrap text-xs">{note}</p>
  </aside>;
}
