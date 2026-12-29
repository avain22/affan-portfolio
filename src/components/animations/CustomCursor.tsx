"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useThemeMode } from "@/lib/theme";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const theme = useThemeMode();
  const isLight = theme === "light";
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const visibleRef = useRef(false);
  const interactiveRef = useRef(false);
  const lastTargetRef = useRef<EventTarget | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") {
      return;
    }

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateEnabled = () => setEnabled(pointerQuery.matches);
    updateEnabled();

    pointerQuery.addEventListener("change", updateEnabled);
    return () => pointerQuery.removeEventListener("change", updateEnabled);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      if (event.target !== lastTargetRef.current) {
        lastTargetRef.current = event.target;
        const target = event.target as HTMLElement | null;
        const isInteractiveTarget = Boolean(
          target?.closest(
            'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]',
          ),
        );
        if (interactiveRef.current !== isInteractiveTarget) {
          interactiveRef.current = isInteractiveTarget;
          setInteractive(isInteractiveTarget);
        }
      }
    };

    const handleLeave = () => {
      visibleRef.current = false;
      lastTargetRef.current = null;
      setVisible(false);
    };
    const handleEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden lg:block"
    >
      {/* Pure GPU scale ring (zero layout width/height reflows on hover!) */}
      <motion.div
        className={
          isLight
            ? "fixed top-0 left-0 h-7 w-7 rounded-full border border-[#2563EB]/70 bg-[#3B82F6]/12"
            : "fixed top-0 left-0 h-7 w-7 rounded-full border border-[#3B82F6]/55 bg-[#38BDF8]/8"
        }
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: interactive ? 1.55 : 1,
          opacity: visible ? (interactive ? 0.92 : 0.62) : 0,
          borderColor: interactive
            ? isLight
              ? "rgba(37, 99, 235, 0.92)"
              : "rgba(56, 189, 248, 0.85)"
            : isLight
              ? "rgba(37, 99, 235, 0.65)"
              : "rgba(59, 130, 246, 0.5)",
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      />
      {/* Precision blue-cyan core dot */}
      <motion.div
        className={
          isLight
            ? "fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#2563EB]"
            : "fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#93C5FD]"
        }
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 0.95 : 0,
          scale: interactive ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
