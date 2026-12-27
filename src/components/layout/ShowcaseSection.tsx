import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { CardSide } from "@/content/cardDeck";
import { CardAnchorSlot } from "@/components/three/CardAnchorSlot";
import { cn } from "@/lib/utils";

interface ShowcaseSectionProps {
  sectionId: string;
  side: CardSide;
  locale: Locale;
  pathname?: string;
  initialVisible?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Guaranteed collision-free 2-column alternating section layout.
 * Reserves a dedicated empty 352px column (`left` or `right`) holding a sticky
 * anchor slot where the single traveling 3D card parks cleanly in the center.
 */
export function ShowcaseSection({
  sectionId,
  side,
  className,
  children,
}: ShowcaseSectionProps) {
  return (
    <div
      className={cn(
        "grid items-stretch gap-10 lg:gap-12",
        side === "right"
          ? "lg:grid-cols-[minmax(0,1fr)_352px]"
          : "lg:grid-cols-[352px_minmax(0,1fr)]",
        className,
      )}
    >
      {side === "left" && <CardAnchorSlot sectionId={sectionId} side="left" />}

      <div className="min-w-0">{children}</div>

      {side === "right" && <CardAnchorSlot sectionId={sectionId} side="right" />}
    </div>
  );
}
