import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { CardSide } from "@/content/cardDeck";
import { CardAnchorSlot } from "@/components/three/CardAnchorSlot";
import { MobilePageCard } from "@/components/three/MobilePageCard";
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
 * Guaranteed collision-free 2-column alternating section layout on desktop (`lg+`),
 * plus a compact bespoke mobile card on the lead section (`initialVisible`) on phones.
 */
export function ShowcaseSection({
  sectionId,
  side,
  locale,
  initialVisible,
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
      {side === "left" && (
        <CardAnchorSlot sectionId={sectionId} side="left" locale={locale} />
      )}

      <div className="min-w-0">
        <MobilePageCard
          sectionId={sectionId}
          locale={locale}
          featured={Boolean(initialVisible)}
          className="mb-8"
        />
        {children}
      </div>

      {side === "right" && (
        <CardAnchorSlot sectionId={sectionId} side="right" locale={locale} />
      )}
    </div>
  );
}
