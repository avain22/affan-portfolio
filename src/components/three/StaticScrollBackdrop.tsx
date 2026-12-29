"use client";

import { useEffect, useRef } from "react";
import { useThemeMode } from "@/lib/theme";

/**
 * Navy Mirage (#141E30 <-> #35577D) matte studio backdrop supporting Dark & Light modes.
 * Zero neon glow — uses subtle desaturated steel-navy tonal depth moved purely via GPU translate3d.
 */
export function StaticScrollBackdrop() {
  const theme = useThemeMode();
  const isLight = theme === "light";

  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight,
    );

    const refreshMaxScroll = () => {
      maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
    };

    const moveOrbs = () => {
      rafId = 0;
      const p = reduced ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));

      const dx1 = -Math.sin(p * Math.PI * 1.5) * 44;
      const dy1 = p * 48;
      const dx2 = Math.cos(p * Math.PI) * 32 - 32;
      const dy2 = -p * 30;

      if (orb1Ref.current) {
        orb1Ref.current.style.transform = `translate3d(${dx1.toFixed(2)}vw, ${dy1.toFixed(2)}vh, 0px)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform = `translate3d(${dx2.toFixed(2)}vw, ${dy2.toFixed(2)}vh, 0px)`;
      }
    };

    const scheduleMove = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(moveOrbs);
      }
    };

    moveOrbs();
    window.addEventListener("scroll", scheduleMove, { passive: true });
    window.addEventListener("resize", refreshMaxScroll, { passive: true });

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(refreshMaxScroll)
        : null;
    ro?.observe(document.body);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("scroll", scheduleMove);
      window.removeEventListener("resize", refreshMaxScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: isLight
          ? "linear-gradient(180deg, #F2F5F8 0%, #EBF0F6 50%, #F4F7FA 100%)"
          : "linear-gradient(160deg, #141E30 0%, #18253A 48%, #111A2B 100%)",
      }}
    >
      {/* Subtle Matte Steel-Navy (#35577D) Tonal Gradient Layer 1 */}
      <div
        ref={orb1Ref}
        style={{
          position: "absolute",
          top: "-36vh",
          left: "14vw",
          width: "124vw",
          height: "108vh",
          willChange: "transform",
          background: isLight
            ? "radial-gradient(50% 50% at 50% 50%, rgba(53, 87, 125, 0.14) 0%, rgba(53, 87, 125, 0.05) 48%, rgba(242, 245, 248, 0) 74%)"
            : "radial-gradient(50% 50% at 50% 50%, rgba(53, 87, 125, 0.42) 0%, rgba(53, 87, 125, 0.16) 46%, rgba(20, 30, 48, 0) 74%)",
        }}
      />

      {/* Subtle Matte Navy Mirage Tonal Layer 2 */}
      <div
        ref={orb2Ref}
        style={{
          position: "absolute",
          top: "34vh",
          left: "4vw",
          width: "96vw",
          height: "88vh",
          willChange: "transform",
          background: isLight
            ? "radial-gradient(50% 50% at 50% 50%, rgba(20, 30, 48, 0.08) 0%, rgba(53, 87, 125, 0.03) 48%, rgba(242, 245, 248, 0) 72%)"
            : "radial-gradient(50% 50% at 50% 50%, rgba(53, 87, 125, 0.28) 0%, rgba(20, 30, 48, 0) 70%)",
        }}
      />

      <div className="studio-grain absolute inset-0" />
    </div>
  );
}
