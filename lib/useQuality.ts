import { useEffect, useState } from "react";
import { useStore, type Quality } from "./store";

export function useQuality() {
  const [env, setEnv] = useState({ narrow: true, reduced: false });
  const chosen = useStore((s) => s.quality);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const small = matchMedia("(max-width: 767px), (pointer: coarse) and (max-width: 1024px), (pointer: coarse) and (max-height: 540px)");
    const update = () => setEnv({ reduced: motion.matches, narrow: small.matches });
    update();
    motion.addEventListener("change", update);
    small.addEventListener("change", update);
    return () => { motion.removeEventListener("change", update); small.removeEventListener("change", update); };
  }, []);
  const quality: Quality = chosen ?? (env.narrow || env.reduced ? "Lite" : "High");
  return { quality, reduced: env.reduced };
}

export function useLowFps(active: boolean) {
  const [low, setLow] = useState(false);
  useEffect(() => {
    if (!active) { setLow(false); return; }
    let id = 0, frames = 0, start = performance.now(), strikes = 0;
    const tick = (now: number) => {
      frames++;
      if (now - start > 2000) {
        strikes = !document.hidden && (frames * 1000) / (now - start) < 35 ? strikes + 1 : 0;
        if (strikes >= 2) setLow(true);
        frames = 0; start = now;
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [active]);
  return low;
}
