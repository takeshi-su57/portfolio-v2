"use client";

import { useEffect } from "react";

const CARDS = ".feature-card, .work-card, .gate-grid > .card, .duo > .card, .stack-grid > .card, .sample";

/* One listener for the page: turns the card under a mouse, and the hero
   preview, towards it. The look is in global.css; this only sets variables. */
export function Tilt() {
  useEffect(() => {
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let card: HTMLElement | null = null;
    let frame = 0;

    const release = () => {
      card?.removeAttribute("data-tilt");
      card = null;
    };
    const onMove = (event: PointerEvent) => {
      if (!allowed.matches || event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = event.target instanceof Element ? event.target : null;
        const visual = target?.closest(".hero")?.querySelector<HTMLElement>(".hero-visual");
        visual?.style.setProperty("--px", ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        visual?.style.setProperty("--py", ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3));

        const next = target?.closest<HTMLElement>(CARDS) ?? null;
        if (next !== card) release();
        if (!next) return;
        card = next;
        const box = next.getBoundingClientRect();
        next.style.setProperty("--tx", ((event.clientX - box.left) / box.width).toFixed(3));
        next.style.setProperty("--ty", ((event.clientY - box.top) / box.height).toFixed(3));
        next.dataset.tilt = "";
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
      release();
    };
  }, []);

  return null;
}
