"use client";
import { useRef, type ReactNode } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Outlines, RoundedBox } from "@react-three/drei";
import { Group, MathUtils, Mesh, Plane, Vector3 } from "three";
import { cue } from "@/lib/audio";
import { getState, portalAmount, useStore } from "@/lib/store";
import { useCanvas } from "./useCanvas";

type Vec = [number, number, number];

function Skin({ color }: { color: string }) {
  const wire = useStore((s) => s.blueprint);
  return <><meshStandardMaterial color={color} roughness={0.9} wireframe={wire} /><Outlines thickness={0.018} color="#111827" /></>;
}
const Box = ({ size, color }: { size: Vec; color: string }) => <RoundedBox args={size} radius={Math.min(...size) / 3}><Skin color={color} /></RoundedBox>;

function Face({ w, h, z, draw }: { w: number; h: number; z: number; draw: (g: CanvasRenderingContext2D, w: number, h: number) => void }) {
  const map = useCanvas(Math.round(w * 256), Math.round(h * 256), draw);
  return <mesh position={[0, 0, z]}><planeGeometry args={[w, h]} /><meshBasicMaterial map={map} transparent toneMapped={false} /></mesh>;
}
const bars = (colors: string[]) => (g: CanvasRenderingContext2D, w: number, h: number) => colors.forEach((c, i) => {
  g.fillStyle = c; g.beginPath(); g.roundRect(8, 8 + i * (h / colors.length), w - 16, h / colors.length - 14, 10); g.fill();
});
const word = (t: string) => (g: CanvasRenderingContext2D, w: number, h: number) => { g.fillStyle = "#fff"; g.font = "800 72px monospace"; g.fillText(t, w / 2, h / 2); };

function Toggle() {
  const knob = useRef<Group>(null);
  const on = useRef(false);
  const flip = () => { on.current = !on.current; cue(on.current ? 800 : 500); };
  useFrame((_, dt) => { if (knob.current) knob.current.position.x = MathUtils.damp(knob.current.position.x, on.current ? 0.22 : -0.22, 10, dt); });
  return <group onClick={flip} onPointerOver={flip}>
    <Box size={[0.95, 0.45, 0.25]} color="#10B981" />
    <group ref={knob} position={[-0.22, 0, 0.16]}><mesh><sphereGeometry args={[0.17, 48, 32]} /><Skin color="#ffffff" /></mesh></group>
  </group>;
}

function Floating({ home, i, children }: { home: Vec; i: number; children: ReactNode }) {
  const ref = useRef<Group>(null);
  const controls = useThree((s) => s.controls) as unknown as { enabled: boolean } | null;
  const sim = useRef({ v: new Vector3(), home: new Vector3(...home), goal: new Vector3(), hit: new Vector3(), plane: new Plane(new Vector3(0, 0, 1), -home[2]), drag: false, size: 1 });
  useFrame(({ raycaster, pointer, camera, clock }, delta) => {
    const m = ref.current, s = sim.current, dt = Math.min(delta, 1 / 30), t = clock.elapsedTime;
    if (!m) return;
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.ray.intersectPlane(s.plane, s.hit);
    s.goal.copy(s.home).y += Math.sin(t + i) * 0.15;
    if (s.drag && hit) s.goal.copy(s.hit);
    else if (hit) {
      const push = 1.3 - m.position.distanceTo(s.hit);
      if (push > 0) s.v.addScaledVector(s.hit.sub(m.position).normalize(), -push * dt * 12);
    }
    s.v.addScaledVector(s.goal.sub(m.position), (s.drag ? 90 : 9) * dt).multiplyScalar(Math.exp(-(s.drag ? 12 : 2.4) * dt));
    m.position.addScaledVector(s.v, dt);
    const n = s.hit.copy(m.position).project(camera);
    const maxX = camera.projectionMatrix.elements[0] < 2 ? 0.86 : 0.76;
    const x = MathUtils.clamp(n.x, -maxX, maxX), y = MathUtils.clamp(n.y, -0.78, 0.6);
    if (x !== n.x || y !== n.y) m.position.copy(n.set(x, y, n.z).unproject(camera));
    m.rotation.set(s.v.y * 0.3, Math.sin(t * 0.6 + i) * 0.35 + s.v.x * 0.3, Math.sin(t * 0.4 + i) * 0.08);
    s.size = MathUtils.damp(s.size, getState().focus === i ? 1.35 + Math.sin(t * 6) * 0.12 : 1, 8, dt);
    m.scale.setScalar(Math.max(s.size * Math.max(1 - portalAmount() * 2.5, 0), 0.001));
  });
  const drop = () => { sim.current.drag = false; if (controls) controls.enabled = true; };
  return <group ref={ref} position={home} onPointerUp={drop} onPointerCancel={drop} onLostPointerCapture={drop}
    onPointerDown={(e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); (e.target as Element).setPointerCapture(e.pointerId); if (controls) controls.enabled = false; sim.current.drag = true; cue(360); }}>
    {children}
  </group>;
}

const HOMES: Vec[] = [[2.5, 2.55, -0.5], [-3.1, 2.4, 0], [2.3, -0.1, 1.4], [-2.8, -0.1, 1], [1.4, 3.4, -2], [-4.2, 0.9, -2]];

export default function Props({ count }: { count: number }) {
  const items = [
    <><Box size={[0.95, 0.75, 0.22]} color="#2563EB" /><Face w={0.85} h={0.5} z={0.12} draw={word("</>")} /></>,
    <><Box size={[0.6, 1.05, 0.14]} color="#FBCFE8" /><Face w={0.48} h={0.85} z={0.08} draw={bars(["#FF6B6B", "#fff", "#fff", "#06B6D4"])} /></>,
    <><Box size={[1.15, 0.85, 0.12]} color="#ffffff" /><Face w={1.02} h={0.72} z={0.07} draw={bars(["#111827", "#F59E0B", "#BAE6FD"])} /></>,
    <>{[-0.27, 0, 0.27].map((y) => <mesh key={y} position={[0, y, 0]}><cylinderGeometry args={[0.38, 0.38, 0.22, 64]} /><Skin color="#10B981" /></mesh>)}</>,
    <><Box size={[0.7, 0.7, 0.7]} color="#F59E0B" /><Face w={0.6} h={0.4} z={0.36} draw={word("API")} /></>,
    <Toggle />,
  ];
  return <>{items.slice(0, count).map((child, i) => <Floating key={i} home={HOMES[i]} i={i}>{child}</Floating>)}</>;
}
