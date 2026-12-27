"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "@/content/profile";
import type { Dictionary, Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { persistLocalePreference } from "@/lib/localeStorage";
import {
  dispatchNavDock,
  NAV_MERGE_PULSE_EVENT,
  type NavMergePulsePayload,
} from "@/lib/navTransition";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [pendingRoute, setPendingRoute] = useState<{
    fromPath: string;
    href: string;
  } | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const navPillRef = useRef<HTMLElement>(null);
  const mergeRimRef = useRef<HTMLDivElement>(null);
  const energySweepRef = useRef<HTMLDivElement>(null);
  const dockSpotRef = useRef<HTMLDivElement>(null);

  const mobileOpen = openMenuPath === pathname;
  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  const activeTargetHref =
    pendingRoute && pendingRoute.fromPath === normalizedPathname
      ? pendingRoute.href
      : null;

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

  // Listen for pure-GPU merge pulse when the 3D card docks into the navbar pill
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMergePulse = (event: Event) => {
      const detail = (event as CustomEvent<NavMergePulsePayload>).detail;
      if (!detail || detail.surface !== "top") return;
      const spotX = detail.spotX ?? 240;

      navPillRef.current?.animate(
        [
          { transform: "scale3d(1, 1, 1)" },
          { transform: "scale3d(1.015, 1.032, 1)", offset: 0.42 },
          { transform: "scale3d(1, 1, 1)" },
        ],
        { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );

      mergeRimRef.current?.animate(
        [{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }],
        { duration: 430, easing: "ease-out" },
      );

      dockSpotRef.current?.animate(
        [
          {
            opacity: 0,
            transform: `translate3d(${(spotX - 80).toFixed(1)}px, 0px, 0px) scale3d(0.45, 0.75, 1)`,
          },
          {
            opacity: 1,
            transform: `translate3d(${(spotX - 80).toFixed(1)}px, 0px, 0px) scale3d(1.28, 1, 1)`,
            offset: 0.42,
          },
          {
            opacity: 0,
            transform: `translate3d(${(spotX - 80).toFixed(1)}px, 0px, 0px) scale3d(1.5, 0.85, 1)`,
          },
        ],
        { duration: 430, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );

      energySweepRef.current?.animate(
        [
          { opacity: 0, transform: "translate3d(-100%, 0px, 0px)" },
          { opacity: 0.92, transform: "translate3d(0%, 0px, 0px)", offset: 0.45 },
          { opacity: 0, transform: "translate3d(100%, 0px, 0px)" },
        ],
        { duration: 450, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    };

    window.addEventListener(NAV_MERGE_PULSE_EVENT, handleMergePulse);
    return () => window.removeEventListener(NAV_MERGE_PULSE_EVENT, handleMergePulse);
  }, []);

  const isActive = (href: string) => {
    const normalizedHref = href.replace(/\/+$/, "") || "/";
    if (activeTargetHref) {
      return activeTargetHref === normalizedHref;
    }
    if (normalizedHref === `/${locale}`) {
      return normalizedPathname === `/${locale}`;
    }
    if (normalizedHref === `/${locale}/about` && normalizedPathname.startsWith(`/${locale}/journey`)) {
      return true;
    }
    return normalizedPathname === normalizedHref || normalizedPathname.startsWith(`${normalizedHref}/`);
  };

  const handleDesktopNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    // Allow new-tab / modifier clicks normally
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    const normalizedTarget = href.replace(/\/+$/, "") || "/";
    if (normalizedTarget === normalizedPathname) {
      return;
    }

    // Reduced motion: standard instant Next.js link navigation
    if (typeof window === "undefined" || prefersReducedMotion) {
      return;
    }

    const navEl = navPillRef.current;
    if (!navEl) return;

    event.preventDefault();

    const btnRect = event.currentTarget.getBoundingClientRect();
    const navRect = navEl.getBoundingClientRect();

    // Immediately warm the destination route & glide active pill into clicked button
    router.prefetch(href);
    setPendingRoute({ fromPath: normalizedPathname, href: normalizedTarget });

    dispatchNavDock({
      href,
      surface: "top",
      dockX: btnRect.left + btnRect.width * 0.5,
      dockY: navRect.top + navRect.height * 0.5,
      dockWidth: btnRect.width,
      dockHeight: btnRect.height,
      spotX: btnRect.left - navRect.left + btnRect.width * 0.5,
      navigate: () => {
        router.push(href);
      },
    });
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

      {/* Executive floating obsidian-glass pill navbar (zero blur repaint during GPU merge) */}
      <nav
        ref={navPillRef}
        aria-label="Primary navigation"
        style={{ willChange: "transform" }}
        className={cn(
          "relative mx-auto flex h-16 max-w-6xl items-center justify-between overflow-hidden rounded-full border px-5 transition-colors duration-200 lg:px-7",
          scrolled
            ? "border-[#94A3B8]/26 bg-[#0B111F]/96 shadow-[0_12px_30px_-16px_rgba(3,7,18,0.9)]"
            : "border-[#94A3B8]/22 bg-[#0E1525]/92",
        )}
      >
        {/* Pre-painted cyan rim + liquid sweep + dock radial spot (pure GPU transform/opacity) */}
        <div
          ref={mergeRimRef}
          aria-hidden="true"
          style={{ opacity: 0, willChange: "opacity" }}
          className="pointer-events-none absolute inset-0 rounded-full border border-[#7DD3FC]/90 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.2)_0%,rgba(59,130,246,0.05)_65%,transparent_100%)]"
        />
        <div
          ref={energySweepRef}
          aria-hidden="true"
          style={{
            opacity: 0,
            willChange: "transform, opacity",
            background:
              "linear-gradient(90deg, rgba(59,130,246,0) 0%, rgba(59,130,246,0.34) 32%, rgba(186,230,253,0.74) 50%, rgba(59,130,246,0.34) 68%, rgba(59,130,246,0) 100%)",
          }}
          className="pointer-events-none absolute inset-0"
        />
        <div
          ref={dockSpotRef}
          aria-hidden="true"
          style={{
            opacity: 0,
            width: "160px",
            height: "84px",
            top: "-10px",
            left: "0px",
            willChange: "transform, opacity",
            background:
              "radial-gradient(ellipse at center, rgba(125,211,252,0.74) 0%, rgba(59,130,246,0.28) 44%, rgba(59,130,246,0) 74%)",
          }}
          className="pointer-events-none absolute"
        />

        {/* Brand mark */}
        <Link
          href={`/${locale}`}
          onClick={(e) => handleDesktopNavClick(e, `/${locale}`)}
          className="font-display relative z-10 inline-flex items-center gap-0.5 text-lg font-bold tracking-[0.14em] text-[#F3F6FC] transition-colors hover:text-[#93C5FD]"
        >
          <span>{profile.displayName}</span>
          <span className="text-[#38BDF8]">.</span>
        </Link>

        {/* Desktop Links: AFFAN. | HOME | ABOUT | PROJECTS | SKILLS | EXPERIENCE | CONTACT */}
        <div className="relative z-10 hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={(e) => handleDesktopNavClick(e, item.href)}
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
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#38BDF8]/48 bg-[#3B82F6]/20"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Language switcher + Mobile trigger */}
        <div className="relative z-10 flex items-center gap-2.5">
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
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto mt-3 max-w-6xl rounded-3xl border border-[#94A3B8]/22 bg-[#0E1524]/98 p-4 shadow-2xl lg:hidden"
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
