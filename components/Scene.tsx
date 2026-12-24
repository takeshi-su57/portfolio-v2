"use client";

import { useEffect, useRef } from "react";
import { type Crystal, createCrystalScene } from "@/lib/crystal-gl";

/* The hero preview sends this when its stage changes: the ice scene heats up. */
export const STAGE_EVENT = "stage-heat";

const layouts: Record<"hero" | "gate" | "embers", { crystals: Crystal[]; particles: number }> = {
  hero: {
    crystals: [
      { x: 0.955, y: 0.2, size: 0.25, depth: 0.7, spin: 0.16, tilt: -0.42 },
      { x: 0.5, y: 0.15, size: 0.1, depth: 1.2, spin: -0.3, tilt: 0.5 },
      { x: 0.03, y: 0.88, size: 0.2, depth: 0.8, spin: -0.18, tilt: 0.55 },
      { x: 0.47, y: 0.9, size: 0.12, depth: 1.5, spin: 0.26, tilt: -0.7 },
      { x: 0.975, y: 0.8, size: 0.13, depth: 1.3, spin: -0.22, tilt: 0.35 },
    ],
    particles: 90,
  },
  gate: {
    crystals: [
      { x: 0.03, y: 0.24, size: 0.13, depth: 0.7, spin: 0.2, tilt: 0.5 },
      { x: 0.36, y: 0.79, size: 0.16, depth: 1.1, spin: -0.18, tilt: -0.5 },
      { x: 0.975, y: 0.55, size: 0.15, depth: 0.9, spin: 0.16, tilt: 0.3 },
    ],
    particles: 110,
  },
  embers: { crystals: [], particles: 80 },
};

export function Scene({ layout }: { layout: keyof typeof layouts }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const { crystals, particles } = layouts[layout];
    const scene = createCrystalScene(canvas, crystals, particles);
    if (!scene) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let target = layout === "hero" ? 0 : 1;
    let heat = target;
    let time = 4;
    let drift = 0;
    let visible = false;
    let frame = 0;
    let last = 0;
    const pointer = { x: 0, y: 0, toX: 0, toY: 0 };

    const paint = () => {
      const scroll = still.matches ? 0 : -canvas.getBoundingClientRect().top;
      scene.draw({ time, drift, heat, pointerX: pointer.x, pointerY: pointer.y, scroll: layout === "hero" ? scroll : 0 });
    };
    const tick = (now: number) => {
      const step = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += step;
      heat += Math.sign(target - heat) * Math.min(Math.abs(target - heat), step * 0.9);
      drift += step * (heat * 0.14 - (1 - heat) * 0.035);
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
      target = (event as CustomEvent<boolean>).detail ? 1 : 0;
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
