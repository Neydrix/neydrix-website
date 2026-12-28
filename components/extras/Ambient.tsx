"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; r: number; depth: number; phase: number; dx: number; dy: number; color: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; color: number };

const GLITTER = ["#eab308", "#ec4899", "#8b5cf6", "#06b6d4", "#f97316"]; // light theme
const STARLIGHT = ["#e0ecff", "#93c5fd", "#fde68a", "#c4b5fd", "#e0ecff"]; // dark theme

// Each sparkle shape is drawn once, then stamped every frame (much cheaper on phones).
function sprite(color: string, sparkle: boolean) {
  const c = document.createElement("canvas");
  c.width = c.height = 48;
  const g = c.getContext("2d")!;
  g.translate(24, 24);
  const halo = g.createRadialGradient(0, 0, 0, 0, 0, 24);
  halo.addColorStop(0, `${color}88`); halo.addColorStop(1, `${color}00`);
  g.fillStyle = halo; g.fillRect(-24, -24, 48, 48);
  g.fillStyle = color; g.beginPath();
  if (sparkle) {
    g.moveTo(0, -22);
    g.quadraticCurveTo(3, -3, 22, 0); g.quadraticCurveTo(3, 3, 0, 22);
    g.quadraticCurveTo(-3, 3, -22, 0); g.quadraticCurveTo(-3, -3, 0, -22);
  } else g.arc(0, 0, 7, 0, 6.2832);
  g.fill();
  return c;
}

/** Twinkling stars (dark) or falling glitter (light), with a sparkle trail. Purely decorative. */
export default function Ambient() {
  const ref = useRef<HTMLCanvasElement>(null);
  const path = usePathname();

  useEffect(() => {
    const canvas = ref.current, g = canvas?.getContext("2d");
    if (!canvas || !g) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const phone = matchMedia("(pointer: coarse), (max-width: 767px)").matches;
    const sprites = { dark: STARLIGHT.map((c, i) => sprite(c, i === 2)), light: GLITTER.map((c) => sprite(c, true)) };
    let dots: Dot[] = [], sparks: Spark[] = [], w = 0, h = 0, id = 0, last = 0, lastSpark = 0;
    let comet: { x: number; y: number; life: number } | null = null, nextComet = 2;
    const mouse = { x: -999, y: -999, px: 0, py: 0, tx: 0, ty: 0 };
    const animate = () => !reduced.matches; // the device's "reduce motion" setting is the only off switch

    const resize = () => {
      // A phone's address bar changes the height while scrolling; do not rebuild for that.
      if (w === innerWidth && Math.abs(h - innerHeight) < 160) return;
      const ratio = Math.min(devicePixelRatio || 1, phone ? 2 : 1.5);
      w = innerWidth; h = innerHeight + (phone ? 120 : 0);
      canvas.width = w * ratio; canvas.height = h * ratio;
      canvas.style.height = `${h}px`;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      h = canvas.height / ratio;
      const count = phone ? 36 : Math.min(Math.round((w * h) / 9000), 150);
      dots = Array.from({ length: count }, (_, i) => {
        const depth = 0.25 + Math.random() * 0.75;
        return { x: Math.random() * w, y: Math.random() * h, r: 0.6 + depth * 1.9, depth, phase: Math.random() * 6.28, dx: 0, dy: 0, color: i % 5 };
      });
      draw(performance.now(), 0);
    };

    const stamp = (image: HTMLCanvasElement, x: number, y: number, size: number, alpha: number) => {
      g.globalAlpha = Math.max(0, Math.min(alpha, 1));
      g.drawImage(image, x - size / 2, y - size / 2, size, size);
    };

    const draw = (now: number, dt: number) => {
      const dark = document.documentElement.classList.contains("dark");
      const set = dark ? sprites.dark : sprites.light;
      const t = now / 1000, ease = 1 - Math.exp(-4 * dt), decay = Math.exp(-3 * dt);
      mouse.px += (mouse.tx - mouse.px) * ease;
      mouse.py += (mouse.ty - mouse.py) * ease;
      g.clearRect(0, 0, w, h);
      if (!phone && mouse.x > -999) {
        const glow = g.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 280);
        glow.addColorStop(0, dark ? "rgba(96,165,250,.18)" : "rgba(236,72,153,.12)");
        glow.addColorStop(1, "rgba(96,165,250,0)");
        g.globalAlpha = 1; g.fillStyle = glow;
        g.fillRect(mouse.x - 280, mouse.y - 280, 560, 560);
      }
      for (const d of dots) {
        if (dt) {
          d.y += (dark ? -3 : 22) * d.depth * dt;
          if (!dark) d.x += Math.sin(t + d.phase) * 9 * d.depth * dt;
          if (d.y > h + 8) d.y = -8; else if (d.y < -8) d.y = h + 8;
          if (d.x > w + 8) d.x = -8; else if (d.x < -8) d.x = w + 8;
        }
        let x = d.x - mouse.px * d.depth * 70, y = d.y - mouse.py * d.depth * 70;
        const ox = x - mouse.x, oy = y - mouse.y, dist = Math.hypot(ox, oy);
        if (dt && dist < 130 && dist > 0) {
          const push = ((130 - dist) / 130) * 140 * dt;
          d.dx += (ox / dist) * push; d.dy += (oy / dist) * push;
        }
        d.dx *= decay; d.dy *= decay;
        x += d.dx; y += d.dy;
        if (dark && !phone && dist < 140) {
          g.globalAlpha = (1 - dist / 140) * 0.35; g.strokeStyle = "#93c5fd"; g.lineWidth = 1;
          g.beginPath(); g.moveTo(x, y); g.lineTo(mouse.x, mouse.y); g.stroke();
        }
        const twinkle = Math.sin(t * (dark ? 1.5 : 3) + d.phase);
        if (dark) stamp(set[d.color], x, y, d.r * (d.color === 2 ? 9 : 5), 0.55 + d.depth * 0.35 + twinkle * 0.25);
        else stamp(set[d.color], x, y, d.r * 6 * (1 + twinkle * 0.3), 0.55 + twinkle * 0.35);
      }
      sparks = sparks.filter((s) => (s.life -= dt * 1.4) > 0);
      for (const s of sparks) {
        s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 60 * dt;
        stamp(set[dark ? 2 : s.color], s.x, s.y, 16 * s.life, s.life);
      }
      // A shooting star every few seconds in the dark theme.
      if (dark && dt) {
        nextComet -= dt;
        if (!comet && nextComet <= 0) comet = { x: w * (0.2 + Math.random() * 0.8), y: Math.random() * h * 0.35, life: 1 };
        if (comet) {
          comet.x -= 520 * dt; comet.y += 250 * dt; comet.life -= dt;
          const tail = g.createLinearGradient(comet.x, comet.y, comet.x + 120, comet.y - 58);
          tail.addColorStop(0, "#ffffff"); tail.addColorStop(1, "#ffffff00");
          g.globalAlpha = Math.max(comet.life, 0); g.strokeStyle = tail; g.lineWidth = 2;
          g.beginPath(); g.moveTo(comet.x, comet.y); g.lineTo(comet.x + 120, comet.y - 58); g.stroke();
          if (comet.life <= 0) { comet = null; nextComet = 3 + Math.random() * 5; }
        }
      }
      g.globalAlpha = 1;
    };

    const loop = (now: number) => {
      id = requestAnimationFrame(loop);
      if (phone && now - last < 30) return; // about 30 frames a second on phones
      draw(now, Math.min((now - last) / 1000, 0.05));
      last = now;
    };
    const start = () => {
      cancelAnimationFrame(id);
      if (animate() && !document.hidden) { last = performance.now(); id = requestAnimationFrame(loop); }
      else { sparks = []; draw(performance.now(), 0); }
    };
    const burst = (x: number, y: number, amount: number) => {
      for (let i = 0; i < amount && sparks.length < 60; i++) {
        sparks.push({ x, y, vx: (Math.random() - 0.5) * 110, vy: (Math.random() - 0.7) * 100, life: 1, color: Math.floor(Math.random() * 5) });
      }
    };
    const move = (e: PointerEvent) => {
      if (!animate() || e.pointerType === "touch") return;
      mouse.x = e.clientX; mouse.y = e.clientY;
      mouse.tx = e.clientX / w - 0.5; mouse.ty = e.clientY / h - 0.5;
      if (e.timeStamp - lastSpark > 50) { lastSpark = e.timeStamp; burst(e.clientX, e.clientY, 1); }
    };
    const tap = (e: PointerEvent) => { if (animate()) burst(e.clientX, e.clientY, phone ? 7 : 10); };
    const leave = () => { mouse.x = mouse.y = -999; mouse.tx = mouse.ty = 0; };
    // Fingers: touch events keep firing while the page scrolls (pointer events are cancelled).
    const touch = (e: TouchEvent) => {
      const p = e.touches[0];
      if (!p || !animate()) return;
      mouse.x = p.clientX; mouse.y = p.clientY;
      mouse.tx = p.clientX / w - 0.5; mouse.ty = p.clientY / h - 0.5;
      if (e.timeStamp - lastSpark > 80) { lastSpark = e.timeStamp; burst(p.clientX, p.clientY, 1); }
    };
    const themed = new MutationObserver(() => { if (!animate()) draw(performance.now(), 0); });

    resize(); start();
    themed.observe(document.documentElement, { attributeFilter: ["class"] });
    addEventListener("resize", resize);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", tap, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    addEventListener("touchstart", touch, { passive: true });
    addEventListener("touchmove", touch, { passive: true });
    addEventListener("touchend", leave);
    addEventListener("touchcancel", leave);
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(id); themed.disconnect();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", tap);
      document.documentElement.removeEventListener("pointerleave", leave);
      removeEventListener("touchstart", touch);
      removeEventListener("touchmove", touch);
      removeEventListener("touchend", leave);
      removeEventListener("touchcancel", leave);
      document.removeEventListener("visibilitychange", start);
      reduced.removeEventListener("change", start);
    };
  }, []);

  // Gentle fade-up for cards, and reveal the background behind the homepage's lower section.
  useEffect(() => {
    const root = document.documentElement;
    const panel = document.querySelector("main>div.bg-paper");
    const onScroll = () => root.toggleAttribute("data-past-scene", !!panel && panel.getBoundingClientRect().top <= 0);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      seen.unobserve(e.target);
      e.target.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: "cubic-bezier(.2,.7,.2,1)" });
    }));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("main article, main ol>li, main details, footer#contact").forEach((el) => {
        if (el.getBoundingClientRect().top > innerHeight) seen.observe(el);
      });
    }
    return () => { removeEventListener("scroll", onScroll); root.removeAttribute("data-past-scene"); seen.disconnect(); };
  }, [path]);

  return <canvas ref={ref} aria-hidden="true" className="ambient" />;
}
