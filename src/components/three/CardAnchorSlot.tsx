"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { resolveCardFace, type CardSide } from "@/content/cardDeck";
import type { Locale } from "@/i18n/config";
import { DESKTOP_CARD_VISIBILITY_EVENT } from "@/lib/navTransition";
import { CardFaceVisual } from "./CardFaceVisual";

interface CardAnchorSlotProps {
  sectionId: string;
  side: CardSide;
  locale?: Locale;
}

/**
 * Pure Native CSS `position: sticky` bespoke collector card for desktop (`lg+`).
 * - 0 JS scroll listeners, 0 rAF loops, 0 reflows -> 100% native 60-120fps scrolling
 * - Click or Enter/Space flips smoothly 180° via single GPU `preserve-3d` layer
 * - Pure-CSS subtle hover elevation + trailing blue studio halo in Dark & Light modes
 * - Temporarily hides during the 0.6s Navbar-Merge page transition overlay
 */
export function CardAnchorSlot({
  sectionId,
  side,
  locale: localeProp,
}: CardAnchorSlotProps) {
  const pathname = usePathname() || "/en";
  const locale: Locale = localeProp ?? (pathname.startsWith("/id") ? "id" : "en");
  const face = resolveCardFace(sectionId, pathname, locale);

  const [flipped, setFlipped] = useState(false);
  const [hiddenDuringTransit, setHiddenDuringTransit] = useState(false);

  useEffect(() => {
    const handleVisibility = (event: Event) => {
      const hidden = (event as CustomEvent<{ hidden: boolean }>).detail?.hidden;
      setHiddenDuringTransit(Boolean(hidden));
    };

    window.addEventListener(DESKTOP_CARD_VISIBILITY_EVENT, handleVisibility);
    return () =>
      window.removeEventListener(DESKTOP_CARD_VISIBILITY_EVENT, handleVisibility);
  }, []);

  const toggleFlip = () => setFlipped((prev) => !prev);

  return (
    <aside
      data-card-lane={sectionId}
      data-card-side={side}
      className="hidden h-full min-h-[480px] lg:block"
    >
      <div
        data-desktop-card-slot={sectionId}
        data-card-side={side}
        style={{
          opacity: hiddenDuringTransit ? 0 : 1,
          perspective: "1100px",
        }}
        className="sticky top-[calc(50vh-232px)] mx-auto h-[464px] w-[328px] transition-opacity duration-150"
      >
        {/* Crisp trailing blue-cyan studio light halo in BOTH Dark & Light modes */}
        <div
          aria-hidden="true"
          className="signature-card-halo pointer-events-none absolute -inset-10 rounded-full opacity-85"
        />

        <div
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={`Interactive card — ${face.headline}. Click to flip.`}
          data-cursor="interactive"
          onClick={toggleFlip}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleFlip();
            }
          }}
          className="group/card relative h-full w-full cursor-pointer rounded-[10px] transition-transform duration-300 ease-out hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
        >
          <div
            style={{
              transformStyle: "preserve-3d",
              transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              transition: "transform 540ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="relative h-full w-full"
          >
            {/* Front Face */}
            <CardFaceVisual face={face} />

            {/* Back Face (180° A. Collector Crest) */}
            <CardFaceVisual face={face} showCrest isBackFace />
          </div>
        </div>
      </div>
    </aside>
  );
}
