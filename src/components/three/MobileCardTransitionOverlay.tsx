"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { resolveCardFace, type DynamicCardFace } from "@/content/cardDeck";
import type { Locale } from "@/i18n/config";
import {
  dispatchMobileCardVisibility,
  dispatchNavMergePulse,
  NAV_DOCK_EVENT,
  type NavDockPayload,
} from "@/lib/navTransition";
import { MobileCompactCardSurface } from "./MobilePageCard";

interface PendingMobileEmerge {
  dockX: number;
  dockY: number;
  sx: number;
  sy: number;
  tiltSign: number;
  safetyTimer: number;
}

/**
 * Pure-GPU Web Animations API overlay active ONLY during mobile (`< 1024px`)
 * Bottom Dock page switches. When idle/scrolling, renders nothing (`0% CPU`).
 */
export function MobileCardTransitionOverlay() {
  const pathname = usePathname() || "/en";
  const locale: Locale = pathname.startsWith("/id") ? "id" : "en";

  const [flyingFace, setFlyingFace] = useState<DynamicCardFace | null>(null);
  const [boxSize, setBoxSize] = useState({ width: 328, height: 224 });

  const cardRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(false);
  const boxSizeRef = useRef({ width: 328, height: 224 });
  const pendingEmergeRef = useRef<PendingMobileEmerge | null>(null);
  const pendingFoldPayloadRef = useRef<{
    payload: NavDockPayload;
    startX: number;
    startY: number;
    width: number;
    height: number;
  } | null>(null);

  // Listen for mobile dock taps (`surface === "bottom"` or mobile `< 1024px` top-brand taps)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleDock = (event: Event) => {
      const payload = (event as CustomEvent<NavDockPayload>).detail;
      if (!payload) return;

      // Desktop uses TravelingCardStage (`>= 1024px`)
      if (window.innerWidth >= 1024) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion || activeRef.current) {
        payload.navigate();
        return;
      }

      const slots = Array.from(
        document.querySelectorAll<HTMLElement>("[data-mobile-card-slot]"),
      );
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      let slotEl: HTMLElement | null = slots[0] ?? null;
      let bestDist = Number.POSITIVE_INFINITY;
      for (const candidate of slots) {
        const rect = candidate.getBoundingClientRect();
        if (rect.bottom > 20 && rect.top < vh - 40) {
          const dist = Math.abs((rect.top + rect.bottom) * 0.5 - vh * 0.45);
          if (dist < bestDist) {
            bestDist = dist;
            slotEl = candidate;
          }
        }
      }
      const sectionId = slotEl?.dataset.mobileCardSlot ?? null;
      const face = resolveCardFace(sectionId, window.location.pathname, locale);

      let width = Math.min(340, vw - 48);
      let height = 240;
      let startX = (vw - width) * 0.5;
      let startY = Math.max(96, vh * 0.28);

      if (slotEl) {
        const r = slotEl.getBoundingClientRect();
        if (r.width > 120 && r.height > 80) {
          width = r.width;
          height = r.height;
          startX = r.left;
          // If the user scrolled far past the card, start cleanly from top edge of viewport
          startY =
            r.bottom > 40 && r.top < vh - 80
              ? r.top
              : Math.max(88, vh * 0.24);
        }
      }

      activeRef.current = true;
      boxSizeRef.current = { width, height };
      pendingFoldPayloadRef.current = { payload, startX, startY, width, height };
      setBoxSize({ width, height });
      setFlyingFace(face);
    };

    window.addEventListener(NAV_DOCK_EVENT, handleDock);
    return () => window.removeEventListener(NAV_DOCK_EVENT, handleDock);
  }, [locale]);

  // Run Phase 1 (Fold into Bottom Dock icon) once flyingFace mounts
  useEffect(() => {
    const queued = pendingFoldPayloadRef.current;
    if (!queued || !flyingFace || !cardRef.current) return;
    pendingFoldPayloadRef.current = null;

    const { payload, startX, startY, width, height } = queued;
    const cardEl = cardRef.current;
    const veilEl = veilRef.current;

    dispatchMobileCardVisibility(true);

    const dockX = payload.dockX - width * 0.5;
    const dockY = payload.dockY - height * 0.5;
    const sx = Math.max(0.16, Math.min(0.36, payload.dockWidth / width));
    const sy = 0.16;
    const tiltSign = payload.surface === "bottom" ? -1 : 1;

    const foldAnim = cardEl.animate(
      [
        {
          transform: `translate3d(${startX.toFixed(1)}px, ${startY.toFixed(1)}px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg)`,
          opacity: 1,
        },
        {
          transform: `translate3d(${dockX.toFixed(1)}px, ${dockY.toFixed(1)}px, 0px) scale3d(${sx.toFixed(3)}, ${sy}, 1) rotateX(${tiltSign * 20}deg) rotateY(84deg)`,
          opacity: 0.08,
        },
      ],
      {
        duration: 270,
        easing: "cubic-bezier(0.42, 0, 0.2, 1)",
        fill: "forwards",
      },
    );

    const veilIn = veilEl?.animate([{ opacity: 0 }, { opacity: 0.82 }], {
      duration: 240,
      easing: "ease-in",
      fill: "forwards",
    });

    foldAnim.finished
      .then(() => {
        dispatchNavMergePulse({ surface: payload.surface, spotX: payload.spotX });

        cardEl.style.transform = `translate3d(${dockX.toFixed(1)}px, ${dockY.toFixed(1)}px, 0px) scale3d(${sx.toFixed(3)}, ${sy}, 1)`;
        cardEl.style.opacity = "0";
        foldAnim.cancel();
        veilIn?.cancel();
        if (veilEl) veilEl.style.opacity = "0.8";

        const safetyTimer = window.setTimeout(() => {
          if (pendingEmergeRef.current) {
            pendingEmergeRef.current = null;
            activeRef.current = false;
            dispatchMobileCardVisibility(false);
            setFlyingFace(null);
          }
        }, 1600);

        pendingEmergeRef.current = {
          dockX,
          dockY,
          sx,
          sy,
          tiltSign,
          safetyTimer,
        };

        payload.navigate();
      })
      .catch(() => {
        activeRef.current = false;
        dispatchMobileCardVisibility(false);
        setFlyingFace(null);
        payload.navigate();
      });
  }, [flyingFace]);

  // Run Phase 3 (Emerge smoothly out of Bottom Dock into new page's MobilePageCard)
  useEffect(() => {
    const pending = pendingEmergeRef.current;
    if (!pending) return;

    window.clearTimeout(pending.safetyTimer);
    pendingEmergeRef.current = null;

    window.scrollTo({ top: 0, behavior: "instant" });

    const emergeTimer = window.setTimeout(() => {
      const slotEl = document.querySelector<HTMLElement>("[data-mobile-card-slot]");
      const sectionId = slotEl?.dataset.mobileCardSlot ?? null;
      const nextFace = resolveCardFace(sectionId, pathname, locale);

      const vw = window.innerWidth;
      let destWidth = boxSizeRef.current.width;
      let destHeight = boxSizeRef.current.height;
      let destX = (vw - destWidth) * 0.5;
      let destY = 180;

      if (slotEl) {
        const r = slotEl.getBoundingClientRect();
        if (r.width > 120 && r.height > 80) {
          destWidth = r.width;
          destHeight = r.height;
          destX = r.left;
          destY = r.top;
        }
      }

      dispatchMobileCardVisibility(true);
      boxSizeRef.current = { width: destWidth, height: destHeight };
      setBoxSize({ width: destWidth, height: destHeight });
      setFlyingFace(nextFace);

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const cardEl = cardRef.current;
          const veilEl = veilRef.current;
          if (!cardEl) {
            activeRef.current = false;
            dispatchMobileCardVisibility(false);
            setFlyingFace(null);
            return;
          }

          const emergeAnim = cardEl.animate(
            [
              {
                transform: `translate3d(${pending.dockX.toFixed(1)}px, ${pending.dockY.toFixed(1)}px, 0px) scale3d(${pending.sx.toFixed(3)}, ${pending.sy}, 1) rotateX(${-pending.tiltSign * 16}deg) rotateY(-84deg)`,
                opacity: 0.14,
              },
              {
                transform: `translate3d(${destX.toFixed(1)}px, ${destY.toFixed(1)}px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg)`,
                opacity: 1,
              },
            ],
            {
              duration: 380,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "forwards",
            },
          );

          const veilOut = veilEl?.animate([{ opacity: 0.78 }, { opacity: 0 }], {
            duration: 240,
            easing: "ease-out",
            fill: "forwards",
          });

          emergeAnim.finished
            .then(() => {
              emergeAnim.cancel();
              veilOut?.cancel();
              dispatchMobileCardVisibility(false);
              activeRef.current = false;
              setFlyingFace(null);
            })
            .catch(() => {
              dispatchMobileCardVisibility(false);
              activeRef.current = false;
              setFlyingFace(null);
            });
        });
      });
    }, 105);

    return () => window.clearTimeout(emergeTimer);
  }, [pathname, locale]);

  if (!flyingFace) return null;

  return (
    <div
      aria-hidden="true"
      style={{ perspective: "950px" }}
      className="pointer-events-none fixed inset-0 z-[55] overflow-hidden lg:hidden"
    >
      <div
        ref={cardRef}
        style={{
          width: `${boxSize.width}px`,
          height: `${boxSize.height}px`,
          willChange: "transform, opacity",
          transformStyle: "preserve-3d",
          contain: "layout style",
        }}
        className="absolute top-0 left-0 rounded-[10px]"
      >
        <MobileCompactCardSurface
          face={flyingFace}
          featured={flyingFace.variant === "portrait"}
          locale={locale}
        />
        <div
          ref={veilRef}
          style={{ opacity: 0, willChange: "opacity" }}
          className="pointer-events-none absolute inset-0 rounded-[10px] bg-gradient-to-br from-[#141E30] via-[#243B55] to-[#35577D]"
        />
      </div>
    </div>
  );
}
