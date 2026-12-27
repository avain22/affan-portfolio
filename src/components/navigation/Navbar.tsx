"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/content/profile";
import type { Dictionary, Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { persistLocalePreference } from "@/lib/localeStorage";
import {
  applyThemeMode,
  useThemeMode,
  type ThemeMode,
} from "@/lib/theme";
import {
  dispatchNavDock,
  NAV_MERGE_PULSE_EVENT,
  type NavMergePulsePayload,
} from "@/lib/navTransition";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

const HISTORY_STORAGE_KEY = "affan_nav_history_v1";

function getFallbackParentPath(normalizedPath: string, locale: Locale): string | null {
  const homePath = `/${locale}`;
  if (normalizedPath === homePath || normalizedPath === "/") {
    return null;
  }
  if (normalizedPath.startsWith(`${homePath}/projects/`)) {
    return `${homePath}/projects`;
  }
  if (normalizedPath === `${homePath}/journey`) {
    return `${homePath}/about`;
  }
  return homePath;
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
  const [previousPath, setPreviousPath] = useState<string | null>(null);
  const theme = useThemeMode();

  const navPillRef = useRef<HTMLElement>(null);
  const mergeRimRef = useRef<HTMLDivElement>(null);
  const energySweepRef = useRef<HTMLDivElement>(null);
  const dockSpotRef = useRef<HTMLDivElement>(null);
  const historyStackRef = useRef<string[]>([]);
  const isGoingBackRef = useRef(false);

  const mobileOpen = openMenuPath === pathname;
  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  const activeTargetHref =
    pendingRoute && pendingRoute.fromPath === normalizedPathname
      ? pendingRoute.href
      : null;

  const fallbackParent = getFallbackParentPath(normalizedPathname, locale);
  const backDestination = previousPath ?? fallbackParent;
  const canGoBack = Boolean(backDestination && backDestination !== normalizedPathname);

  const navItems = [
    { key: "home", label: dict.nav.home, href: `/${locale}` },
    { key: "about", label: dict.nav.about, href: `/${locale}/about` },
    { key: "projects", label: dict.nav.projects, href: `/${locale}/projects` },
    { key: "skills", label: dict.nav.skills, href: `/${locale}/skills` },
    { key: "experience", label: dict.nav.experience, href: `/${locale}/experience` },
    { key: "contact", label: dict.nav.contact, href: `/${locale}/contact` },
  ];

  // Track clean in-app navigation history across all pages & platforms
  useEffect(() => {
    if (typeof window === "undefined") return;

    let stack = historyStackRef.current;
    if (stack.length === 0) {
      try {
        const raw = window.sessionStorage.getItem(HISTORY_STORAGE_KEY);
        if (raw) {
          const parsed: unknown = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            stack = parsed.filter((item): item is string => typeof item === "string");
          }
        }
      } catch {
        stack = [];
      }
    }

    if (isGoingBackRef.current) {
      isGoingBackRef.current = false;
      if (stack[stack.length - 1] !== normalizedPathname) {
        stack = [...stack, normalizedPathname];
      }
    } else if (stack[stack.length - 1] !== normalizedPathname) {
      stack = [...stack, normalizedPathname].slice(-25);
    }

    historyStackRef.current = stack;
    try {
      window.sessionStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(stack));
    } catch {
      // Ignore storage quota / private-mode restrictions
    }

    const prev = stack.length > 1 ? stack[stack.length - 2] : null;
    const rafId = window.requestAnimationFrame(() => {
      setPreviousPath(prev && prev !== normalizedPathname ? prev : null);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [normalizedPathname]);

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

  const triggerNavDockTransition = (
    triggerEl: HTMLElement,
    href: string,
    normalizedTarget: string,
  ) => {
    if (typeof window === "undefined" || prefersReducedMotion) {
      router.push(href);
      return;
    }

    const navEl = navPillRef.current;
    if (!navEl) {
      router.push(href);
      return;
    }

    const btnRect = triggerEl.getBoundingClientRect();
    const navRect = navEl.getBoundingClientRect();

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

  const handleDesktopNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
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

    if (typeof window === "undefined" || prefersReducedMotion) {
      return;
    }

    event.preventDefault();
    triggerNavDockTransition(event.currentTarget, href, normalizedTarget);
  };

  const handleBackClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (!backDestination || backDestination === normalizedPathname) return;

    setOpenMenuPath(null);

    const stack = historyStackRef.current;
    if (stack.length > 1 && stack[stack.length - 2] === backDestination) {
      const nextStack = stack.slice(0, -1);
      historyStackRef.current = nextStack;
      isGoingBackRef.current = true;
      try {
        window.sessionStorage.setItem(
          HISTORY_STORAGE_KEY,
          JSON.stringify(nextStack),
        );
      } catch {
        // Ignore storage errors
      }
    }

    triggerNavDockTransition(event.currentTarget, backDestination, backDestination);
  };

  const handleToggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    applyThemeMode(next);
  };

  const isLight = theme === "light";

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
          "relative mx-auto flex h-16 max-w-6xl items-center justify-between overflow-hidden rounded-full border px-3.5 transition-colors duration-200 sm:px-5 lg:px-7",
          isLight
            ? scrolled
              ? "border-[#CBD5E1] bg-white/96 shadow-[0_12px_30px_-16px_rgba(15,23,42,0.18)]"
              : "border-[#CBD5E1]/90 bg-white/92 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.12)]"
            : scrolled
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

        {/* Left: Universal Back button (all pages & all platforms) + Brand mark */}
        <div className="relative z-10 flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={handleBackClick}
            disabled={!canGoBack}
            aria-label={dict.nav.backAria}
            title={dict.nav.backAria}
            className={cn(
              "font-mono-tech inline-flex h-9 items-center justify-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors sm:px-3",
              canGoBack
                ? isLight
                  ? "cursor-pointer border-[#CBD5E1] bg-[#F1F5FD] text-[#1D4ED8] hover:border-[#2563EB] hover:bg-[#DBEAFE] hover:text-[#0B1221]"
                  : "cursor-pointer border-[#38BDF8]/32 bg-[#090D16]/85 text-[#93C5FD] hover:border-[#3B82F6] hover:bg-[#3B82F6]/16 hover:text-[#F3F6FC]"
                : isLight
                  ? "cursor-not-allowed border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8]/60"
                  : "cursor-not-allowed border-[#94A3B8]/14 bg-[#090D16]/45 text-[#94A3B8]/40",
            )}
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{dict.nav.back}</span>
          </button>

          <Link
            href={`/${locale}`}
            onClick={(e) => handleDesktopNavClick(e, `/${locale}`)}
            className={cn(
              "font-display inline-flex items-center gap-0.5 text-base font-bold tracking-[0.14em] transition-colors sm:text-lg",
              isLight
                ? "text-[#0B1221] hover:text-[#2563EB]"
                : "text-[#F3F6FC] hover:text-[#93C5FD]",
            )}
          >
            <span>{profile.displayName}</span>
            <span className={isLight ? "text-[#2563EB]" : "text-[#38BDF8]"}>.</span>
          </Link>
        </div>

        {/* Desktop Links: HOME | ABOUT | PROJECTS | SKILLS | EXPERIENCE | CONTACT */}
        <div className="relative z-10 hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={(e) => handleDesktopNavClick(e, item.href)}
                className={cn(
                  "font-mono-tech relative rounded-full px-3 py-2 text-xs tracking-[0.12em] uppercase transition-colors xl:px-3.5",
                  active
                    ? isLight
                      ? "text-[#1D4ED8] font-semibold"
                      : "text-[#F3F6FC]"
                    : isLight
                      ? "text-[#475569] hover:text-[#0B1221]"
                      : "text-[#94A3B8] hover:text-[#F3F6FC]",
                )}
              >
                {active && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "nav-active-pill"}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className={cn(
                      "absolute inset-0 -z-10 rounded-full border",
                      isLight
                        ? "border-[#2563EB]/30 bg-[#DBEAFE]/80"
                        : "border-[#38BDF8]/48 bg-[#3B82F6]/20",
                    )}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Dark/Light toggle + Language switcher + Mobile trigger */}
        <div className="relative z-10 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={isLight ? dict.nav.switchToDark : dict.nav.switchToLight}
            title={isLight ? dict.nav.switchToDark : dict.nav.switchToLight}
            className={cn(
              "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors",
              isLight
                ? "border-[#CBD5E1] bg-[#F1F5FD] text-[#1D4ED8] hover:border-[#2563EB] hover:bg-[#DBEAFE]"
                : "border-[#38BDF8]/30 bg-[#090D16]/85 text-[#93C5FD] hover:border-[#38BDF8] hover:text-[#F3F6FC]",
            )}
          >
            {isLight ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div
            role="group"
            aria-label={dict.nav.switchLanguage}
            className={cn(
              "font-mono-tech inline-flex items-center rounded-full border p-1 text-[11px]",
              isLight
                ? "border-[#CBD5E1] bg-[#F1F5FD]"
                : "border-[#94A3B8]/22 bg-[#090D16]/90",
            )}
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
                    "relative cursor-pointer rounded-full px-2 py-1 font-medium tracking-wider uppercase transition-colors sm:px-2.5",
                    selected
                      ? "bg-[#2563EB] text-white"
                      : isLight
                        ? "text-[#475569] hover:text-[#0B1221]"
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
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors lg:hidden",
              isLight
                ? "border-[#CBD5E1] bg-[#F1F5FD] text-[#0B1221] hover:border-[#2563EB]"
                : "border-[#94A3B8]/25 bg-[#090D16]/85 text-[#F3F6FC] hover:border-[#38BDF8]",
            )}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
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
            className={cn(
              "mx-auto mt-3 max-w-6xl rounded-3xl border p-4 shadow-2xl lg:hidden",
              isLight
                ? "border-[#CBD5E1] bg-white/98"
                : "border-[#94A3B8]/22 bg-[#0E1524]/98",
            )}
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
                        ? isLight
                          ? "border border-[#2563EB]/30 bg-[#DBEAFE]/75 text-[#1D4ED8] font-semibold"
                          : "border border-[#38BDF8]/40 bg-[#3B82F6]/16 text-[#F3F6FC]"
                        : isLight
                          ? "text-[#475569] hover:bg-[#F1F5FD] hover:text-[#0B1221]"
                          : "text-[#94A3B8] hover:bg-[#131B2E] hover:text-[#F3F6FC]",
                    )}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full",
                          isLight ? "bg-[#2563EB]" : "bg-[#38BDF8]",
                        )}
                      />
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
