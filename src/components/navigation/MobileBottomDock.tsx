"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Code2, Home, Layers, Mail, User } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import {
  dispatchNavDock,
  NAV_MERGE_PULSE_EVENT,
  type NavMergePulsePayload,
} from "@/lib/navTransition";
import { useThemeMode } from "@/lib/theme";

interface MobileBottomDockProps {
  locale: Locale;
  dict: Dictionary;
}

export function MobileBottomDock({ locale, dict }: MobileBottomDockProps) {
  const pathname = usePathname() || `/${locale}`;
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const [pendingRoute, setPendingRoute] = useState<{
    fromPath: string;
    href: string;
  } | null>(null);
  const theme = useThemeMode();
  const isLight = theme === "light";

  const dockRef = useRef<HTMLElement>(null);
  const mergeRimRef = useRef<HTMLDivElement>(null);
  const energySweepRef = useRef<HTMLDivElement>(null);
  const dockSpotRef = useRef<HTMLDivElement>(null);

  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  const activeTargetHref =
    pendingRoute && pendingRoute.fromPath === normalizedPathname
      ? pendingRoute.href
      : null;

  const items = [
    {
      key: "home",
      label: locale === "id" ? "Home" : "Home",
      ariaLabel: dict.nav.home,
      href: `/${locale}`,
      Icon: Home,
    },
    {
      key: "about",
      label: locale === "id" ? "About" : "About",
      ariaLabel: dict.nav.about,
      href: `/${locale}/about`,
      Icon: User,
    },
    {
      key: "projects",
      label: locale === "id" ? "Proyek" : "Prj",
      ariaLabel: dict.nav.projects,
      href: `/${locale}/projects`,
      Icon: Code2,
    },
    {
      key: "skills",
      label: locale === "id" ? "Skill" : "Skill",
      ariaLabel: dict.nav.skills,
      href: `/${locale}/skills`,
      Icon: Layers,
    },
    {
      key: "experience",
      label: "Exp",
      ariaLabel: dict.nav.experience,
      href: `/${locale}/experience`,
      Icon: Briefcase,
    },
    {
      key: "contact",
      label: locale === "id" ? "Kontak" : "Chat",
      ariaLabel: dict.nav.contact,
      href: `/${locale}/contact`,
      Icon: Mail,
    },
  ];

  // Listen for pure-GPU merge pulse when the compact mobile card docks into the bottom pill
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMergePulse = (event: Event) => {
      const detail = (event as CustomEvent<NavMergePulsePayload>).detail;
      if (!detail || detail.surface !== "bottom") return;

      const spotX = detail.spotX ?? 160;

      dockRef.current?.animate(
        [
          { transform: "scale3d(1, 1, 1)" },
          { transform: "scale3d(1.02, 1.045, 1)", offset: 0.42 },
          { transform: "scale3d(1, 1, 1)" },
        ],
        { duration: 350, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );

      mergeRimRef.current?.animate(
        [{ opacity: 0 }, { opacity: 1, offset: 0.36 }, { opacity: 0 }],
        { duration: 390, easing: "ease-out" },
      );

      dockSpotRef.current?.animate(
        [
          {
            opacity: 0,
            transform: `translate3d(${(spotX - 60).toFixed(1)}px, 0px, 0px) scale3d(0.45, 0.75, 1)`,
          },
          {
            opacity: 1,
            transform: `translate3d(${(spotX - 60).toFixed(1)}px, 0px, 0px) scale3d(1.25, 1, 1)`,
            offset: 0.42,
          },
          {
            opacity: 0,
            transform: `translate3d(${(spotX - 60).toFixed(1)}px, 0px, 0px) scale3d(1.45, 0.85, 1)`,
          },
        ],
        { duration: 390, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );

      energySweepRef.current?.animate(
        [
          { opacity: 0, transform: "translate3d(-100%, 0px, 0px)" },
          { opacity: 0.92, transform: "translate3d(0%, 0px, 0px)", offset: 0.45 },
          { opacity: 0, transform: "translate3d(100%, 0px, 0px)" },
        ],
        { duration: 410, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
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
    if (
      normalizedHref === `/${locale}/about` &&
      normalizedPathname.startsWith(`/${locale}/journey`)
    ) {
      return true;
    }
    return (
      normalizedPathname === normalizedHref ||
      normalizedPathname.startsWith(`${normalizedHref}/`)
    );
  };

  const handleDockTap = (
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
    if (normalizedTarget === normalizedPathname) return;

    if (typeof window === "undefined" || prefersReducedMotion) {
      return;
    }

    const dockEl = dockRef.current;
    if (!dockEl) return;

    event.preventDefault();

    const btnRect = event.currentTarget.getBoundingClientRect();
    const dockRect = dockEl.getBoundingClientRect();

    router.prefetch(href);
    setPendingRoute({ fromPath: normalizedPathname, href: normalizedTarget });

    dispatchNavDock({
      href,
      surface: "bottom",
      dockX: btnRect.left + btnRect.width * 0.5,
      dockY: dockRect.top + dockRect.height * 0.5,
      dockWidth: btnRect.width,
      dockHeight: btnRect.height,
      spotX: btnRect.left - dockRect.left + btnRect.width * 0.5,
      navigate: () => {
        router.push(href);
      },
    });
  };

  return (
    <div className="pointer-events-none fixed right-0 bottom-[max(0.55rem,env(safe-area-inset-bottom))] left-0 z-40 px-4 lg:hidden">
      <nav
        ref={dockRef}
        aria-label="Mobile quick navigation"
        style={{ willChange: "transform" }}
        className={cn(
          "pointer-events-auto relative mx-auto grid h-[50px] max-w-[332px] grid-cols-6 items-center overflow-hidden rounded-full border px-1 transition-colors duration-200",
          isLight
            ? "border-[#141E30]/16 bg-white shadow-[0_14px_30px_-10px_rgba(20,30,48,0.2)]"
            : "border-[#B8CDE0]/24 bg-gradient-to-r from-[#141E30] via-[#1E314A] to-[#294362] shadow-[0_16px_32px_-12px_rgba(5,9,16,0.88)]",
        )}
      >
        {/* Subtle matte satin merge layers (zero neon) */}
        <div
          ref={mergeRimRef}
          aria-hidden="true"
          style={{ opacity: 0, willChange: "opacity" }}
          className="pointer-events-none absolute inset-0 rounded-full border border-[#B8CDE0]/65 bg-[radial-gradient(circle_at_50%_50%,rgba(143,174,202,0.18)_0%,rgba(53,87,125,0.06)_68%,transparent_100%)]"
        />
        <div
          ref={energySweepRef}
          aria-hidden="true"
          style={{
            opacity: 0,
            willChange: "transform, opacity",
            background:
              "linear-gradient(90deg, rgba(53,87,125,0) 0%, rgba(143,174,202,0.26) 34%, rgba(220,232,244,0.48) 50%, rgba(143,174,202,0.26) 66%, rgba(53,87,125,0) 100%)",
          }}
          className="pointer-events-none absolute inset-0"
        />
        <div
          ref={dockSpotRef}
          aria-hidden="true"
          style={{
            opacity: 0,
            width: "96px",
            height: "62px",
            top: "-6px",
            left: "0px",
            willChange: "transform, opacity",
            background:
              "radial-gradient(ellipse at center, rgba(184,205,224,0.5) 0%, rgba(53,87,125,0.22) 44%, rgba(20,30,48,0) 74%)",
          }}
          className="pointer-events-none absolute"
        />

        {items.map(({ key, label, ariaLabel, href, Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={key}
              href={href}
              aria-label={ariaLabel}
              aria-current={active ? "page" : undefined}
              onClick={(e) => handleDockTap(e, href)}
              className={cn(
                "relative z-10 flex h-10 flex-col items-center justify-center gap-0.5 rounded-full transition-colors",
                active
                  ? isLight
                    ? "text-[#141E30] font-semibold"
                    : "text-[#EDF2F7] font-semibold"
                  : isLight
                    ? "text-[#4E6178] hover:text-[#141E30]"
                    : "text-[#A3B6CA] hover:text-[#EDF2F7]",
              )}
            >
              {active && (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : "mobile-dock-active-pill"}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className={cn(
                    "absolute inset-x-0.5 inset-y-0.5 -z-10 rounded-full border",
                    isLight
                      ? "border-[#35577D]/28 bg-[#E4ECF4]"
                      : "border-[#B8CDE0]/32 bg-[#35577D]/65",
                  )}
                />
              )}
              <Icon
                className={cn(
                  "h-3.5 w-3.5",
                  active
                    ? isLight
                      ? "text-[#35577D]"
                      : "text-[#DCE6F2]"
                    : "text-current",
                )}
                aria-hidden="true"
              />
              <span className="font-mono-tech text-[8px] leading-none font-medium tracking-[0.05em] uppercase">
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
