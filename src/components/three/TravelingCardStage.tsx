"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { usePathname } from "next/navigation";
import {
  resolveCardFace,
  type CardSide,
} from "@/content/cardDeck";
import type { Locale } from "@/i18n/config";
import {
  dispatchNavMergePulse,
  NAV_DOCK_EVENT,
  type NavDockPayload,
} from "@/lib/navTransition";
import { CardFaceVisual } from "./CardFaceVisual";

interface SlotNode {
  sectionId: string;
  side: CardSide;
  anchor: HTMLElement;
  lane: HTMLElement;
}

interface CardPairState {
  frontId: string;
  backId: string;
  activeSide: CardSide;
  activeIndex: number;
  isFrontVisible: boolean;
}

interface TargetPose {
  x: number;
  y: number;
  flipDeg: number;
  depthScale: number;
  depthOpacity: number;
  restYaw: number;
  isCrossing: boolean;
  nearChrome: boolean;
  frontId: string;
  backId: string;
  activeSide: CardSide;
  activeIndex: number;
  isFrontVisible: boolean;
}

interface PendingEmerge {
  dockX: number;
  dockY: number;
  sx: number;
  sy: number;
  fromPathname: string;
  safetyTimer: number;
}

const CARD_W = 328;
const CARD_H = 464;

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function scanPageSlots(): SlotNode[] {
  const anchors = Array.from(
    document.querySelectorAll<HTMLElement>("[data-card-anchor]"),
  );
  return anchors
    .map((anchor) => {
      const sectionId = anchor.dataset.cardAnchor || "";
      const side: CardSide =
        anchor.dataset.cardSide === "left" ? "left" : "right";
      const lane =
        anchor.closest<HTMLElement>("[data-card-lane]") ||
        anchor.parentElement ||
        anchor;
      return { sectionId, side, anchor, lane };
    })
    .filter((item) => item.sectionId.length > 0);
}

function computeTargetPose(slots: SlotNode[], clickFlipped: boolean): TargetPose | null {
  if (slots.length === 0) return null;

  const vh = window.innerHeight;
  const scrollY = window.scrollY;
  const focusY = scrollY + vh * 0.5;

  const metrics = slots.map((slot) => {
    const laneRect = slot.lane.getBoundingClientRect();
    const anchorRect = slot.anchor.getBoundingClientRect();
    const docTop = laneRect.top + scrollY;
    const docBottom = laneRect.bottom + scrollY;
    return {
      slot,
      cx: anchorRect.left + anchorRect.width * 0.5,
      cy: anchorRect.top + anchorRect.height * 0.5,
      anchorTop: anchorRect.top,
      anchorBottom: anchorRect.bottom,
      docTop,
      docBottom,
      height: Math.max(1, docBottom - docTop),
    };
  });

  const transitions: Array<{ start: number; end: number }> = [];
  for (let i = 0; i < metrics.length - 1; i++) {
    const cur = metrics[i];
    const nxt = metrics[i + 1];
    const curMid = (cur.docTop + cur.docBottom) * 0.5;
    const nxtMid = (nxt.docTop + nxt.docBottom) * 0.5;

    let start = cur.docBottom - Math.min(240, cur.height * 0.34);
    let end = nxt.docTop + Math.min(220, nxt.height * 0.3);

    start = Math.max(curMid + 16, start);
    end = Math.min(nxtMid - 16, end);

    if (end - start < 140) {
      const midBoundary = (cur.docBottom + nxt.docTop) * 0.5;
      start = midBoundary - 70;
      end = midBoundary + 70;
    }

    transitions.push({ start, end });
  }

  const buildParked = (idx: number): TargetPose => {
    const m = metrics[idx];
    const isFrontVisible = idx % 2 === 0;
    const nextIdx = Math.min(idx + 1, metrics.length - 1);
    const frontId = isFrontVisible
      ? m.slot.sectionId
      : metrics[nextIdx].slot.sectionId;
    const backId = isFrontVisible
      ? metrics[nextIdx].slot.sectionId
      : m.slot.sectionId;

    const nearChrome = m.anchorTop < 82 || m.anchorBottom > vh - 12;
    const baseFlip = idx * 180 + (clickFlipped ? 180 : 0);

    return {
      x: m.cx,
      y: m.cy,
      flipDeg: baseFlip,
      depthScale: 1,
      depthOpacity: 1,
      restYaw: m.slot.side === "right" ? -4.5 : 4.5,
      isCrossing: false,
      nearChrome,
      frontId,
      backId,
      activeSide: m.slot.side,
      activeIndex: idx,
      isFrontVisible,
    };
  };

  if (metrics.length === 1 || focusY <= transitions[0].start) {
    return buildParked(0);
  }

  for (let i = 0; i < transitions.length; i++) {
    const { start, end } = transitions[i];

    if (focusY >= start && focusY <= end) {
      const rawT = (focusY - start) / Math.max(1, end - start);
      const easedT = smoothstep(rawT);
      const from = metrics[i];
      const to = metrics[i + 1];

      const x = lerp(from.cx, to.cx, easedT);
      const y = lerp(from.cy, to.cy, easedT);
      const flipDeg = i * 180 + easedT * 180;
      const depthWave = Math.sin(Math.PI * easedT);
      const depthScale = 1 - 0.14 * depthWave;
      const depthOpacity = 1 - 0.24 * depthWave;
      const isCrossing = rawT > 0.015 && rawT < 0.985;

      const evenFrom = i % 2 === 0;
      const frontId = evenFrom ? from.slot.sectionId : to.slot.sectionId;
      const backId = evenFrom ? to.slot.sectionId : from.slot.sectionId;
      const closerIdx = easedT < 0.5 ? i : i + 1;

      return {
        x,
        y,
        flipDeg,
        depthScale,
        depthOpacity,
        restYaw: lerp(
          from.slot.side === "right" ? -4.5 : 4.5,
          to.slot.side === "right" ? -4.5 : 4.5,
          easedT,
        ),
        isCrossing,
        nearChrome: false,
        frontId,
        backId,
        activeSide: metrics[closerIdx].slot.side,
        activeIndex: closerIdx,
        isFrontVisible: closerIdx % 2 === 0,
      };
    }

    const nextStart =
      i + 1 < transitions.length ? transitions[i + 1].start : Number.POSITIVE_INFINITY;
    if (focusY > end && focusY < nextStart) {
      return buildParked(i + 1);
    }
  }

  return buildParked(metrics.length - 1);
}

/**
 * Single continuous 3D traveling card with:
 * 1. Pure-GPU Navbar-Merge page transitions (card lifts into clicked navbar menu pill,
 *    merges with cyan liquid pulse, then unfolds smoothly into the new page's bespoke layout).
 * 2. 6 distinct architectural card layouts across pages and scroll sections.
 * 3. Smooth zero-jank compositor-only animations (`transform` + `opacity` ONLY).
 */
export function TravelingCardStage() {
  const pathname = usePathname() || "/en";
  const locale: Locale = pathname.startsWith("/id") ? "id" : "en";

  const stageRef = useRef<HTMLDivElement>(null);
  const posRef = useRef<HTMLDivElement>(null);
  const depthRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);
  const energyVeilRef = useRef<HTMLDivElement>(null);
  const frontGlareRef = useRef<HTMLDivElement>(null);
  const backGlareRef = useRef<HTMLDivElement>(null);

  const [hovered, setHovered] = useState(false);
  const [clickFlipped, setClickFlipped] = useState(false);
  const [inNavTransit, setInNavTransit] = useState(false);

  const clickFlippedRef = useRef(false);
  const hoveredRef = useRef(false);
  const dockActiveRef = useRef(false);
  const pendingEmergeRef = useRef<PendingEmerge | null>(null);
  const currentPoseRef = useRef({
    x: 0,
    y: 0,
    flipDeg: 0,
    depthScale: 1,
    depthOpacity: 1,
    restYaw: -4.5,
    vx: 0,
    vy: 0,
    initialized: false,
  });

  const [pair, setPair] = useState<CardPairState>(() => ({
    frontId: "home-hero",
    backId: "home-pillars",
    activeSide: "right",
    activeIndex: 0,
    isFrontVisible: true,
  }));

  const frontFace = useMemo(
    () => resolveCardFace(pair.frontId, pathname, locale),
    [pair.frontId, pathname, locale],
  );
  const backFace = useMemo(
    () => resolveCardFace(pair.backId, pathname, locale),
    [pair.backId, pathname, locale],
  );

  useEffect(() => {
    clickFlippedRef.current = clickFlipped;
  }, [clickFlipped]);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  // Listen for Navbar menu clicks -> run Phase 1 (Lift & Merge into Navbar Pill)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleNavDock = (event: Event) => {
      const payload = (event as CustomEvent<NavDockPayload>).detail;
      if (!payload) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Mobile (`< 1024px`) is handled by MobileCardTransitionOverlay
      if (window.innerWidth < 1024) {
        return;
      }

      // Fallback cleanly on reduced motion or uninitialized desktop card
      if (
        reducedMotion ||
        !currentPoseRef.current.initialized ||
        !posRef.current ||
        !stageRef.current
      ) {
        payload.navigate();
        return;
      }

      // If a previous transition is still settling, navigate directly
      if (dockActiveRef.current) {
        payload.navigate();
        return;
      }

      dockActiveRef.current = true;
      setInNavTransit(true);
      hoveredRef.current = false;
      setHovered(false);
      clickFlippedRef.current = false;
      setClickFlipped(false);

      if (tiltRef.current) {
        tiltRef.current.style.transition = "none";
        tiltRef.current.style.transform =
          "translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)";
      }
      if (frontGlareRef.current) frontGlareRef.current.style.opacity = "0";
      if (backGlareRef.current) backGlareRef.current.style.opacity = "0";

      const stage = stageRef.current;
      const pos = posRef.current;
      const depth = depthRef.current;
      const veil = energyVeilRef.current;

      stage.style.zIndex = "55";
      stage.style.opacity = "1";
      pos.style.pointerEvents = "none";

      if (depth) {
        depth.style.opacity = "1";
        depth.style.transform = "scale(1) rotateX(0deg) rotateZ(0deg)";
      }

      const startX = currentPoseRef.current.x - CARD_W * 0.5;
      const startY = currentPoseRef.current.y - CARD_H * 0.5;
      const dockX = payload.dockX - CARD_W * 0.5;
      const dockY = payload.dockY - CARD_H * 0.5;
      const sx = Math.max(0.24, Math.min(0.45, (payload.dockWidth * 1.05) / CARD_W));
      const sy = 0.088;

      const liftAnim = pos.animate(
        [
          {
            transform: `translate3d(${startX.toFixed(1)}px, ${startY.toFixed(1)}px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg)`,
            opacity: 1,
          },
          {
            transform: `translate3d(${dockX.toFixed(1)}px, ${dockY.toFixed(1)}px, 0px) scale3d(${sx.toFixed(3)}, ${sy}, 1) rotateX(18deg) rotateY(86deg)`,
            opacity: 0.06,
          },
        ],
        {
          duration: 300,
          easing: "cubic-bezier(0.42, 0, 0.2, 1)",
          fill: "forwards",
        },
      );

      const veilAnim = veil?.animate(
        [{ opacity: 0 }, { opacity: 0.82 }],
        {
          duration: 270,
          easing: "ease-in",
          fill: "forwards",
        },
      );

      liftAnim.finished
        .then(() => {
          // Phase 2: Merge pulse inside Navbar pill + trigger route change!
          dispatchNavMergePulse({ surface: "top", spotX: payload.spotX });

          // Hold invisible inside navbar until new route's anchor slot mounts
          pos.style.transform = `translate3d(${dockX.toFixed(1)}px, ${dockY.toFixed(1)}px, 0px) scale3d(${sx.toFixed(3)}, ${sy}, 1)`;
          pos.style.opacity = "0";
          liftAnim.cancel();
          veilAnim?.cancel();
          if (veil) veil.style.opacity = "0.8";

          const safetyTimer = window.setTimeout(() => {
            if (pendingEmergeRef.current) {
              pendingEmergeRef.current = null;
              dockActiveRef.current = false;
              setInNavTransit(false);
              if (posRef.current) posRef.current.style.opacity = "1";
              if (energyVeilRef.current) energyVeilRef.current.style.opacity = "0";
              window.dispatchEvent(new Event("affan-card-refresh"));
            }
          }, 1600);

          pendingEmergeRef.current = {
            dockX,
            dockY,
            sx,
            sy,
            fromPathname: window.location.pathname,
            safetyTimer,
          };

          payload.navigate();
        })
        .catch(() => {
          dockActiveRef.current = false;
          setInNavTransit(false);
          payload.navigate();
        });
    };

    window.addEventListener(NAV_DOCK_EVENT, handleNavDock);
    return () => window.removeEventListener(NAV_DOCK_EVENT, handleNavDock);
  }, []);

  // Main scroll-tracking loop + Phase 3 (Emerge smoothly from Navbar on new route!)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let slots: SlotNode[] = [];
    let rafId: number | null = null;
    let lastTime = 0;
    let lastFrontId = "";
    let lastBackId = "";
    let lastActiveIdx = -1;
    let lastBehindState: boolean | null = null;
    let emergeTimer: number | null = null;

    const current = currentPoseRef.current;

    const applyDOM = (behind: boolean, visible: boolean) => {
      if (dockActiveRef.current) return;

      const stage = stageRef.current;
      const pos = posRef.current;
      const depth = depthRef.current;
      const flip = flipRef.current;

      if (stage) {
        stage.style.opacity = visible ? "1" : "0";
        if (lastBehindState !== behind) {
          lastBehindState = behind;
          stage.style.zIndex = behind ? "5" : "25";
        }
      }

      if (pos) {
        pos.style.opacity = "1";
        pos.style.pointerEvents = behind || !visible ? "none" : "auto";
        pos.style.transform = `translate3d(${(current.x - CARD_W * 0.5).toFixed(2)}px, ${(current.y - CARD_H * 0.5).toFixed(2)}px, 0px)`;
      }

      if (depth) {
        const bankZ = Math.max(-5, Math.min(5, current.vx * 0.0075));
        const bankX = Math.max(-4, Math.min(4, -current.vy * 0.0065));
        depth.style.opacity = current.depthOpacity.toFixed(3);
        depth.style.transform = `scale3d(${current.depthScale.toFixed(4)}, ${current.depthScale.toFixed(4)}, 1) rotateX(${bankX.toFixed(2)}deg) rotateZ(${bankZ.toFixed(2)}deg)`;
      }

      if (flip) {
        const yawOffset = hoveredRef.current ? 0 : current.restYaw;
        flip.style.transform = `rotateY(${(current.flipDeg + yawOffset).toFixed(2)}deg)`;
      }
    };

    const tick = (now: number) => {
      rafId = null;

      if (dockActiveRef.current) return;

      if (window.innerWidth < 1024) {
        applyDOM(true, false);
        return;
      }

      if (slots.length === 0) {
        slots = scanPageSlots();
      }

      const target = computeTargetPose(slots, clickFlippedRef.current);
      if (!target) {
        applyDOM(true, false);
        return;
      }

      if (target.isCrossing && clickFlippedRef.current) {
        clickFlippedRef.current = false;
        setClickFlipped(false);
      }

      if (
        target.frontId !== lastFrontId ||
        target.backId !== lastBackId ||
        target.activeIndex !== lastActiveIdx
      ) {
        lastFrontId = target.frontId;
        lastBackId = target.backId;
        lastActiveIdx = target.activeIndex;
        setPair({
          frontId: target.frontId,
          backId: target.backId,
          activeSide: target.activeSide,
          activeIndex: target.activeIndex,
          isFrontVisible: target.isFrontVisible,
        });
      }

      if (!current.initialized || reducedMotion) {
        current.x = target.x;
        current.y = target.y;
        current.flipDeg = target.flipDeg;
        current.depthScale = target.depthScale;
        current.depthOpacity = target.depthOpacity;
        current.restYaw = target.restYaw;
        current.vx = 0;
        current.vy = 0;
        current.initialized = true;
        lastTime = now;
        applyDOM(target.isCrossing || target.nearChrome, true);
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const alphaPos = 1 - Math.exp(-9.2 * dt);
      const alphaFlip = 1 - Math.exp(-7.8 * dt);

      const prevX = current.x;
      const prevY = current.y;

      current.x = lerp(current.x, target.x, alphaPos);
      current.y = lerp(current.y, target.y, alphaPos);
      current.flipDeg = lerp(current.flipDeg, target.flipDeg, alphaFlip);
      current.depthScale = lerp(current.depthScale, target.depthScale, alphaPos);
      current.depthOpacity = lerp(
        current.depthOpacity,
        target.depthOpacity,
        alphaPos,
      );
      current.restYaw = lerp(current.restYaw, target.restYaw, alphaPos);

      current.vx = (current.x - prevX) / dt;
      current.vy = (current.y - prevY) / dt;

      const distX = Math.abs(current.x - target.x);
      const distY = Math.abs(current.y - target.y);
      const modFlip = ((current.flipDeg % 180) + 180) % 180;
      const midFlip = modFlip > 10 && modFlip < 170;

      const isBehind =
        target.isCrossing ||
        target.nearChrome ||
        distX > 14 ||
        (midFlip && !clickFlippedRef.current);

      if (isBehind && hoveredRef.current) {
        hoveredRef.current = false;
        setHovered(false);
        if (tiltRef.current) {
          tiltRef.current.style.transform =
            "translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)";
        }
        if (frontGlareRef.current) frontGlareRef.current.style.opacity = "0";
        if (backGlareRef.current) backGlareRef.current.style.opacity = "0";
      }

      applyDOM(isBehind, true);

      const stillMoving =
        distX > 0.15 ||
        distY > 0.15 ||
        Math.abs(current.flipDeg - target.flipDeg) > 0.15 ||
        Math.abs(current.depthScale - target.depthScale) > 0.002 ||
        Math.abs(current.vx) > 2 ||
        Math.abs(current.vy) > 2;

      if (stillMoving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        current.vx = 0;
        current.vy = 0;
        applyDOM(target.isCrossing || target.nearChrome, true);
      }
    };

    const schedule = () => {
      if (dockActiveRef.current) return;
      if (rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const rescanAndSchedule = () => {
      if (dockActiveRef.current) return;
      slots = scanPageSlots();
      schedule();
    };

    // === PHASE 3: Check if we arrived from a Navbar-Merge transition ===
    const pending = pendingEmergeRef.current;
    if (pending) {
      window.clearTimeout(pending.safetyTimer);
      pendingEmergeRef.current = null;

      // Ensure new page starts cleanly at top before measuring destination slot
      window.scrollTo({ top: 0, behavior: "instant" });

      // Wait ~110ms for the new route DOM & sticky anchor slot to paint cleanly
      emergeTimer = window.setTimeout(() => {
        slots = scanPageSlots();
        const target = computeTargetPose(slots, false);
        const pos = posRef.current;
        const flip = flipRef.current;
        const veil = energyVeilRef.current;
        const stage = stageRef.current;

        if (!target || !pos || !stage) {
          dockActiveRef.current = false;
          setInNavTransit(false);
          if (veil) veil.style.opacity = "0";
          rescanAndSchedule();
          return;
        }

        // Sync new page's bespoke card face while still docked inside navbar
        lastFrontId = target.frontId;
        lastBackId = target.backId;
        lastActiveIdx = target.activeIndex;
        setPair({
          frontId: target.frontId,
          backId: target.backId,
          activeSide: target.activeSide,
          activeIndex: target.activeIndex,
          isFrontVisible: target.isFrontVisible,
        });

        // Wait 2 animation frames so React commits the new bespoke card layout BEFORE unfolding out of navbar
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            if (flip) {
              flip.style.transform = `rotateY(${target.restYaw.toFixed(2)}deg)`;
            }

            const destX = target.x - CARD_W * 0.5;
            const destY = target.y - CARD_H * 0.5;

            stage.style.opacity = "1";
            stage.style.zIndex = "55";

            const emergeAnim = pos.animate(
              [
                {
                  transform: `translate3d(${pending.dockX.toFixed(1)}px, ${pending.dockY.toFixed(1)}px, 0px) scale3d(${pending.sx.toFixed(3)}, ${pending.sy}, 1) rotateX(-16deg) rotateY(-86deg)`,
                  opacity: 0.14,
                },
                {
                  transform: `translate3d(${destX.toFixed(1)}px, ${destY.toFixed(1)}px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg)`,
                  opacity: 1,
                },
              ],
              {
                duration: 430,
                easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                fill: "forwards",
              },
            );

            const veilOut = veil?.animate(
              [{ opacity: 0.78 }, { opacity: 0 }],
              {
                duration: 280,
                easing: "ease-out",
                fill: "forwards",
              },
            );

            emergeAnim.finished
              .then(() => {
                emergeAnim.cancel();
                veilOut?.cancel();
                if (veil) veil.style.opacity = "0";

                // Hand off seamlessly to scroll loop at exact landed coordinates (zero jump!)
                current.x = target.x;
                current.y = target.y;
                current.flipDeg = target.flipDeg;
                current.depthScale = 1;
                current.depthOpacity = 1;
                current.restYaw = target.restYaw;
                current.vx = 0;
                current.vy = 0;
                current.initialized = true;

                dockActiveRef.current = false;
                setInNavTransit(false);
                lastBehindState = null;
                applyDOM(target.isCrossing || target.nearChrome, true);
              })
              .catch(() => {
                dockActiveRef.current = false;
                setInNavTransit(false);
                if (veil) veil.style.opacity = "0";
                rescanAndSchedule();
              });
          });
        });
      }, 115);
    } else {
      // Normal mount or browser back/forward navigation
      current.initialized = false;
      slots = scanPageSlots();
      schedule();
    }

    const t1 = window.setTimeout(rescanAndSchedule, 140);
    const t2 = window.setTimeout(rescanAndSchedule, 460);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => rescanAndSchedule())
        : null;
    resizeObserver?.observe(document.body);

    const handleTrigger = () => schedule();
    window.addEventListener("scroll", handleTrigger, { passive: true });
    window.addEventListener("resize", rescanAndSchedule, { passive: true });
    window.addEventListener("affan-card-refresh", handleTrigger);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (emergeTimer !== null) window.clearTimeout(emergeTimer);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", handleTrigger);
      window.removeEventListener("resize", rescanAndSchedule);
      window.removeEventListener("affan-card-refresh", handleTrigger);
    };
  }, [pathname]);

  const handleMouseEnter = () => {
    if (dockActiveRef.current) return;
    setHovered(true);
    window.dispatchEvent(new Event("affan-card-refresh"));
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (dockActiveRef.current) return;
    const target = tiltRef.current;
    if (!target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;

    const tiltY = nx * 28;
    const tiltX = -ny * 22;
    const tiltZ = nx * 3.5;
    const pullX = nx * 12;
    const pullY = ny * 9;

    target.style.transition = "transform 110ms ease-out";
    target.style.transform = `translate3d(${pullX.toFixed(1)}px, ${pullY.toFixed(1)}px, 12px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) rotateZ(${tiltZ.toFixed(2)}deg)`;

    const gxFront = (nx + 0.5) * 100;
    const gxBack = 100 - gxFront;
    const gy = (ny + 0.5) * 100;

    if (frontGlareRef.current) {
      frontGlareRef.current.style.opacity = "1";
      frontGlareRef.current.style.background = `radial-gradient(circle at ${gxFront.toFixed(1)}% ${gy.toFixed(1)}%, rgba(255, 255, 255, 0.58) 0%, rgba(125, 211, 252, 0.28) 26%, rgba(196, 181, 253, 0.16) 46%, rgba(9, 13, 22, 0) 70%)`;
    }
    if (backGlareRef.current) {
      backGlareRef.current.style.opacity = "1";
      backGlareRef.current.style.background = `radial-gradient(circle at ${gxBack.toFixed(1)}% ${gy.toFixed(1)}%, rgba(255, 255, 255, 0.58) 0%, rgba(125, 211, 252, 0.28) 26%, rgba(196, 181, 253, 0.16) 46%, rgba(9, 13, 22, 0) 70%)`;
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (tiltRef.current) {
      tiltRef.current.style.transition =
        "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)";
      tiltRef.current.style.transform =
        "translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)";
    }
    if (frontGlareRef.current) frontGlareRef.current.style.opacity = "0";
    if (backGlareRef.current) backGlareRef.current.style.opacity = "0";
    window.dispatchEvent(new Event("affan-card-refresh"));
  };

  const handleToggleFlip = () => {
    if (dockActiveRef.current) return;
    setClickFlipped((prev) => {
      const next = !prev;
      clickFlippedRef.current = next;
      window.dispatchEvent(new Event("affan-card-refresh"));
      return next;
    });
  };

  const showCrestOnFront = clickFlipped && !pair.isFrontVisible;
  const showCrestOnBack = clickFlipped && pair.isFrontVisible;
  const activeFace = pair.isFrontVisible ? frontFace : backFace;

  return (
    <div
      ref={stageRef}
      style={{ opacity: 0, zIndex: 25 }}
      className="pointer-events-none fixed inset-0 hidden overflow-hidden transition-opacity duration-200 lg:block"
    >
      <div
        ref={posRef}
        role="button"
        tabIndex={0}
        aria-pressed={clickFlipped}
        aria-label={`Interactive 3D card — ${activeFace.headline}. Click to flip.`}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleToggleFlip}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggleFlip();
          }
        }}
        data-cursor="interactive"
        style={{
          width: `${CARD_W}px`,
          height: `${CARD_H}px`,
          perspective: "1350px",
          willChange: "transform, opacity",
          contain: "layout style",
        }}
        className="absolute top-0 left-0 cursor-pointer rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
      >
        <div
          ref={depthRef}
          style={{
            transformStyle: "preserve-3d",
            willChange: "transform, opacity",
          }}
          className="relative h-full w-full"
        >
          {/* Blue-cyan studio halo that physically follows the card in BOTH Dark & Light modes */}
          <div
            aria-hidden="true"
            style={{
              transform: hovered
                ? "translateZ(-28px) scale(1.12)"
                : "translateZ(-28px) scale(1)",
              opacity: hovered ? 1 : 0.85,
            }}
            className="signature-card-halo pointer-events-none absolute -inset-16 rounded-full"
          />

          <div
            data-hovered={hovered && !inNavTransit}
            className="card-hover-stage h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="animate-card-sway h-full w-full"
              style={{
                transformStyle: "preserve-3d",
                animationPlayState: hovered || inNavTransit ? "paused" : "running",
              }}
            >
              <div
                ref={tiltRef}
                style={{
                  transformStyle: "preserve-3d",
                  willChange: "transform",
                }}
                className="h-full w-full"
              >
                <div
                  ref={flipRef}
                  style={{
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                  }}
                  className="relative h-full w-full"
                >
                  {/* Thin metallic core layer for realistic edge thickness mid-flip */}
                  <div
                    style={{ transform: "translateZ(0px)" }}
                    className="absolute inset-0 rounded-[10px] border border-[#38BDF8]/45 bg-[#CBD5E1]"
                  />

                  {/* Front Face (0deg, 360deg, 720deg...) */}
                  <CardFaceVisual
                    face={showCrestOnFront ? activeFace : frontFace}
                    showCrest={showCrestOnFront}
                    hovered={hovered}
                    glareRef={frontGlareRef}
                  />

                  {/* Back Face (180deg, 540deg...) */}
                  <CardFaceVisual
                    face={showCrestOnBack ? activeFace : backFace}
                    showCrest={showCrestOnBack}
                    hovered={hovered}
                    glareRef={backGlareRef}
                    isBackFace
                  />
                </div>

                {/* Pure GPU opacity-only cobalt-cyan merge veil (sits cleanly over front OR back face) */}
                <div
                  ref={energyVeilRef}
                  aria-hidden="true"
                  style={{
                    opacity: 0,
                    transform: "translateZ(6px)",
                    willChange: "opacity",
                  }}
                  className="pointer-events-none absolute inset-0 rounded-[10px] bg-gradient-to-br from-[#3B82F6] to-[#38BDF8]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
