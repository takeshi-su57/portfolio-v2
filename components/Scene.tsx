"use client";

import { useEffect, useRef } from "react";
import { type Crystal, createCrystalScene } from "@/lib/crystal-gl";

/* The hero preview sends this when its stage changes: the ice scene heats up. */
export const STAGE_EVENT = "stage-heat";

const layouts: Record<"hero" | "gate" | "embers", { crystals: Crystal[]; phone: Crystal[]; particles: number }> = {
  hero: {
    crystals: [
      /* Far to near: later crystals are drawn over earlier ones. */
      { x: 0.3, y: 0.09, size: 0.065, depth: 0.4, spin: 0.5, tilt: -0.8 },
      { x: 0.72, y: 0.06, size: 0.08, depth: 0.5, spin: -0.45, tilt: 0.9 },
      { x: 0.3, y: 0.95, size: 0.08, depth: 0.6, spin: 0.42, tilt: 0.7 },
      { x: 0.95, y: 0.2, size: 0.36, depth: 0.9, spin: 0.3, tilt: -0.42 },
      { x: 0.49, y: 0.12, size: 0.15, depth: 1.5, spin: -0.5, tilt: 0.5 },
      { x: 0.02, y: 0.9, size: 0.29, depth: 1.1, spin: -0.32, tilt: 0.55 },
      { x: 0.975, y: 0.84, size: 0.21, depth: 1.7, spin: -0.4, tilt: 0.35 },
      { x: 0.475, y: 0.92, size: 0.17, depth: 0.4, spin: 0.46, tilt: -0.7 },
    ],
    /* One column of text: crystals sit only where no line reaches. */
    phone: [
      { x: 0.9, y: 0.18, size: 0.15, depth: 0.6, spin: 0.4, tilt: -0.42 },
      { x: 0.89, y: 0.44, size: 0.1, depth: 0.6, spin: -0.5, tilt: 0.5 },
      { x: 0.04, y: 0.985, size: 0.2, depth: 0.6, spin: -0.32, tilt: 0.55 },
    ],
    particles: 170,
  },
  gate: {
    crystals: [
      { x: 0.012, y: 0.24, size: 0.19, depth: 0.9, spin: 0.34, tilt: 0.5 },
      { x: 0.36, y: 0.79, size: 0.22, depth: 1.5, spin: -0.36, tilt: -0.5 },
      { x: 0.975, y: 0.55, size: 0.24, depth: 1.2, spin: 0.3, tilt: 0.3 },
    ],
    phone: [
      { x: -0.03, y: 0.24, size: 0.19, depth: 0.9, spin: 0.34, tilt: 0.5 },
      { x: 1.035, y: 0.55, size: 0.24, depth: 1.2, spin: 0.3, tilt: 0.3 },
    ],
    particles: 180,
  },
  embers: { crystals: [], phone: [], particles: 140 },
};

export function Scene({ layout }: { layout: keyof typeof layouts }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const { crystals, phone, particles } = layouts[layout];
    const scene = createCrystalScene(canvas, crystals, phone, particles);
    if (!scene) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let target = layout === "hero" ? 0 : 1;
    let heat = target;
    let time = 4;
    let drift = 0;
    let burst = 0;
    let visible = false;
    let frame = 0;
    let last = 0;
    const pointer = { x: 0, y: 0, toX: 0, toY: 0 };

    const paint = () => {
      const box = canvas.getBoundingClientRect();
      /* The hero counts from its resting place, the others from mid window. */
      const passed = layout === "hero" ? -box.top : (window.innerHeight - box.height) / 2 - box.top;
      const scroll = still.matches ? 0 : passed;
      scene.draw({ time, drift, heat, burst, pointerX: pointer.x, pointerY: pointer.y, scroll });
    };
    const tick = (now: number) => {
      const step = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += step;
      burst *= Math.exp(-step * 2.2);
      heat += Math.sign(target - heat) * Math.min(Math.abs(target - heat), step * 0.9);
      drift += step * (heat * 0.17 - (1 - heat) * 0.055 + burst * 0.5 * (target ? 1 : -1));
      pointer.x += (pointer.toX - pointer.x) * step * 4;
      pointer.y += (pointer.toY - pointer.y) * step * 4;
      paint();
      frame = requestAnimationFrame(tick);
    };
    /* Runs only while the scene can be seen, and never with reduced motion. */
    const sync = () => {
      cancelAnimationFrame(frame);
      if (still.matches) {
        heat = target;
        paint();
      } else if (visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.toX = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.toY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const onStage = (event: Event) => {
      if (layout !== "hero") return;
      const next = (event as CustomEvent<boolean>).detail ? 1 : 0;
      if (next !== target && !still.matches) burst = 1;
      target = next;
      if (still.matches) sync();
    };
    const onLost = () => {
      cancelAnimationFrame(frame);
      visible = false;
      watcher.disconnect();
      delete canvas.dataset.ready;
    };
    const sizer = new ResizeObserver(() => {
      scene.resize();
      paint();
    });
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    scene.resize();
    paint();
    canvas.dataset.ready = "true";
    sizer.observe(canvas);
    watcher.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener(STAGE_EVENT, onStage);
    document.addEventListener("visibilitychange", sync);
    still.addEventListener("change", sync);
    canvas.addEventListener("webglcontextlost", onLost);
    return () => {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      watcher.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener(STAGE_EVENT, onStage);
      document.removeEventListener("visibilitychange", sync);
      still.removeEventListener("change", sync);
      canvas.removeEventListener("webglcontextlost", onLost);
      scene.dispose();
    };
  }, [layout]);

  return <canvas ref={ref} className="scene" aria-hidden="true" />;
}
