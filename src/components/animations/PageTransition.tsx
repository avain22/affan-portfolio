"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { NAV_DOCK_EVENT } from "@/lib/navTransition";

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Opacity-only smooth route transition (never applies CSS `transform` on <main>,
 * ensuring `position: sticky` works reliably in every browser!).
 * Also gently fades out the current page while the 3D card lifts into the navbar.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) return;

    const handleDockStart = () => {
      wrapperRef.current?.animate(
        [{ opacity: 1 }, { opacity: 0.12 }],
        { duration: 240, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" },
      );
    };

    window.addEventListener(NAV_DOCK_EVENT, handleDockStart);
    return () => window.removeEventListener(NAV_DOCK_EVENT, handleDockStart);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <div className="min-h-[calc(100vh-5rem)]">{children}</div>;
  }

  return (
    <motion.div
      ref={wrapperRef}
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.34, ease: "easeOut" }}
      className="min-h-[calc(100vh-5rem)]"
    >
      {children}
    </motion.div>
  );
}
