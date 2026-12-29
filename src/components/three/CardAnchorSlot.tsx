import type { CardSide } from "@/content/cardDeck";
import type { Locale } from "@/i18n/config";

interface CardAnchorSlotProps {
  sectionId: string;
  side: CardSide;
  locale?: Locale;
}

/**
 * Invisible dedicated 352px column reserving a guaranteed collision-free lane
 * for the single GPU-composited traveling 3D card (`TravelingCardStage`).
 */
export function CardAnchorSlot({ sectionId, side }: CardAnchorSlotProps) {
  return (
    <aside
      aria-hidden="true"
      data-card-lane={sectionId}
      data-card-side={side}
      className="hidden h-full min-h-[480px] lg:block"
    />
  );
}
