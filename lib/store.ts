import { useSyncExternalStore } from "react";

export const FINISHES = { Blue: "#2563EB", Cyan: "#06B6D4", Coral: "#FF6B6B", Mint: "#10B981", Amber: "#F59E0B" } as const;
export const BOOKMARKS = { Overview: [0, 2.4, 8], Layers: [6, 3.5, 5.5], Logo: [0, 1.8, 5.2] } as const;
export type Finish = keyof typeof FINISHES;
export type Bookmark = keyof typeof BOOKMARKS;
export type Quality = "High" | "Balanced" | "Lite";
export interface State {
  finish: Finish; orbit: boolean; exploded: boolean; blueprint: boolean; muted: boolean; focus: number | null;
  quality: Quality | null; drawer: boolean; panel: boolean; lid: number | null; bookmark: Bookmark | null; founder: number | null;
}

const initial: State = { finish: "Blue", orbit: false, exploded: false, blueprint: false, muted: true, focus: null, quality: null, drawer: false, panel: false, lid: null, bookmark: null, founder: null };
let state = initial;
const subs = new Set<() => void>();

export function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  if ("finish" in patch || "exploded" in patch || "blueprint" in patch) {
    const url = new URL(location.href);
    url.searchParams.set("finish", state.finish);
    url.searchParams.set("exploded", String(Number(state.exploded)));
    url.searchParams.set("blueprint", String(Number(state.blueprint)));
    history.replaceState(history.state, "", url);
  }
  subs.forEach((f) => f());
}
export function readUrl() {
  const q = new URLSearchParams(location.search), finish = q.get("finish");
  state = { ...state, finish: finish && Object.hasOwn(FINISHES, finish) ? (finish as Finish) : state.finish, exploded: q.get("exploded") === "1", blueprint: q.get("blueprint") === "1" };
  subs.forEach((f) => f());
}
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const useStore = <T,>(pick: (s: State) => T) => useSyncExternalStore(subscribe, () => pick(state), () => pick(initial));
export const getState = () => state;
export const scroll = { p: 0, exit: 0 };
export function portalAmount() {
  const t = Math.min(Math.max((scroll.p - 0.7) / 0.2, 0), 1);
  return t * t * (3 - 2 * t) * (1 - scroll.exit);
}
