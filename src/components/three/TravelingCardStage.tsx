"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type RefObject,
} from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { profile } from "@/content/profile";
import {
  resolveCardFace,
  type CardSide,
  type DynamicCardFace,
} from "@/content/cardDeck";
import type { Locale } from "@/i18n/config";
import { withBasePath } from "@/lib/utils";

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

const CARD_W = 328;
const CARD_H = 464;

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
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

  // Compute crossing windows between consecutive sections (starts BEFORE leaving section i,
  // finishes cleanly AFTER arriving in section i+1, leaving a comfortable stay zone in every section).
  const transitions: Array<{ start: number; end: number }> = [];
  for (let i = 0; i < metrics.length - 1; i++) {
    const cur = metrics[i];
    const nxt = metrics[i + 1];
    const curMid = (cur.docTop + cur.docBottom) * 0.5;
    const nxtMid = (nxt.docTop + nxt.docBottom) * 0.5;

    let start = cur.docBottom - Math.min(240, cur.height * 0.34);
    let end = nxt.docTop + Math.min(220, nxt.height * 0.3);

    // Guarantee a clean middle stay zone in both sections
    start = Math.max(curMid + 16, start);
    end = Math.min(nxtMid - 16, end);

    // Ensure at least a smooth 140px transition runway even on compact sections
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
      restYaw: m.slot.side === "right" ? -5 : 5,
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
      const depthScale = 1 - 0.16 * depthWave;
      const depthOpacity = 1 - 0.28 * depthWave;
      const isCrossing = rawT > 0.015 && rawT < 0.985;

      // Keep the real double-sided card mapping consistent for both scrolling down and back up!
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
          from.slot.side === "right" ? -5 : 5,
          to.slot.side === "right" ? -5 : 5,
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

interface CardFaceVisualProps {
  face: DynamicCardFace;
  showCrest: boolean;
  hovered: boolean;
  glareRef: RefObject<HTMLDivElement | null>;
  isBackFace?: boolean;
}

function CardFaceVisual({
  face,
  showCrest,
  hovered,
  glareRef,
  isBackFace = false,
}: CardFaceVisualProps) {
  const faceTransform = isBackFace
    ? "rotateY(180deg) translateZ(2px)"
    : "translateZ(2px)";

  if (showCrest) {
    return (
      <div
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          transform: faceTransform,
          boxShadow: hovered
            ? "0 34px 72px -20px rgba(3, 7, 18, 0.96), 0 0 46px -10px rgba(56, 189, 248, 0.45)"
            : "0 24px 52px -24px rgba(3, 7, 18, 0.9)",
        }}
        className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[28px] border border-[#38BDF8]/38 bg-gradient-to-br from-[#0F182D] via-[#090F1D] to-[#0C1A30] p-6 text-center"
      >
        <div
          ref={glareRef}
          aria-hidden="true"
          style={{ opacity: 0, transition: "opacity 280ms ease" }}
          className="pointer-events-none absolute inset-0 z-20"
        />

        <p className="font-mono-tech relative z-10 text-[10px] tracking-[0.2em] text-[#94A3B8] uppercase">
          {face.step} · {face.eyebrow}
        </p>

        <div className="relative z-10 flex flex-col items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#38BDF8]/40 bg-[#090D16]/85 shadow-[0_0_32px_-8px_rgba(56,189,248,0.52)]">
            <span className="font-display text-4xl font-bold text-[#F3F6FC]">
              A<span className="text-[#38BDF8]">.</span>
            </span>
          </div>
          <p className="font-display mt-6 text-xl font-bold text-[#F3F6FC]">
            {face.headline}
          </p>
          <p className="mt-2 text-xs text-[#94A3B8]">
            Beyond Code, Building Impact.
          </p>
        </div>

        <span className="font-mono-tech relative z-10 rounded-full border border-[#38BDF8]/30 bg-[#3B82F6]/12 px-3 py-1 text-[10px] tracking-[0.16em] text-[#93C5FD] uppercase">
          AFFAN // 2026
        </span>
      </div>
    );
  }

  return (
    <div
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: faceTransform,
        boxShadow: hovered
          ? "0 34px 72px -20px rgba(3, 7, 18, 0.96), 0 0 46px -10px rgba(56, 189, 248, 0.5)"
          : "0 24px 52px -24px rgba(3, 7, 18, 0.9)",
        borderColor: hovered
          ? "rgba(56, 189, 248, 0.68)"
          : "rgba(148, 163, 184, 0.28)",
        transition: "box-shadow 360ms ease, border-color 360ms ease",
      }}
      className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] border bg-gradient-to-br from-[#131E35] via-[#0C1322] to-[#0B192E] p-6"
    >
      {/* Ambient top-right spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 86% 14%, ${face.accentHex}36 0%, ${face.glowHex}10 38%, rgba(9,13,22,0) 68%)`,
        }}
      />

      {/* Dynamic cursor-tracking specular glass glare */}
      <div
        ref={glareRef}
        aria-hidden="true"
        style={{ opacity: 0, transition: "opacity 280ms ease" }}
        className="pointer-events-none absolute inset-0 z-20"
      />

      {/* Top accent bar + step badge */}
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <span
            className="h-1 w-16 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${face.accentHex}, ${face.glowHex})`,
            }}
          />
          <span className="font-mono-tech rounded-full border border-[#38BDF8]/35 bg-[#3B82F6]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#F3F6FC]">
            {face.step}
          </span>
        </div>

        <p
          className="font-mono-tech mt-3 text-[10px] font-semibold tracking-[0.18em] uppercase"
          style={{ color: face.glowHex }}
        >
          {face.eyebrow}
        </p>
      </div>

      {/* Portrait mode vs Section summary mode */}
      {face.showPhoto ? (
        <div className="relative z-10 my-3.5 flex flex-1 flex-col justify-between">
          <div className="relative aspect-[4/4.25] w-full overflow-hidden rounded-2xl border border-[#38BDF8]/30 bg-[#090D16]">
            <Image
              src={withBasePath(profile.profileImage)}
              alt={`${profile.fullName} portrait`}
              fill
              priority
              sizes="328px"
              className="scale-[1.12] object-cover object-[50%_44%]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090D16]/85 to-transparent" />
          </div>

          <div className="mt-3.5">
            <p className="font-display text-[1.75rem] leading-tight font-bold tracking-tight text-[#F3F6FC]">
              {face.headline}
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#94A3B8]">
              {face.subline}
            </p>
          </div>
        </div>
      ) : (
        <div className="relative z-10 my-4 flex flex-1 flex-col justify-between">
          <div>
            <h3 className="font-display text-[1.75rem] leading-tight font-bold tracking-tight text-[#F3F6FC]">
              {face.headline}
            </h3>
            <p className="mt-2.5 text-[13px] leading-relaxed text-[#94A3B8]">
              {face.subline}
            </p>
          </div>

          <div className="mt-4 space-y-2.5 border-t border-[#94A3B8]/16 pt-4">
            {face.highlights.slice(0, 3).map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-[#3B82F6]/22 bg-[#090D16]/75 px-3.5 py-2.5"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: face.glowHex }}
                />
                <span className="truncate text-[13px] font-medium text-[#F3F6FC]/92">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#94A3B8]/16 pt-3 font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase">
        <span style={{ color: face.glowHex }}>{face.footerLeft}</span>
        <span className="text-[#F3F6FC]">{face.footerRight}</span>
      </div>
    </div>
  );
}

/**
 * Single continuous 3D traveling card anchored to each section's dedicated empty 300px slot:
 * - Literally ONE card traveling across the entire page (Right -> Left -> Right -> Left).
 * - Stays rock-steady in the center of each section's empty column (zero collisions).
 * - Immediately drops BEHIND page content (`z-index: 5 < main z-10`) BEFORE crossing any boundary,
 *   glides smoothly & slowly across while performing EXACTLY ONE 180° flip, and returns in front
 *   (`z-index: 25`) ONLY after arriving inside the destination empty slot.
 * - Full tactile interactions: alive idle 3D sway, zoom-out -> zoom-in hover pop + breathing,
 *   magnetic cursor 3D tilt, dual-sided specular glare, and click-to-flip.
 */
export function TravelingCardStage() {
  const pathname = usePathname() || "/en";
  const locale: Locale = pathname.startsWith("/id") ? "id" : "en";

  const stageRef = useRef<HTMLDivElement>(null);
  const posRef = useRef<HTMLDivElement>(null);
  const depthRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);
  const frontGlareRef = useRef<HTMLDivElement>(null);
  const backGlareRef = useRef<HTMLDivElement>(null);

  const [hovered, setHovered] = useState(false);
  const [clickFlipped, setClickFlipped] = useState(false);
  const clickFlippedRef = useRef(false);
  const hoveredRef = useRef(false);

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

  // Sync ref mirrors for the zero-rerender rAF loop
  useEffect(() => {
    clickFlippedRef.current = clickFlipped;
  }, [clickFlipped]);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let slots: SlotNode[] = [];
    let rafId: number | null = null;
    let lastTime = 0;
    let initialized = false;
    let lastFrontId = "";
    let lastBackId = "";
    let lastActiveIdx = -1;
    let lastBehindState: boolean | null = null;

    const current = {
      x: 0,
      y: 0,
      flipDeg: 0,
      depthScale: 1,
      depthOpacity: 1,
      restYaw: -5,
      vx: 0,
      vy: 0,
    };

    const scanSlots = () => {
      const anchors = Array.from(
        document.querySelectorAll<HTMLElement>("[data-card-anchor]"),
      );
      slots = anchors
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
    };

    const applyDOM = (behind: boolean, visible: boolean) => {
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
        pos.style.pointerEvents = behind || !visible ? "none" : "auto";
        pos.style.transform = `translate3d(${(current.x - CARD_W * 0.5).toFixed(2)}px, ${(current.y - CARD_H * 0.5).toFixed(2)}px, 0px)`;
      }

      if (depth) {
        const bankZ = Math.max(-5.5, Math.min(5.5, current.vx * 0.008));
        const bankX = Math.max(-4.5, Math.min(4.5, -current.vy * 0.007));
        depth.style.opacity = current.depthOpacity.toFixed(3);
        depth.style.transform = `scale(${current.depthScale.toFixed(4)}) rotateX(${bankX.toFixed(2)}deg) rotateZ(${bankZ.toFixed(2)}deg)`;
      }

      if (flip) {
        const yawOffset = hoveredRef.current ? 0 : current.restYaw;
        flip.style.transform = `rotateY(${(current.flipDeg + yawOffset).toFixed(2)}deg)`;
      }
    };

    const tick = (now: number) => {
      rafId = null;

      if (window.innerWidth < 1024) {
        applyDOM(true, false);
        return;
      }

      if (slots.length === 0) {
        scanSlots();
      }

      const target = computeTargetPose(slots, clickFlippedRef.current);
      if (!target) {
        applyDOM(true, false);
        return;
      }

      // Auto-reset manual click flip as soon as the card begins crossing sections
      if (target.isCrossing && clickFlippedRef.current) {
        clickFlippedRef.current = false;
        setClickFlipped(false);
      }

      // Sync React card faces ONLY when section pair changes (0 renders during smooth scroll!)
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

      if (!initialized || reducedMotion) {
        current.x = target.x;
        current.y = target.y;
        current.flipDeg = target.flipDeg;
        current.depthScale = target.depthScale;
        current.depthOpacity = target.depthOpacity;
        current.restYaw = target.restYaw;
        current.vx = 0;
        current.vy = 0;
        initialized = true;
        lastTime = now;
        applyDOM(target.isCrossing || target.nearChrome, true);
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Framerate-independent liquid inertial smoothing
      const alphaPos = 1 - Math.exp(-8.5 * dt);
      const alphaFlip = 1 - Math.exp(-7.2 * dt);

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

      // Guarantee card stays BEHIND <main z-10> whenever crossing, mid-flight, or near Navbar/Footer!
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
      if (rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const rescanAndSchedule = () => {
      scanSlots();
      schedule();
    };

    // Initial scan + follow-up scan after route/PageTransition settles
    scanSlots();
    schedule();
    const t1 = window.setTimeout(rescanAndSchedule, 120);
    const t2 = window.setTimeout(rescanAndSchedule, 420);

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
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", handleTrigger);
      window.removeEventListener("resize", rescanAndSchedule);
      window.removeEventListener("affan-card-refresh", handleTrigger);
    };
  }, [pathname]);

  const handleMouseEnter = () => {
    setHovered(true);
    window.dispatchEvent(new Event("affan-card-refresh"));
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const target = tiltRef.current;
    if (!target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;

    const tiltY = nx * 30; // ±15deg
    const tiltX = -ny * 24; // ±12deg
    const tiltZ = nx * 4; // ±2deg bank
    const pullX = nx * 14; // magnetic cursor follow
    const pullY = ny * 10;

    target.style.transition = "transform 110ms ease-out";
    target.style.transform = `translate3d(${pullX.toFixed(1)}px, ${pullY.toFixed(1)}px, 12px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) rotateZ(${tiltZ.toFixed(2)}deg)`;

    const gxFront = (nx + 0.5) * 100;
    const gxBack = 100 - gxFront;
    const gy = (ny + 0.5) * 100;

    if (frontGlareRef.current) {
      frontGlareRef.current.style.opacity = "1";
      frontGlareRef.current.style.background = `radial-gradient(circle at ${gxFront.toFixed(1)}% ${gy.toFixed(1)}%, rgba(186, 230, 253, 0.28) 0%, rgba(56, 189, 248, 0.1) 36%, rgba(9, 13, 22, 0) 68%)`;
    }
    if (backGlareRef.current) {
      backGlareRef.current.style.opacity = "1";
      backGlareRef.current.style.background = `radial-gradient(circle at ${gxBack.toFixed(1)}% ${gy.toFixed(1)}%, rgba(186, 230, 253, 0.28) 0%, rgba(56, 189, 248, 0.1) 36%, rgba(9, 13, 22, 0) 68%)`;
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (tiltRef.current) {
      tiltRef.current.style.transition =
        "transform 620ms cubic-bezier(0.22, 1, 0.36, 1)";
      tiltRef.current.style.transform =
        "translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)";
    }
    if (frontGlareRef.current) frontGlareRef.current.style.opacity = "0";
    if (backGlareRef.current) backGlareRef.current.style.opacity = "0";
    window.dispatchEvent(new Event("affan-card-refresh"));
  };

  const handleToggleFlip = () => {
    setClickFlipped((prev) => {
      const next = !prev;
      clickFlippedRef.current = next;
      window.dispatchEvent(new Event("affan-card-refresh"));
      return next;
    });
  };

  // When user clicks a parked card, show the executive "A." crest on the revealed opposite side
  const showCrestOnFront = clickFlipped && !pair.isFrontVisible;
  const showCrestOnBack = clickFlipped && pair.isFrontVisible;
  const activeFace = pair.isFrontVisible ? frontFace : backFace;

  return (
    <div
      ref={stageRef}
      style={{ opacity: 0, zIndex: 25 }}
      className="pointer-events-none fixed inset-0 hidden overflow-hidden transition-opacity duration-300 lg:block"
    >
      {/* Single card positioned smoothly onto active section's empty anchor slot */}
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
          willChange: "transform",
        }}
        className="absolute top-0 left-0 cursor-pointer rounded-[28px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
      >
        {/* Depth + aerodynamic banking layer (recedes behind content while crossing) */}
        <div
          ref={depthRef}
          style={{
            transformStyle: "preserve-3d",
            willChange: "transform, opacity",
          }}
          className="h-full w-full"
        >
          {/* Tactile hover zoom-out -> zoom-in pop + alive hover breathing */}
          <div
            data-hovered={hovered}
            className="card-hover-stage h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Alive continuous 3D idle sway (pauses cleanly on hover) */}
            <div
              className="animate-card-sway h-full w-full"
              style={{
                transformStyle: "preserve-3d",
                animationPlayState: hovered ? "paused" : "running",
              }}
            >
              {/* Real-time magnetic cursor 3D tilt */}
              <div
                ref={tiltRef}
                style={{
                  transformStyle: "preserve-3d",
                  willChange: "transform",
                }}
                className="h-full w-full"
              >
                {/* Single 180°-per-section double-sided 3D flip body */}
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
                    className="absolute inset-0 rounded-[28px] border border-[#38BDF8]/40 bg-[#122645]"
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
