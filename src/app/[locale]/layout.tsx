import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale, locales } from "@/i18n/config";
import { buildPersonJsonLd } from "@/lib/metadata";
import { Navbar } from "@/components/navigation/Navbar";
import { MobileBottomDock } from "@/components/navigation/MobileBottomDock";
import { Footer } from "@/components/layout/Footer";
import { LocaleLangSync } from "@/components/layout/LocaleLangSync";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { PageTransition } from "@/components/animations/PageTransition";
import { GlobalScroll3D } from "@/components/three/GlobalScroll3D";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const personJsonLd = buildPersonJsonLd(locale);

  return (
    <div className="theme-page-shell relative flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-main)] transition-colors duration-200">
      <LocaleLangSync locale={locale} />
      <GlobalScroll3D />
      <CustomCursor />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <Navbar locale={locale} dict={dict} />

      <main id="main-content" className="relative z-10 flex-1">
        <PageTransition>{children}</PageTransition>
      </main>

      <div className="relative z-30">
        <Footer locale={locale} dict={dict} />
      </div>

      <MobileBottomDock locale={locale} dict={dict} />
    </div>
  );
}
