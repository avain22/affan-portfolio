"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { resolveCardFace, type CardSide } from "@/content/cardDeck";
import type { Locale } from "@/i18n/config";
import {
  dispatchNavMergePulse,
  NAV_DOCK_EVENT,
  type NavDockPayload,
} from "@/lib/navTransition";
import { CardFaceVisual } from "./CardFaceVisual";

interface CachedLane {
  sectionId: string;
  side: CardSide;
  leftX: number;
  docTop: number;
  docBottom: number;
}

interface CardPairState {
  frontId: string;
  backId: string;
  activeIndex: number;
  isFrontVisible: boolean;
}

interface PendingEmerge {
  dockX: number;
  dockY: number;
  sx: number;
  sy: number;
  safetyTimer: number;
}

const CARD_W = 328;
const CARD_H = 464;
const GLIDE_DURATION_MS = 760;
const GLIDE_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

function getRestTopY(vh: number): number {
  return Math.round(Math.max(88, (vh + 56 - CARD_H) * 0.5));
}

/**
 * Measures all `[data-card-lane]` columns ONCE on mount, route change, or resize.
 * Zero DOM reads happen during normal scrolling!
 */
function scanLanes(): { lanes: CachedLane[]; footerTop: number } {
  const nodes = Array.from(
    document.querySelectorAll<HTMLElement>("[data-card-lane]"),
  );
  const scrollY = window.scrollY;
  const lanes: CachedLane[] = [];

  for (let i = 0; i < nodes.length; i++) {
    const lane = nodes[i];
    const sectionId = lane.dataset.cardLane || "";
    if (!sectionId) continue;

    const rect = lane.getBoundingClientRect();
    if (rect.width < 100) continue;

    const side: CardSide = lane.dataset.cardSide === "left" ? "left" : "right";
    const cx = rect.left + rect.width * 0.5;

    lanes.push({
      sectionId,
      side,
      leftX: Math.round(cx - CARD_W * 0.5),
      docTop: rect.top + scrollY,
      docBottom: rect.bottom + scrollY,
    });
  }

  const footer = document.querySelector("footer");
  const footerTop = footer
    ? footer.getBoundingClientRect().top + scrollY
    : Number.POSITIVE_INFINITY;

  return { lanes, footerTop };
}

/**
 * Pure arithmetic O(N) lookup of which section lane owns the current viewport center.
 */
function findActiveLaneIndex(
  lanes: CachedLane[],
  scrollY: number,
  vh: number,
): number {
  if (lanes.length <= 1) return 0;
  const focusY = scrollY + vh * 0.5;

  for (let i = 0; i < lanes.length - 1; i++) {
    const cur = lanes[i];
    const nxt = lanes[i + 1];
    const boundary = (cur.docBottom + nxt.docTop) * 0.5;
    if (focusY < boundary) {
      return i;
    }
  }
  return lanes.length - 1;
}

/**
 * Single continuous traveling 3D collector card engineered for locked 60-120fps on desktop (`lg+`):
 * - ZERO `requestAnimationFrame` scroll loop & ZERO `getBoundingClientRect()` during scroll
 * - Only 2 GPU-composited properties (`posRef` `translate3d` + `flipRef` `rotateY`),
 *   animated by a single unbroken CSS compositor transition whenever you enter a new section
 * - Preloads the hidden opposite face AFTER each flip finishes -> zero React re-render mid-flip
 * - Full Navbar-Merge transition when clicking any Navbar link or Back button
 */
export function TravelingCardStage() {
  const pathname = usePathname() || "/en";
  const locale: Locale = pathname.startsWith("/id") ? "id" : "en";

  const stageRef = useRef<HTMLDivElement>(null);
  const posRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  const [clickFlipped, setClickFlipped] = useState(false);
  const clickFlippedRef = useRef(false);
  const dockActiveRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const pendingEmergeRef = useRef<PendingEmerge | null>(null);

  const activePoseRef = useRef({
    index: -1,
    leftX: 0,
    topY: 180,
    flipDeg: 0,
    side: "right" as CardSide,
    initialized: false,
  });

  const [pair, setPair] = useState<CardPairState>({
    frontId: "home-hero",
    backId: "home-pillars",
    activeIndex: 0,
    isFrontVisible: true,
  });
  const pairRef = useRef<CardPairState>(pair);

  const frontFace = useMemo(
    () => resolveCardFace(pair.frontId, pathname, locale),
    [pair.frontId, pathname, locale],
  );
  const backFace = useMemo(
    () => resolveCardFace(pair.backId, pathname, locale),
    [pair.backId, pathname, locale],
  );

  useEffect(() => {
    pairRef.current = pair;
  }, [pair]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = () => {
      reducedMotionRef.current = mq.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Phase 1: Lift & Merge smoothly into clicked Navbar menu pill
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleNavDock = (event: Event) => {
      const payload = (event as CustomEvent<NavDockPayload>).detail;
      if (!payload) return;

      if (window.innerWidth < 1024) return;

      const stage = stageRef.current;
      const pos = posRef.current;
      const veil = veilRef.current;

      if (
        reducedMotionRef.current ||
        dockActiveRef.current ||
        !activePoseRef.current.initialized ||
        !stage ||
        !pos
      ) {
        payload.navigate();
        return;
      }

      dockActiveRef.current = true;
      clickFlippedRef.current = false;
      setClickFlipped(false);

      stage.style.zIndex = "55";
      stage.style.opacity = "1";
      pos.style.pointerEvents = "none";
      pos.style.transition = "none";

      const startX = activePoseRef.current.leftX;
      const startY = activePoseRef.current.topY;
      const dockX = payload.dockX - CARD_W * 0.5;
      const dockY = payload.dockY - CARD_H * 0.5;
      const sx = Math.max(0.24, Math.min(0.45, (payload.dockWidth * 1.05) / CARD_W));
      const sy = 0.088;

      const liftAnim = pos.animate(
        [
          {
            transform: `translate3d(${startX}px, ${startY}px, 0px) scale3d(1, 1, 1)`,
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

      const veilIn = veil?.animate([{ opacity: 0 }, { opacity: 0.8 }], {
        duration: 230,
        easing: "ease-in",
        fill: "forwards",
      });

      liftAnim.finished
        .then(() => {
          dispatchNavMergePulse({ surface: "top", spotX: payload.spotX });

          pos.style.transform = `translate3d(${dockX.toFixed(1)}px, ${dockY.toFixed(1)}px, 0px) scale3d(${sx.toFixed(3)}, ${sy}, 1)`;
          pos.style.opacity = "0";
          liftAnim.cancel();
          veilIn?.cancel();
          if (veil) veil.style.opacity = "0.78";

          const safetyTimer = window.setTimeout(() => {
            if (pendingEmergeRef.current) {
              pendingEmergeRef.current = null;
              dockActiveRef.current = false;
              if (posRef.current) posRef.current.style.opacity = "1";
              if (veilRef.current) veilRef.current.style.opacity = "0";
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
          dockActiveRef.current = false;
          payload.navigate();
        });
    };

    window.addEventListener(NAV_DOCK_EVENT, handleNavDock);
    return () => window.removeEventListener(NAV_DOCK_EVENT, handleNavDock);
  }, []);

  // Discrete Pure-GPU Compositor Section Glide + Phase 3 Navbar Emerge
  useEffect(() => {
    if (typeof window === "undefined") return;

    let lanes: CachedLane[] = [];
    let footerTop = Number.POSITIVE_INFINITY;
    let lastDocHeight = 0;
    let lastViewportW = window.innerWidth;
    let lastFooterHidden = false;
    let crossingTimer: number | null = null;
    let preloadTimer: number | null = null;
    let emergeTimer: number | null = null;
    let resizeTimer: number | null = null;

    const clearTimers = () => {
      if (crossingTimer !== null) {
        window.clearTimeout(crossingTimer);
        crossingTimer = null;
      }
      if (preloadTimer !== null) {
        window.clearTimeout(preloadTimer);
        preloadTimer = null;
      }
    };

    const updateFooterVisibility = () => {
      if (dockActiveRef.current) return;
      const stage = stageRef.current;
      const pos = posRef.current;
      if (!stage || !pos || lanes.length === 0) return;

      const topY = activePoseRef.current.topY;
      const cardBottomInDoc = window.scrollY + topY + CARD_H - 36;
      const hiddenByFooter = cardBottomInDoc > footerTop;

      if (hiddenByFooter !== lastFooterHidden) {
        lastFooterHidden = hiddenByFooter;
        stage.style.opacity = hiddenByFooter ? "0" : "1";
        pos.style.pointerEvents = hiddenByFooter ? "none" : "auto";
      }
    };

    const placeAtLane = (idx: number, animate: boolean) => {
      if (dockActiveRef.current) return;

      const stage = stageRef.current;
      const pos = posRef.current;
      const flip = flipRef.current;
      const lane = lanes[idx];
      if (!stage || !pos || !flip || !lane) {
        if (stage) stage.style.opacity = "0";
        return;
      }

      clearTimers();

      const vh = window.innerHeight;
      const topY = getRestTopY(vh);
      const prev = activePoseRef.current;
      const movingAcrossColumns = animate && prev.initialized && prev.side !== lane.side;
      const isFrontVisible = idx % 2 === 0;
      const nextFlipDeg = idx * 180;

      // Reset click-flip cleanly when entering another section
      if (clickFlippedRef.current && prev.index !== idx) {
        clickFlippedRef.current = false;
        setClickFlipped(false);
      }

      // Ensure the destination face is already loaded (on normal adjacent scroll down, it ALREADY matches -> 0 React re-renders!)
      const curPair = pairRef.current;
      const neededFront = isFrontVisible ? lane.sectionId : curPair.frontId;
      const neededBack = !isFrontVisible ? lane.sectionId : curPair.backId;

      if (
        !animate ||
        curPair.frontId !== neededFront ||
        curPair.backId !== neededBack
      ) {
        const nextIdx = Math.min(idx + 1, lanes.length - 1);
        const initialFront = !animate
          ? isFrontVisible
            ? lane.sectionId
            : lanes[nextIdx].sectionId
          : neededFront;
        const initialBack = !animate
          ? isFrontVisible
            ? lanes[nextIdx].sectionId
            : lane.sectionId
          : neededBack;

        const nextState: CardPairState = {
          frontId: initialFront,
          backId: initialBack,
          activeIndex: idx,
          isFrontVisible,
        };
        pairRef.current = nextState;
        setPair(nextState);
      }

      const useMotion = animate && !reducedMotionRef.current;
      const transitionCss = useMotion
        ? `transform ${GLIDE_DURATION_MS}ms ${GLIDE_EASING}`
        : "none";

      pos.style.opacity = "1";
      pos.style.transition = transitionCss;
      pos.style.transform = `translate3d(${lane.leftX}px, ${topY}px, 0px)`;

      flip.style.transition = transitionCss;
      flip.style.transform = `rotateY(${nextFlipDeg}deg)`;

      // Dip smoothly behind center text ONLY while crossing between left & right columns
      if (movingAcrossColumns && useMotion) {
        stage.style.zIndex = "5";
        pos.style.pointerEvents = "none";
        crossingTimer = window.setTimeout(() => {
          crossingTimer = null;
          if (!dockActiveRef.current && stageRef.current && posRef.current) {
            stageRef.current.style.zIndex = "25";
            if (!lastFooterHidden) {
              posRef.current.style.pointerEvents = "auto";
            }
          }
        }, GLIDE_DURATION_MS - 120);
      } else {
        stage.style.zIndex = "25";
        pos.style.pointerEvents = lastFooterHidden ? "none" : "auto";
      }

      activePoseRef.current = {
        index: idx,
        leftX: lane.leftX,
        topY,
        flipDeg: nextFlipDeg,
        side: lane.side,
        initialized: true,
      };

      stage.style.opacity = lastFooterHidden ? "0" : "1";

      // Silently preload the NEXT section on the hidden opposite face AFTER the flip settles
      // -> Zero React re-render during the next scroll flip!
      if (useMotion && lanes.length > 1) {
        const nextIdx = Math.min(idx + 1, lanes.length - 1);
        const preloadId = lanes[nextIdx].sectionId;
        preloadTimer = window.setTimeout(() => {
          preloadTimer = null;
          if (dockActiveRef.current || activePoseRef.current.index !== idx) return;
          const latest = pairRef.current;
          const targetFront = isFrontVisible ? latest.frontId : preloadId;
          const targetBack = isFrontVisible ? preloadId : latest.backId;
          if (
            latest.frontId !== targetFront ||
            latest.backId !== targetBack ||
            latest.activeIndex !== idx ||
            latest.isFrontVisible !== isFrontVisible
          ) {
            const updated: CardPairState = {
              frontId: targetFront,
              backId: targetBack,
              activeIndex: idx,
              isFrontVisible,
            };
            pairRef.current = updated;
            setPair(updated);
          }
        }, GLIDE_DURATION_MS + 40);
      }
    };

    const syncScroll = () => {
      if (dockActiveRef.current) return;
      if (window.innerWidth < 1024 || lanes.length === 0) return;

      const idx = findActiveLaneIndex(lanes, window.scrollY, window.innerHeight);
      if (idx !== activePoseRef.current.index) {
        placeAtLane(idx, activePoseRef.current.initialized);
      }
      updateFooterVisibility();
    };

    const rescan = (allowSnap = true) => {
      if (dockActiveRef.current) return;
      const stage = stageRef.current;
      if (window.innerWidth < 1024) {
        if (stage) stage.style.opacity = "0";
        return;
      }

      const measured = scanLanes();
      lanes = measured.lanes;
      footerTop = measured.footerTop;
      lastDocHeight = document.body.scrollHeight;
      lastViewportW = window.innerWidth;

      if (lanes.length === 0) {
        if (stage) stage.style.opacity = "0";
        return;
      }

      const idx = findActiveLaneIndex(lanes, window.scrollY, window.innerHeight);
      if (allowSnap || !activePoseRef.current.initialized) {
        placeAtLane(idx, false);
      } else {
        // Re-align horizontal/vertical coordinates smoothly without re-flipping
        const lane = lanes[idx];
        const topY = getRestTopY(window.innerHeight);
        if (lane && posRef.current) {
          posRef.current.style.transition = "none";
          posRef.current.style.transform = `translate3d(${lane.leftX}px, ${topY}px, 0px)`;
          activePoseRef.current.leftX = lane.leftX;
          activePoseRef.current.topY = topY;
        }
      }
      updateFooterVisibility();
    };

    const debouncedRescan = () => {
      if (dockActiveRef.current || window.innerWidth < 1024) return;
      const nextH = document.body.scrollHeight;
      const nextW = window.innerWidth;
      if (Math.abs(nextH - lastDocHeight) < 8 && nextW === lastViewportW) {
        return;
      }
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null;
        rescan(false);
      }, 180);
    };

    // === PHASE 3: Emerge smoothly out of Navbar pill when arriving on a new route ===
    const pending = pendingEmergeRef.current;
    if (pending) {
      window.clearTimeout(pending.safetyTimer);
      pendingEmergeRef.current = null;
      window.scrollTo({ top: 0, behavior: "instant" });

      emergeTimer = window.setTimeout(() => {
        const measured = scanLanes();
        lanes = measured.lanes;
        footerTop = measured.footerTop;
        lastDocHeight = document.body.scrollHeight;
        lastViewportW = window.innerWidth;
        lastFooterHidden = false;

        const stage = stageRef.current;
        const pos = posRef.current;
        const flip = flipRef.current;
        const veil = veilRef.current;

        if (lanes.length === 0 || !stage || !pos || !flip) {
          dockActiveRef.current = false;
          if (veil) veil.style.opacity = "0";
          if (stage) stage.style.opacity = "0";
          return;
        }

        const first = lanes[0];
        const second = lanes[Math.min(1, lanes.length - 1)];
        const nextState: CardPairState = {
          frontId: first.sectionId,
          backId: second.sectionId,
          activeIndex: 0,
          isFrontVisible: true,
        };
        pairRef.current = nextState;
        setPair(nextState);

        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            const topY = getRestTopY(window.innerHeight);
            flip.style.transition = "none";
            flip.style.transform = "rotateY(0deg)";

            stage.style.opacity = "1";
            stage.style.zIndex = "55";
            pos.style.transition = "none";

            const emergeAnim = pos.animate(
              [
                {
                  transform: `translate3d(${pending.dockX.toFixed(1)}px, ${pending.dockY.toFixed(1)}px, 0px) scale3d(${pending.sx.toFixed(3)}, ${pending.sy}, 1)`,
                  opacity: 0.14,
                },
                {
                  transform: `translate3d(${first.leftX}px, ${topY}px, 0px) scale3d(1, 1, 1)`,
                  opacity: 1,
                },
              ],
              {
                duration: 380,
                easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                fill: "forwards",
              },
            );

            const veilOut = veil?.animate([{ opacity: 0.76 }, { opacity: 0 }], {
              duration: 240,
              easing: "ease-out",
              fill: "forwards",
            });

            emergeAnim.finished
              .then(() => {
                emergeAnim.cancel();
                veilOut?.cancel();
                if (veil) veil.style.opacity = "0";

                pos.style.opacity = "1";
                pos.style.transform = `translate3d(${first.leftX}px, ${topY}px, 0px)`;
                pos.style.pointerEvents = "auto";
                stage.style.zIndex = "25";

                activePoseRef.current = {
                  index: 0,
                  leftX: first.leftX,
                  topY,
                  flipDeg: 0,
                  side: first.side,
                  initialized: true,
                };
                dockActiveRef.current = false;
                updateFooterVisibility();
              })
              .catch(() => {
                dockActiveRef.current = false;
                if (veil) veil.style.opacity = "0";
                rescan(true);
              });
          });
        });
      }, 110);
    } else {
      activePoseRef.current.initialized = false;
      activePoseRef.current.index = -1;
      lastFooterHidden = false;
      rescan(true);
    }

    const t1 = window.setTimeout(() => rescan(false), 220);
    const t2 = window.setTimeout(() => rescan(false), 600);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(debouncedRescan)
        : null;
    resizeObserver?.observe(document.body);

    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", debouncedRescan, { passive: true });

    return () => {
      clearTimers();
      if (emergeTimer !== null) window.clearTimeout(emergeTimer);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("resize", debouncedRescan);
    };
  }, [pathname]);

  // Smooth click-to-flip 180° (pure GPU rotateY transition)
  const handleToggleFlip = () => {
    if (dockActiveRef.current) return;
    const flip = flipRef.current;
    if (!flip) return;

    const curIdx = Math.max(0, activePoseRef.current.index);
    const curFrontVisible = curIdx % 2 === 0;
    if (
      pairRef.current.activeIndex !== curIdx ||
      pairRef.current.isFrontVisible !== curFrontVisible
    ) {
      const synced: CardPairState = {
        ...pairRef.current,
        activeIndex: curIdx,
        isFrontVisible: curFrontVisible,
      };
      pairRef.current = synced;
      setPair(synced);
    }

    const next = !clickFlippedRef.current;
    clickFlippedRef.current = next;
    setClickFlipped(next);

    const targetDeg = activePoseRef.current.flipDeg + (next ? 180 : 0);
    flip.style.transition = reducedMotionRef.current
      ? "none"
      : "transform 540ms cubic-bezier(0.22, 1, 0.36, 1)";
    flip.style.transform = `rotateY(${targetDeg}deg)`;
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
        data-cursor="interactive"
        onClick={handleToggleFlip}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggleFlip();
          }
        }}
        style={{
          width: `${CARD_W}px`,
          height: `${CARD_H}px`,
          willChange: "transform",
          contain: "layout style",
        }}
        className="group/card absolute top-0 left-0 cursor-pointer rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
      >
        {/* Crisp trailing blue-cyan studio halo that physically glides WITH the card in Dark & Light modes */}
        <div
          aria-hidden="true"
          className="signature-card-halo pointer-events-none absolute -inset-12 rounded-full opacity-85 transition-opacity duration-300 group-hover/card:opacity-100"
        />

        {/* Pure-CSS hover lift wrapper + direct 3D perspective stage for flipRef */}
        <div
          style={{ perspective: "1200px" }}
          className="relative h-full w-full transition-transform duration-300 ease-out group-hover/card:-translate-y-1.5"
        >
          {/* Single clean GPU `preserve-3d` 180° flip container */}
          <div
            ref={flipRef}
            style={{
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
            className="relative h-full w-full"
          >
            {/* Front Face (0deg, 360deg, 720deg...) */}
            <CardFaceVisual
              face={showCrestOnFront ? activeFace : frontFace}
              showCrest={showCrestOnFront}
            />

            {/* Back Face (180deg, 540deg...) */}
            <CardFaceVisual
              face={showCrestOnBack ? activeFace : backFace}
              showCrest={showCrestOnBack}
              isBackFace
            />
          </div>

          {/* Pure-GPU opacity-only merge veil used ONLY during Navbar transitions */}
          <div
            ref={veilRef}
            aria-hidden="true"
            style={{ opacity: 0, willChange: "opacity" }}
            className="pointer-events-none absolute inset-0 rounded-[10px] bg-gradient-to-br from-[#3B82F6] to-[#38BDF8]"
          />
        </div>
      </div>
    </div>
  );
}
