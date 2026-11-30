"use client";

import { useEffect, useRef } from "react";

// Interactive dot grid behind the hero. Dots sit at 10% white; near the cursor they
// get pushed away (with spring inertia) and tint into the logo gradient.

const SPACING = 24; // px between dots
const DOT_RADIUS = 1; // px
const RADIUS = 200; // cursor influence radius, px
const PUSH = 10; // max displacement, px
const PUSH_STIFFNESS = 0.06; // how fast dots move away from the cursor
const RETURN_STIFFNESS = 0.018; // how fast dots drift back home (lower = slower)
const DAMPING = 0.86;
const BASE_ALPHA = 0.1;
const FROM = [0x00, 0x98, 0xff]; // brand-primary (logo gradient start)
const TO = [0x97, 0x68, 0xfb]; // brand-secondary (logo gradient end)

const smooth = (t: number) => t * t * (3 - 2 * t);

type Dot = { x: number; y: number; ox: number; oy: number; vx: number; vy: number };

export default function HeroDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    // Smoothed cursor + presence (0 → cursor away, 1 → cursor over the hero)
    const target = { x: -9999, y: -9999, inside: false };
    const cursor = { x: -9999, y: -9999 };
    let presence = 0;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offX = (width - (cols - 1) * SPACING) / 2;
      const offY = (height - (rows - 1) * SPACING) / 2;
      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({ x: offX + c * SPACING, y: offY + r * SPACING, ox: 0, oy: 0, vx: 0, vy: 0 });
        }
      }
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const active: { x: number; y: number; t: number }[] = [];

      // Resting dots: one batched path at 10% white
      ctx.beginPath();
      for (const d of dots) {
        const x = d.x + d.ox;
        const y = d.y + d.oy;
        const dist = Math.hypot(x - cursor.x, y - cursor.y);
        const halo = presence * smooth(Math.max(0, 1 - dist / RADIUS));
        // Displaced dots keep their tint while drifting back, so the color trails softly
        const trail = Math.min(1, Math.hypot(d.ox, d.oy) / PUSH);
        const t = Math.max(halo, trail * 0.85);
        if (t > 0.01) {
          active.push({ x, y, t });
          continue;
        }
        ctx.moveTo(x + DOT_RADIUS, y);
        ctx.arc(x, y, DOT_RADIUS, 0, Math.PI * 2);
      }
      ctx.fillStyle = `rgba(255,255,255,${BASE_ALPHA})`;
      ctx.fill();

      // Dots near the cursor: logo gradient left → right across the halo
      for (const { x, y, t } of active) {
        const g = Math.min(1, Math.max(0, (x - cursor.x + RADIUS) / (2 * RADIUS)));
        const r = Math.round(FROM[0] + (TO[0] - FROM[0]) * g);
        const gr = Math.round(FROM[1] + (TO[1] - FROM[1]) * g);
        const b = Math.round(FROM[2] + (TO[2] - FROM[2]) * g);
        // Blend from 10% white to full gradient color
        const cr = Math.round(255 + (r - 255) * t);
        const cg = Math.round(255 + (gr - 255) * t);
        const cb = Math.round(255 + (b - 255) * t);
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${BASE_ALPHA + (1 - BASE_ALPHA) * t})`;
        ctx.beginPath();
        ctx.arc(x, y, DOT_RADIUS + t * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      frame = 0;
      // Ease the cursor and its presence for a soft, trailing feel
      if (target.inside) {
        if (presence === 0) {
          cursor.x = target.x;
          cursor.y = target.y;
        }
        cursor.x += (target.x - cursor.x) * 0.1;
        cursor.y += (target.y - cursor.y) * 0.1;
      }
      presence += ((target.inside ? 1 : 0) - presence) * 0.04;
      if (presence < 0.001) presence = 0;

      let moving = presence > 0 && presence < 0.999;
      for (const d of dots) {
        let tx = 0;
        let ty = 0;
        if (!reduced && presence > 0) {
          const dx = d.x - cursor.x;
          const dy = d.y - cursor.y;
          const dist = Math.hypot(dx, dy);
          if (dist < RADIUS && dist > 0.01) {
            const push = PUSH * smooth(1 - dist / RADIUS) * presence;
            tx = (dx / dist) * push;
            ty = (dy / dist) * push;
          }
        }
        // Spring toward the displaced position: firmer when pushed, gentle when returning
        const k = tx * tx + ty * ty >= d.ox * d.ox + d.oy * d.oy ? PUSH_STIFFNESS : RETURN_STIFFNESS;
        d.vx = (d.vx + (tx - d.ox) * k) * DAMPING;
        d.vy = (d.vy + (ty - d.oy) * k) * DAMPING;
        d.ox += d.vx;
        d.oy += d.vy;
        if (Math.abs(d.vx) > 0.005 || Math.abs(d.vy) > 0.005 || Math.abs(d.ox) > 0.05 || Math.abs(d.oy) > 0.05) moving = true;
      }
      if (Math.abs(target.x - cursor.x) > 0.5 || Math.abs(target.y - cursor.y) > 0.5) moving = moving || target.inside;

      draw();
      if (moving) schedule();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      target.inside = target.x >= 0 && target.y >= 0 && target.x <= rect.width && target.y <= rect.height;
      schedule();
    };
    const onLeave = () => {
      target.inside = false;
      schedule();
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onLeave, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}
