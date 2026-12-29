"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { resolveCardFace, type DynamicCardFace } from "@/content/cardDeck";
import type { Locale } from "@/i18n/config";
import {
  dispatchDesktopCardVisibility,
  dispatchNavMergePulse,
  NAV_DOCK_EVENT,
  type NavDockPayload,
} from "@/lib/navTransition";
import { CardFaceVisual } from "./CardFaceVisual";

interface PendingDesktopEmerge {
  dockX: number;
  dockY: number;
  sx: number;
  sy: number;
  safetyTimer: number;
}

const CARD_W = 328;
const CARD_H = 464;

/**
 * Pure on-demand GPU Web Animations API overlay for desktop (`lg+`) Navbar-Merge
 * route transitions ONLY.
 * While reading or scrolling, this component returns `null` (0 DOM nodes, 0% CPU, 0% GPU).
 */
export function TravelingCardStage() {
  const pathname = usePathname() || "/en";
  const locale: Locale = pathname.startsWith("/id") ? "id" : "en";

  const [flyingFace, setFlyingFace] = useState<DynamicCardFace | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(false);
  const pendingEmergeRef = useRef<PendingDesktopEmerge | null>(null);
  const pendingLiftRef = useRef<{
    payload: NavDockPayload;
    startX: number;
    startY: number;
  } | null>(null);

  // Listen for desktop Navbar menu clicks
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleNavDock = (event: Event) => {
      const payload = (event as CustomEvent<NavDockPayload>).detail;
      if (!payload) return;

      // Mobile (`< 1024px`) is handled by MobileCardTransitionOverlay
      if (window.innerWidth < 1024) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion || activeRef.current) {
        payload.navigate();
        return;
      }

      const slots = Array.from(
        document.querySelectorAll<HTMLElement>("[data-desktop-card-slot]"),
      );
      const vh = window.innerHeight;
      let activeSlot: HTMLElement | null = slots[0] ?? null;
      let bestDist = Number.POSITIVE_INFINITY;

      for (const candidate of slots) {
        const rect = candidate.getBoundingClientRect();
        if (rect.width > 100 && rect.bottom > 40 && rect.top < vh - 40) {
          const dist = Math.abs((rect.top + rect.bottom) * 0.5 - vh * 0.5);
          if (dist < bestDist) {
            bestDist = dist;
            activeSlot = candidate;
          }
        }
      }

      if (!activeSlot) {
        payload.navigate();
        return;
      }

      const rect = activeSlot.getBoundingClientRect();
      const sectionId = activeSlot.dataset.desktopCardSlot ?? null;
      const face = resolveCardFace(sectionId, window.location.pathname, locale);

      activeRef.current = true;
      pendingLiftRef.current = {
        payload,
        startX: rect.left,
        startY: rect.top,
      };
      setFlyingFace(face);
    };

    window.addEventListener(NAV_DOCK_EVENT, handleNavDock);
    return () => window.removeEventListener(NAV_DOCK_EVENT, handleNavDock);
  }, [locale]);

  // Phase 1: Lift & Merge smoothly into clicked Navbar pill
  useEffect(() => {
    const queued = pendingLiftRef.current;
    if (!queued || !flyingFace || !cardRef.current) return;
    pendingLiftRef.current = null;

    const { payload, startX, startY } = queued;
    const cardEl = cardRef.current;
    const veilEl = veilRef.current;

    dispatchDesktopCardVisibility(true);

    const dockX = payload.dockX - CARD_W * 0.5;
    const dockY = payload.dockY - CARD_H * 0.5;
    const sx = Math.max(0.24, Math.min(0.45, (payload.dockWidth * 1.05) / CARD_W));
    const sy = 0.088;

    const liftAnim = cardEl.animate(
      [
        {
          transform: `translate3d(${startX.toFixed(1)}px, ${startY.toFixed(1)}px, 0px) scale3d(1, 1, 1)`,
          opacity: 1,
        },
        {
          transform: `translate3d(${dockX.toFixed(1)}px, ${dockY.toFixed(1)}px, 0px) scale3d(${sx.toFixed(3)}, ${sy}, 1)`,
          opacity: 0.08,
        },
      ],
      {
        duration: 260,
        easing: "cubic-bezier(0.42, 0, 0.2, 1)",
        fill: "forwards",
      },
    );

    const veilIn = veilEl?.animate([{ opacity: 0 }, { opacity: 0.8 }], {
      duration: 230,
      easing: "ease-in",
      fill: "forwards",
    });

    liftAnim.finished
      .then(() => {
        dispatchNavMergePulse({ surface: "top", spotX: payload.spotX });

        cardEl.style.transform = `translate3d(${dockX.toFixed(1)}px, ${dockY.toFixed(1)}px, 0px) scale3d(${sx.toFixed(3)}, ${sy}, 1)`;
        cardEl.style.opacity = "0";
        liftAnim.cancel();
        veilIn?.cancel();
        if (veilEl) veilEl.style.opacity = "0.78";

        const safetyTimer = window.setTimeout(() => {
          if (pendingEmergeRef.current) {
            pendingEmergeRef.current = null;
            activeRef.current = false;
            dispatchDesktopCardVisibility(false);
            setFlyingFace(null);
          }
        }, 1500);

        pendingEmergeRef.current = {
          dockX,
          dockY,
          sx,
          sy,
          safetyTimer,
        };

        payload.navigate();
      })
      .catch(() => {
        activeRef.current = false;
        dispatchDesktopCardVisibility(false);
        setFlyingFace(null);
        payload.navigate();
      });
  }, [flyingFace]);

  // Phase 3: Emerge smoothly out of Navbar pill into the new page's first sticky card
  useEffect(() => {
    const pending = pendingEmergeRef.current;
    if (!pending) return;

    window.clearTimeout(pending.safetyTimer);
    pendingEmergeRef.current = null;

    window.scrollTo({ top: 0, behavior: "instant" });

    const emergeTimer = window.setTimeout(() => {
      const slotEl = document.querySelector<HTMLElement>("[data-desktop-card-slot]");
      if (!slotEl) {
        activeRef.current = false;
        dispatchDesktopCardVisibility(false);
        setFlyingFace(null);
        return;
      }

      const rect = slotEl.getBoundingClientRect();
      const sectionId = slotEl.dataset.desktopCardSlot ?? null;
      const nextFace = resolveCardFace(sectionId, pathname, locale);

      dispatchDesktopCardVisibility(true);
      setFlyingFace(nextFace);

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const cardEl = cardRef.current;
          const veilEl = veilRef.current;
          if (!cardEl) {
            activeRef.current = false;
            dispatchDesktopCardVisibility(false);
            setFlyingFace(null);
            return;
          }

          const emergeAnim = cardEl.animate(
            [
              {
                transform: `translate3d(${pending.dockX.toFixed(1)}px, ${pending.dockY.toFixed(1)}px, 0px) scale3d(${pending.sx.toFixed(3)}, ${pending.sy}, 1)`,
                opacity: 0.14,
              },
              {
                transform: `translate3d(${rect.left.toFixed(1)}px, ${rect.top.toFixed(1)}px, 0px) scale3d(1, 1, 1)`,
                opacity: 1,
              },
            ],
            {
              duration: 360,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "forwards",
            },
          );

          const veilOut = veilEl?.animate([{ opacity: 0.76 }, { opacity: 0 }], {
            duration: 240,
            easing: "ease-out",
            fill: "forwards",
          });

          emergeAnim.finished
            .then(() => {
              emergeAnim.cancel();
              veilOut?.cancel();
              dispatchDesktopCardVisibility(false);
              activeRef.current = false;
              setFlyingFace(null);
            })
            .catch(() => {
              dispatchDesktopCardVisibility(false);
              activeRef.current = false;
              setFlyingFace(null);
            });
        });
      });
    }, 115);

    return () => window.clearTimeout(emergeTimer);
  }, [pathname, locale]);

  if (!flyingFace) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] hidden overflow-hidden lg:block"
    >
      <div
        ref={cardRef}
        style={{
          width: `${CARD_W}px`,
          height: `${CARD_H}px`,
          willChange: "transform, opacity",
          contain: "layout style",
        }}
        className="absolute top-0 left-0 rounded-[10px]"
      >
        <CardFaceVisual face={flyingFace} />
        <div
          ref={veilRef}
          style={{ opacity: 0, willChange: "opacity" }}
          className="pointer-events-none absolute inset-0 rounded-[10px] bg-gradient-to-br from-[#3B82F6] to-[#38BDF8]"
        />
      </div>
    </div>
  );
}
