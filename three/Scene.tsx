"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { CatmullRomCurve3, PerspectiveCamera, Vector3 } from "three";
import { BOOKMARKS, getState, portalAmount, scroll, useStore, type Quality } from "@/lib/store";
import Laptop, { explodeAmount } from "./Laptop";
import Props from "./Props";

const path = new CatmullRomCurve3([[0, 2.4, 8], [5.5, 3, 5], [-4.5, 4.5, 6.5], [0, 2, 7.5]].map((p) => new Vector3(p[0], p[1], p[2])));
const SERVICE_VIEWS = [[5, 2.5, 5.5], [-5, 2, 5.5], [0, 5.5, 5.5]] as const;
const goal = new Vector3();
const screen = new Vector3(0, 1.28, -1.45);
const front = new Vector3(0, 1.82, 0.68);
const target = new Vector3();
const DPR: Record<Quality, number> = { High: 2, Balanced: 1.5, Lite: 1 };
const PHONE_DPR: Record<Quality, number> = { High: 3, Balanced: 3, Lite: 3 }; // phone screens are 2.5-3.5x dense
const SHARPNESS_STEPS = [3, 2.5, 2]; // never drops below 2x, so it stays crisp

/** Lowers the phone resolution one step when frames stay below about 40 a second. */
function KeepSmooth({ onSlow }: { onSlow: () => void }) {
  const sample = useRef({ time: 0, frames: 0, warmup: 2 });
  useFrame((_, delta) => {
    const s = sample.current;
    if (delta > 0.25) return; // tab was hidden or the scene was paused
    s.time += delta; s.frames++;
    if (s.time < 2) return;
    if (s.warmup > 0) s.warmup--;
    else if (s.frames / s.time < 40) { onSlow(); s.warmup = 1; }
    s.time = 0; s.frames = 0;
  });
  return null;
}

function Rig({ reduced }: { reduced: boolean }) {
  const orbit = useStore((s) => s.orbit);
  useFrame(({ camera, size, pointer, gl }, dt) => {
    const { focus, panel, bookmark } = getState();
    const portal = orbit || bookmark || focus !== null ? 0 : portalAmount();
    gl.domElement.style.opacity = String(1 - portal * 0.9);
    const e = explodeAmount(), aspect = size.width / size.height;
    const pull = (1.1 + e * 0.4) * Math.max(1, 0.85 / aspect);
    target.set(0, 1.1 + e * 0.9, 0);
    if (!orbit) {
      if (bookmark) { const b = BOOKMARKS[bookmark]; goal.set(b[0], b[1], b[2]); }
      else if (focus !== null) { const v = SERVICE_VIEWS[focus]; goal.set(v[0], v[1], v[2]); }
      else {
        path.getPoint(Math.min(Math.max(scroll.p, 0), 1), goal);
        if (!reduced) { goal.x += pointer.x * 0.4; goal.y += pointer.y * 0.25; }
      }
      goal.y -= 1.1;
      if (bookmark === "Logo") goal.multiplyScalar(Math.max(1, 0.85 / aspect));
      else goal.setLength(8 * pull);
      goal.add(target);
      goal.lerp(front, portal);
      target.lerp(screen, portal);
      camera.position.lerp(goal, reduced ? 1 : 1 - Math.exp(-4 * dt));
      camera.lookAt(target);
    }
    else camera.position.sub(target).setLength(8 * pull).add(target);
    const wide = size.width >= 768;
    (camera as PerspectiveCamera).setViewOffset(size.width, size.height, wide ? size.width * (panel ? 0.08 : -(0.2 - e * 0.06)) * (1 - portal) : 0, wide ? 0 : size.height * 0.16 * (1 - portal), size.width, size.height);
  });
  return orbit ? <OrbitControls makeDefault target={[0, 1.1, 0]} enableZoom={false} enablePan={false} /> : null;
}

function StaticLaptop() {
  return <div aria-hidden="true" className="pointer-events-none flex h-full items-start justify-center px-6 pt-[min(28svh,12rem)] md:items-center md:justify-end md:pr-[10vw] md:pt-0">
    <svg viewBox="0 0 320 200" className="w-full max-w-xs md:max-w-md">
      <rect x="47" y="14" width="226" height="150" rx="13" className="fill-ink" />
      <rect x="55" y="22" width="210" height="134" rx="7" className="fill-paper" />
      <image href="/logo.png" x="116" y="45" width="88" height="80" />
      <path d="M47 164h226l38 19H9l38-19Z" className="fill-studio" />
      <path d="M9 183h302v4a9 9 0 0 1-9 9H18a9 9 0 0 1-9-9v-4Z" className="fill-ink" />
      <path d="M132 176h56" className="stroke-paper" strokeWidth="3" strokeLinecap="round" />
    </svg>
  </div>;
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <StaticLaptop /> : this.props.children; }
}

export default function Scene({ quality, reduced }: { quality: Quality; reduced: boolean }) {
  const orbit = useStore((s) => s.orbit);
  const shadows = quality !== "Lite";
  const [covered, setCovered] = useState(false);
  const [phone] = useState(() => matchMedia("(pointer: coarse), (max-width: 767px)").matches);
  const [step, setStep] = useState(0);
  const dpr = phone ? Math.min(devicePixelRatio, PHONE_DPR[quality], SHARPNESS_STEPS[step]) : Math.min(Math.max(devicePixelRatio, 1), DPR[quality]);
  useEffect(() => {
    const root = document.documentElement;
    const watch = new MutationObserver(() => setCovered(root.hasAttribute("data-past-scene")));
    watch.observe(root, { attributeFilter: ["data-past-scene"] });
    return () => watch.disconnect();
  }, []);
  return (
    <SceneBoundary><Canvas frameloop={covered ? "never" : "always"} shadows={shadows} dpr={dpr} gl={{ antialias: true }} camera={{ fov: 42, position: [0, 2.4, 8] }} style={{ touchAction: orbit ? "none" : "pan-y" }}>
      <hemisphereLight args={["#ffffff", "#d6cfc2", 1.6]} />
      <directionalLight position={[4, 7, 5]} intensity={1.6} castShadow={shadows} />
      <Laptop />
      <Props count={quality === "Lite" ? 3 : 6} />
      {shadows && <ContactShadows position={[0, -0.8, 0]} opacity={0.3} scale={14} blur={2.5} resolution={quality === "High" ? 1024 : 256} />}
      <Rig reduced={reduced} />
      {phone && <KeepSmooth onSlow={() => setStep((n) => Math.min(n + 1, SHARPNESS_STEPS.length - 1))} />}
    </Canvas></SceneBoundary>
  );
}
