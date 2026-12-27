"use client";

import { useEffect, useRef } from "react";

/**
 * Minimalist Studio Spotlight + Subtle Grain backdrop (zero boxes/grids, Apple/Linear feel).
 * Gently shifts spotlight position as you scroll with direct CSS custom property updates (0 React re-renders).
 */
export function StaticScrollBackdrop() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;

    const updateSpotlight = () => {
      rafId = 0;
      const el = spotlightRef.current;
      if (!el) return;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      // Gentle horizontal & vertical studio light sweep following scroll
      const spotX = 76 - Math.sin(p * Math.PI * 1.5) * 44;
      const spotY = 18 + p * 48;
      const secondaryX = 20 + Math.cos(p * Math.PI) * 32;
      const secondaryY = 78 - p * 30;

      el.style.background = `radial-gradient(62% 52% at ${spotX.toFixed(1)}% ${spotY.toFixed(1)}%, rgba(59, 130, 246, 0.16) 0%, rgba(56, 189, 248, 0.05) 38%, rgba(9, 13, 22, 0) 74%), radial-gradient(48% 44% at ${secondaryX.toFixed(1)}% ${secondaryY.toFixed(1)}%, rgba(56, 189, 248, 0.09) 0%, rgba(9, 13, 22, 0) 68%), linear-gradient(180deg, #090D16 0%, #0B1120 50%, #080C14 100%)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    updateSpotlight();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Studio spotlight gradient layer */}
      <div
        ref={spotlightRef}
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 52% at 76% 18%, rgba(59, 130, 246, 0.16) 0%, rgba(56, 189, 248, 0.05) 38%, rgba(9, 13, 22, 0) 74%), radial-gradient(48% 44% at 20% 78%, rgba(56, 189, 248, 0.09) 0%, rgba(9, 13, 22, 0) 68%), linear-gradient(180deg, #090D16 0%, #0B1120 50%, #080C14 100%)",
        }}
      />
      {/* Ultra-fine studio film grain texture */}
      <div className="studio-grain absolute inset-0" />
    </div>
  );
}
