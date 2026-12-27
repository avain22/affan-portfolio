import type { CardSide } from "@/content/cardDeck";

interface CardAnchorSlotProps {
  sectionId: string;
  side: CardSide;
}

/**
 * Invisible dedicated 352px column + sticky target slot for the single
 * traveling 3D card (`TravelingCardStage`). Because every section reserves
 * this empty lane, the traveling card always has a guaranteed collision-free
 * resting zone centered in the viewport while inside each section.
 */
export function CardAnchorSlot({ sectionId, side }: CardAnchorSlotProps) {
  return (
    <aside
      aria-hidden="true"
      data-card-lane={sectionId}
      data-card-side={side}
      className="hidden h-full min-h-[480px] lg:block"
    >
      <div
        data-card-anchor={sectionId}
        data-card-side={side}
        className="sticky top-[calc(50vh-232px)] mx-auto h-[464px] w-[328px] pointer-events-none"
      />
    </aside>
  );
}
