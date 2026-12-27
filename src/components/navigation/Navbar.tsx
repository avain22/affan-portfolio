"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "@/content/profile";
import type { Dictionary, Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { persistLocalePreference } from "@/lib/localeStorage";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const mobileOpen = openMenuPath === pathname;
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { key: "home", label: dict.nav.home, href: `/${locale}` },
    { key: "about", label: dict.nav.about, href: `/${locale}/about` },
    { key: "projects", label: dict.nav.projects, href: `/${locale}/projects` },
    { key: "skills", label: dict.nav.skills, href: `/${locale}/skills` },
    { key: "experience", label: dict.nav.experience, href: `/${locale}/experience` },
    { key: "contact", label: dict.nav.contact, href: `/${locale}/contact` },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenuPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";

  const isActive = (href: string) => {
    const normalizedHref = href.replace(/\/+$/, "") || "/";
    if (normalizedHref === `/${locale}`) {
      return normalizedPathname === `/${locale}`;
    }
    if (normalizedHref === `/${locale}/about` && normalizedPathname.startsWith(`/${locale}/journey`)) {
      return true;
    }
    return normalizedPathname === normalizedHref || normalizedPathname.startsWith(`${normalizedHref}/`);
  };

  const switchLocale = (targetLocale: Locale) => {
    if (targetLocale === locale) return;
    persistLocalePreference(targetLocale);

    const strippedPath = normalizedPathname.replace(/^\/(en|id)(?=\/|$)/, "");
    const destination = `/${targetLocale}${strippedPath || ""}`;
    router.push(destination);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40 px-4 pt-4 sm:px-6">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#3B82F6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F3F6FC]"
      >
        {dict.nav.skipToContent}
      </a>

      {/* Executive floating glass pill navbar */}
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border px-5 transition-all duration-300 lg:px-7",
          scrolled
            ? "border-[#94A3B8]/25 bg-[#0C1220]/92 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.85)] backdrop-blur-md"
            : "border-[#94A3B8]/20 bg-[#0F1626]/86 backdrop-blur-sm",
        )}
      >
        {/* Brand mark */}
        <Link
          href={`/${locale}`}
          className="font-display inline-flex items-center gap-0.5 text-lg font-bold tracking-[0.14em] text-[#F3F6FC] transition-colors hover:text-[#93C5FD]"
        >
          <span>{profile.displayName}</span>
          <span className="text-[#38BDF8]">.</span>
        </Link>

        {/* Desktop Links: AFFAN. | HOME | ABOUT | PROJECTS | SKILLS | EXPERIENCE | CONTACT */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "font-mono-tech relative rounded-full px-3.5 py-2 text-xs tracking-[0.13em] uppercase transition-colors",
                  active
                    ? "text-[#F3F6FC]"
                    : "text-[#94A3B8] hover:text-[#F3F6FC]",
                )}
              >
                {active && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "nav-active-pill"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#38BDF8]/40 bg-[#3B82F6]/18 shadow-[0_0_20px_-8px_rgba(56,189,248,0.65)]"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Language switcher + Mobile trigger */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label={dict.nav.switchLanguage}
            className="font-mono-tech inline-flex items-center rounded-full border border-[#94A3B8]/22 bg-[#090D16]/90 p-1 text-[11px]"
          >
            {(["en", "id"] as const).map((lang) => {
              const selected = lang === locale;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => switchLocale(lang)}
                  aria-pressed={selected}
                  className={cn(
                    "relative cursor-pointer rounded-full px-2.5 py-1 font-medium tracking-wider uppercase transition-colors",
                    selected
                      ? "bg-[#3B82F6] text-[#F3F6FC]"
                      : "text-[#94A3B8] hover:text-[#F3F6FC]",
                  )}
                >
                  {lang.toUpperCase()}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setOpenMenuPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#94A3B8]/25 bg-[#090D16]/85 text-[#F3F6FC] transition-colors hover:border-[#38BDF8] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mx-auto mt-3 max-w-6xl rounded-3xl border border-[#94A3B8]/22 bg-[#0E1524]/96 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {[
                ...navItems,
                { key: "journey", label: dict.nav.journey, href: `/${locale}/journey` },
              ].map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={cn(
                      "font-mono-tech flex min-h-12 items-center justify-between rounded-2xl px-4 text-xs tracking-[0.16em] uppercase transition-colors",
                      active
                        ? "border border-[#38BDF8]/40 bg-[#3B82F6]/16 text-[#F3F6FC]"
                        : "text-[#94A3B8] hover:bg-[#131B2E] hover:text-[#F3F6FC]",
                    )}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
