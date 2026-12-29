"use client";

import { useEffect, useRef, useState } from "react";
import { useThemeMode } from "@/lib/theme";

/**
 * Identical visual custom cursor (precision dot + trailing spring ring),
 * implemented via direct-DOM GPU `translate3d` + `opacity` (zero Framer Motion springs,
 * zero `borderColor` repaints, and auto-stopping rAF at rest).
 */
export function CustomCursor() {
  const theme = useThemeMode();
  const isLight = theme === "light";
  const [enabled, setEnabled] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    const sync = () => setEnabled(!reduced.matches && finePointer.matches);
    sync();

    reduced.addEventListener("change", sync);
    finePointer.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      finePointer.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let interactive = false;
    let lastTarget: EventTarget | null = null;
    let rafId = 0;

    const applyVisualState = () => {
      const ring = ringRef.current;
      const dot = dotRef.current;
      if (ring) {
        const scale = interactive ? 1.55 : 1;
        ring.style.opacity = visible ? (interactive ? "0.92" : "0.62") : "0";
        ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0px) translate(-50%, -50%) scale(${scale})`;
      }
      if (dot) {
        const scale = interactive ? 0.5 : 1;
        dot.style.opacity = visible ? "0.95" : "0";
        dot.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0px) translate(-50%, -50%) scale(${scale})`;
      }
    };

    const tick = () => {
      rafId = 0;
      ringX += (targetX - ringX) * 0.24;
      ringY += (targetY - ringY) * 0.24;
      applyVisualState();

      if (Math.abs(targetX - ringX) > 0.25 || Math.abs(targetY - ringY) > 0.25) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ringX = targetX;
        ringY = targetY;
        applyVisualState();
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const handleMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
      }

      if (event.target !== lastTarget) {
        lastTarget = event.target;
        const el = event.target as HTMLElement | null;
        interactive = Boolean(
          el?.closest(
            'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]',
          ),
        );
      }

      schedule();
    };

    const handleLeave = () => {
      visible = false;
      lastTarget = null;
      applyVisualState();
    };

    const handleEnter = () => {
      visible = true;
      applyVisualState();
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden lg:block"
    >
      <div
        ref={ringRef}
        style={{ opacity: 0, willChange: "transform, opacity" }}
        className={
          isLight
            ? "fixed top-0 left-0 h-7 w-7 rounded-full border border-[#35577D]/65 bg-[#35577D]/8 transition-opacity duration-150"
            : "fixed top-0 left-0 h-7 w-7 rounded-full border border-[#B8CDE0]/55 bg-[#35577D]/14 transition-opacity duration-150"
        }
      />
      <div
        ref={dotRef}
        style={{ opacity: 0, willChange: "transform, opacity" }}
        className={
          isLight
            ? "fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#141E30]"
            : "fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#DCE6F2]"
        }
      />
    </div>
  );
}
