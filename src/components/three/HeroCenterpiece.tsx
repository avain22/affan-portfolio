"use client";

import type { Locale } from "@/i18n/config";
import { CardAnchorSlot } from "./CardAnchorSlot";
import { StaticHeroFallback } from "./StaticHeroFallback";

export function HeroCenterpiece({ locale }: { locale: Locale }) {
  void locale;

  return (
    <div className="relative flex w-full items-center justify-center lg:block lg:h-full">
      <div className="w-full lg:hidden">
        <StaticHeroFallback />
      </div>

      <CardAnchorSlot sectionId="home-hero" side="right" />
    </div>
  );
}
