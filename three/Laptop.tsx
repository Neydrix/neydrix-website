"use client";
import { Component, Suspense, useEffect, useRef, type ReactNode } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { Group, MathUtils, Mesh, MeshStandardMaterial, Sprite, Vector3 } from "three";
import { cue } from "@/lib/audio";
import { FINISHES, getState, scroll, set, useStore } from "@/lib/store";
import { useCanvas } from "./useCanvas";
import { useLogo } from "./useLogo";
import { useModel } from "./useModel";

const MODEL = process.env.NEXT_PUBLIC_MODEL_URL;
const smooth = MathUtils.smoothstep;
const DECK_HEIGHT = 0.05;
const KEYBOARD_WIDTH = 3.18;
const KEYBOARD_DEPTH = 1.96;
const TEXTURE_WIDTH = 1024;
const TEXTURE_HEIGHT = Math.round(TEXTURE_WIDTH * KEYBOARD_DEPTH / KEYBOARD_WIDTH);
export const explodeAmount = () => (getState().exploded ? 1 : smooth(scroll.p, 0.25, 0.42) * (1 - smooth(scroll.p, 0.55, 0.68)));

function Label({ text, y = 0, chip }: { text: string; y?: number; chip?: [number, number, number] }) {
  const ref = useRef<Sprite>(null);
  const v = useRef(new Vector3());
  const map = useCanvas(512, 96, (g) => {
    g.fillStyle = "#fff"; g.beginPath(); g.roundRect(4, 4, 504, 88, 44); g.fill();
    g.fillStyle = "#111827"; g.fillText(text, 256, 50);
  }, text);
  useFrame(({ camera }) => {
    const s = ref.current;
    if (!s) return;
    s.material.opacity = explodeAmount();
    if (chip) return;
    for (let x = 2.4; x >= 0.6; x -= 0.2) {
      s.position.x = x;
      if (s.getWorldPosition(v.current).project(camera).x < 0.8) break;
    }
  });
  return <sprite ref={ref} position={chip ?? [2.4, y, 0.6]} scale={chip ? [0.85, 0.16, 1] : [1.5, 0.28, 1]} raycast={() => null}><spriteMaterial map={map} transparent opacity={0} depthTest={false} toneMapped={false} /></sprite>;
}

const CHIPS: [number, string][] = [[-1.05, "Spring Boot"], [0, "Auth"], [1.05, "PostgreSQL / Supabase"]];

function Board({ wire }: { wire: boolean }) {
  const pulses = useRef<Group>(null);
  const chips = useRef<Group>(null);
  useFrame(({ clock }) => {
    const g = pulses.current;
    if (!g) return;
    if (chips.current) chips.current.visible = wire || explodeAmount() > 0.05;
    g.visible = wire || explodeAmount() > 0.3;
    g.children.forEach((c, i) => (c.position.x = -1.05 + ((clock.elapsedTime * 0.5 + i / 4) % 1) * 2.1));
  });
  return <>
    <RoundedBox args={[3.2, 0.05, 2]} radius={0.02}><meshStandardMaterial color="#047857" wireframe={wire} /></RoundedBox>
    <group ref={chips}>{CHIPS.map(([x, name]) => <group key={name}>
      <mesh position={[x, 0.05, 0]}><boxGeometry args={[0.55, 0.07, 0.55]} /><meshStandardMaterial color="#111827" wireframe={wire} /></mesh>
      <Label text={name} chip={[x, 0.22, 0.5]} />
    </group>)}</group>
    {[-0.6, 0.6].map((z) => <mesh key={z} position={[0, 0.03, z]}><boxGeometry args={[2.6, 0.015, 0.05]} /><meshStandardMaterial color="#F59E0B" /></mesh>)}
    <group ref={pulses}>{[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, 0.12, 0]}><sphereGeometry args={[0.065, 12, 12]} /><meshBasicMaterial color="#22D3EE" /></mesh>)}</group>
  </>;
}

function Procedural() {
  const color = FINISHES[useStore((s) => s.finish)];
  const wire = useStore((s) => s.blueprint);
  const controls = useThree((s) => s.controls) as unknown as { enabled: boolean } | null;
  const logo = useLogo();
  const keys = useCanvas(TEXTURE_WIDTH, TEXTURE_HEIGHT, (g) => {
    g.fillStyle = "#E5E7EB"; g.fillRect(0, 0, TEXTURE_WIDTH, TEXTURE_HEIGHT);
    const key = (t: string, x: number, y: number, w = 84) => {
      g.fillStyle = "#111827"; g.beginPath(); g.roundRect(x, y, w, 74, 12); g.fill();
      g.fillStyle = "#fff"; g.font = "600 30px system-ui"; g.fillText(t, x + w / 2, y + 38);
    };
    const rows = ["1234567890", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"].map((row) => [...row].map((label) => ({ label, width: 84 })));
    rows.push([{ label: "Ctrl", width: 120 }, { label: "Space", width: 600 }, { label: "Enter", width: 190 }]);
    rows.forEach((row, r) => {
      const gap = 12;
      const width = row.reduce((total, { width }) => total + width, gap * (row.length - 1));
      let x = (TEXTURE_WIDTH - width) / 2;
      row.forEach(({ label, width }) => { key(label, x, 24 + r * 88, width); x += width + gap; });
    });
    g.fillStyle = "#cbd5e1"; g.beginPath(); g.roundRect((TEXTURE_WIDTH - 360) / 2, 476, 360, 128, 20); g.fill();
  });
  const layers = useRef<(Group | null)[]>([]);
  const lid = useRef<Group>(null);
  const led = useRef<Mesh>(null);
  const ledAt = useRef(-9);
  const drag = useRef<{ y: number; from: number; moved: boolean } | null>(null);

  useFrame(({ clock }, dt) => {
    const e = explodeAmount(), s = getState();
    layers.current.forEach((l, i) => l && (l.position.y = MathUtils.damp(l.position.y, i * (0.04 + e * 0.6), 6, dt)));
    const open = s.lid ?? (s.orbit || s.exploded || s.bookmark ? 1 : 0.55 + 0.45 * smooth(scroll.p, 0, 0.2));
    if (lid.current) lid.current.rotation.x = MathUtils.damp(lid.current.rotation.x, MathUtils.lerp(Math.PI / 2, -0.25, open), 7, dt);
    const age = clock.elapsedTime - ledAt.current;
    if (led.current) led.current.scale.setScalar(age < 1.5 ? 1 + Math.abs(Math.sin(age * 8)) : 1);
    (led.current?.material as MeshStandardMaterial | undefined)?.emissive.set(age < 1.5 ? "#34D399" : "#000000");
  });
  const clock = useThree((s) => s.clock);
  const layer = (i: number) => (el: Group | null) => { layers.current[i] = el; };
  const release = () => { drag.current = null; if (controls) controls.enabled = true; };

  return <group>
    <group ref={layer(0)}>
      <RoundedBox args={[3.6, 0.14, 2.4]} radius={0.05} castShadow onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); ledAt.current = clock.elapsedTime; cue(900, 0.15); }}><meshStandardMaterial color={color} wireframe={wire} /></RoundedBox>
      <mesh ref={led} position={[1.4, 0, 1.22]}><sphereGeometry args={[0.035, 12, 12]} /><meshStandardMaterial color="#9CA3AF" /></mesh>
      <Label text="Base" />
    </group>
    <group ref={layer(1)}><Board wire={wire} /><Label text="Backend Core" /></group>
    <group ref={layer(2)}>
      <RoundedBox args={[3.4, DECK_HEIGHT, 2.2]} radius={0.02}><meshStandardMaterial color="#9CA3AF" wireframe={wire} /></RoundedBox>
      <mesh position={[0, DECK_HEIGHT / 2, 0]} rotation-x={-Math.PI / 2} visible={!wire}>
        <planeGeometry args={[KEYBOARD_WIDTH, KEYBOARD_DEPTH]} />
        <meshBasicMaterial map={keys} toneMapped={false} polygonOffset polygonOffsetFactor={-1} polygonOffsetUnits={-1} />
      </mesh>
      <Label text="UI Layer" />
    </group>
    <group ref={layer(3)}>
      <mesh position={[0, 0.02, -1.15]} rotation-z={Math.PI / 2}
        onPointerDown={(e) => { e.stopPropagation(); (e.target as Element).setPointerCapture(e.pointerId); if (controls) controls.enabled = false; drag.current = { y: e.clientY, from: getState().lid ?? 1, moved: false }; }}
        onPointerMove={(e) => { const d = drag.current; if (!d || Math.abs(e.clientY - d.y) < 4) return; d.moved = true; set({ lid: MathUtils.clamp(d.from + (d.y - e.clientY) / 180, 0, 1) }); }}
        onPointerUp={() => { if (drag.current && !drag.current.moved) set({ lid: drag.current.from > 0.5 ? 0 : 1 }); release(); cue(420); }}
        onPointerCancel={release}>
        <cylinderGeometry args={[0.09, 0.09, 3, 48]} /><meshStandardMaterial color="#374151" wireframe={wire} />
      </mesh>
      <group ref={lid} position={[0, 0, -1.15]} rotation-x={0.4}>
        <RoundedBox args={[3.6, 2.4, 0.1]} radius={0.04} position={[0, 1.2, 0]} castShadow><meshStandardMaterial color={color} wireframe={wire} /></RoundedBox>
        <mesh position={[0, 1.2, 0.056]}><planeGeometry args={[3.38, 2.2]} /><meshBasicMaterial color={wire ? color : "#FAF9F6"} wireframe={wire} toneMapped={false} /></mesh>
        <mesh position={[0, 1.2, 0.062]} visible={!wire}><planeGeometry args={[1.97, 1.8]} /><meshBasicMaterial map={logo} transparent toneMapped={false} /></mesh>
      </group>
      <Label text="Screen" y={1.2} />
    </group>
  </group>;
}

function Gltf({ url }: { url: string }) {
  const { scene } = useModel(url);
  const color = FINISHES[useStore((s) => s.finish)], wire = useStore((s) => s.blueprint);
  useEffect(() => {
    scene.traverse((o) => {
      const m = (o as Mesh).material as MeshStandardMaterial | undefined;
      if (m?.name === "body") m.color.set(color);
      if (m) m.wireframe = wire;
    });
  }, [scene, color, wire]);
  useEffect(() => { scene.children.forEach((c) => (c.userData.y ??= c.position.y)); }, [scene]);
  useFrame(() => scene.children.forEach((c, i) => (c.position.y = (c.userData.y ?? 0) + i * explodeAmount() * 0.6)));
  return <primitive object={scene} dispose={null} />;
}

class Fallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <Procedural /> : this.props.children; }
}

export default function Laptop() {
  if (!MODEL) return <Procedural />;
  return <Fallback><Suspense fallback={<Procedural />}><Gltf url={MODEL} /></Suspense></Fallback>;
}
