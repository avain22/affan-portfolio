"use client";

import type { Locale } from "@/i18n/config";
import { CardAnchorSlot } from "./CardAnchorSlot";
import { MobilePageCard } from "./MobilePageCard";

export function HeroCenterpiece({ locale }: { locale: Locale }) {
  return (
    <div className="relative flex w-full items-center justify-center lg:block lg:h-full">
      <MobilePageCard sectionId="home-hero" locale={locale} className="py-2" />
      <CardAnchorSlot sectionId="home-hero" side="right" />
    </div>
  );
}
