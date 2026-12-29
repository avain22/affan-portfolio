"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface ProjectMiniDemoProps {
  slug: string;
  size?: "card" | "hero";
  className?: string;
}

/**
 * Lightweight, 100% pure-CSS GPU animated mini-demos styled in matte Navy Mirage
 * (#141E30 <-> #35577D, zero neon). Automatically pauses off-screen instances invisibly.
 */
export function ProjectMiniDemo({
  slug,
  size = "card",
  className,
}: ProjectMiniDemoProps) {
  const isHero = size === "hero";
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        el.dataset.demoInview = entry.isIntersecting ? "true" : "false";
      },
      { rootMargin: "80px 0px 80px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      data-project-demo="true"
      data-demo-inview="true"
      aria-hidden="true"
      style={{ contain: "layout paint style" }}
      className={cn(
        "relative h-full w-full overflow-hidden bg-[#111A2B] select-none",
        className,
      )}
    >
      {/* Subtle matte Navy Mirage tonal depth (zero neon) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(53,87,125,0.34) 0%, rgba(53,87,125,0.12) 48%, rgba(17,26,43,0) 76%)",
        }}
      />

      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(184,205,224,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(184,205,224,0.14) 1px, transparent 1px)",
          backgroundSize: isHero ? "36px 36px" : "24px 24px",
        }}
      />

      {slug === "waste-image-classification-efficientnet" && <WasteClassifierDemo isHero={isHero} />}
      {slug === "telu-pseudocode-extension" && <TeluPseudocodeDemo isHero={isHero} />}
      {slug === "photo-sorter-telegram-bot" && <PhotoSorterBotDemo isHero={isHero} />}
      {slug === "volunteer-management-cpp" && <VolunteerCppDemo isHero={isHero} />}
      {slug === "affan-personal-portfolio" && <PortfolioWebDemo isHero={isHero} />}
      {slug === "sales-data-analysis" && <SalesAnalyticsDemo isHero={isHero} />}
      {slug === "smart-wifi-management-system" && <SmartWifiDemo isHero={isHero} />}
      {slug === "algorithm-learning-platform" && <AlgorithmVisualizerDemo isHero={isHero} />}
    </div>
  );
}

function TeluPseudocodeDemo({ isHero }: { isHero: boolean }) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center",
        isHero ? "px-6 pt-14 pb-8 sm:px-10" : "px-3.5 pt-12 pb-3.5",
      )}
    >
      <div className="grid w-full max-w-[680px] grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
        <div className="relative overflow-hidden rounded-xl border border-[#B8CDE0]/24 bg-[#141E30]/95 shadow-lg">
          <div className="flex items-center justify-between border-b border-[#B8CDE0]/14 bg-[#1E3048] px-2.5 py-1.5 font-mono-tech text-[9px] text-[#B8CDE0]">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#35577D]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#8FAECA]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#96A8BC]/40" />
            </span>
            <span className="truncate">latihan.alg</span>
          </div>
          <div
            className={cn(
              "relative space-y-1 px-2.5 py-2 font-mono-tech leading-snug text-[#CBD5E1]",
              isHero ? "text-xs sm:text-[13px] py-3.5 px-4 space-y-1.5" : "text-[9.5px]",
            )}
          >
            <div className="demo-scan-line pointer-events-none absolute top-2 right-1.5 left-1.5 h-4 rounded border-l-2 border-[#8FAECA] bg-[#35577D]/32" />
            <p className="relative truncate">
              <span className="font-semibold text-[#B8CDE0]">program</span> JumlahGenap
            </p>
            <p className="relative truncate">
              <span className="font-semibold text-[#B8CDE0]">kamus</span> n :{" "}
              <span className="text-[#8FAECA]">integer</span>
            </p>
            <p className="relative truncate">
              <span className="font-semibold text-[#B8CDE0]">algoritma</span>
            </p>
            <p className="relative truncate pl-2 text-[#DCE6F2]">
              for i &lt;- 1 to n do
              <span className="demo-cursor-blink ml-0.5 inline-block h-2.5 w-1 bg-[#B8CDE0] align-middle" />
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="font-mono-tech rounded-full border border-[#B8CDE0]/28 bg-[#18253A] px-2 py-0.5 text-[8px] font-semibold tracking-wider text-[#B8CDE0]">
            GO
          </span>
          <div className="relative h-0.5 w-6 overflow-hidden rounded-full bg-[#35577D]/45 sm:w-9">
            <span className="demo-packet-flow absolute top-0 left-0 h-full w-4 rounded-full bg-[#B8CDE0]" />
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#B8CDE0]/22 bg-[#141E30]/95 shadow-lg">
          <div className="flex items-center justify-between border-b border-[#B8CDE0]/14 bg-[#1E3048] px-2.5 py-1.5 font-mono-tech text-[9px] text-[#B8CDE0]">
            <span className="truncate">main.go</span>
            <span className="rounded bg-[#2D6A54]/30 px-1.5 py-0.2 text-[8px] text-[#96C7B2]">
              v1.0
            </span>
          </div>
          <div
            className={cn(
              "space-y-1 px-2.5 py-2 font-mono-tech leading-snug text-[#CBD5E1]",
              isHero ? "text-xs sm:text-[13px] py-3.5 px-4 space-y-1.5" : "text-[9.5px]",
            )}
          >
            <p className="truncate">
              <span className="text-[#8FAECA]">package</span> main
            </p>
            <p className="truncate">
              <span className="text-[#8FAECA]">func</span> main() {"{"}
            </p>
            <p className="truncate pl-2 text-[#DCE6F2]">fmt.Scan(&amp;n)</p>
            <p className="truncate pl-2 text-[#96C7B2]">{"// ✓ valid Go"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhotoSorterBotDemo({ isHero }: { isHero: boolean }) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center",
        isHero ? "px-6 pt-14 pb-8 sm:px-10" : "px-3.5 pt-12 pb-3.5",
      )}
    >
      <div className="grid w-full max-w-[680px] grid-cols-[0.88fr_1.1fr_0.95fr] items-center gap-2 sm:gap-3">
        <div className="rounded-xl border border-[#B8CDE0]/24 bg-[#141E30]/95 p-2.5 shadow-lg sm:p-3">
          <p className="font-mono-tech text-[8.5px] tracking-wider text-[#8FAECA] uppercase">
            TELEGRAM
          </p>
          <p className={cn("font-display mt-1 font-bold text-[#EDF2F7]", isHero ? "text-sm" : "text-[11px]")}>
            /drive
          </p>
          <div className="relative mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#21334E]">
            <span className="demo-packet-flow absolute top-0 left-0 h-full w-8 rounded-full bg-gradient-to-r from-[#35577D] to-[#B8CDE0]" />
          </div>
          <p className="font-mono-tech mt-1.5 text-[8px] text-[#96A8BC]">5-USER QUEUE</p>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-[#B8CDE0]/28 bg-[#18253A]/95 p-2.5 shadow-lg sm:p-3.5">
          <div className="flex items-center justify-between gap-1">
            <span className="font-mono-tech text-[8.5px] font-semibold text-[#B8CDE0]">
              IN-RAM
            </span>
            <span className="font-mono-tech rounded-full bg-[#35577D]/45 px-1.5 py-0.5 text-[7.5px] text-[#DCE6F2]">
              0 MB DISK
            </span>
          </div>

          <div className="relative mt-2 grid grid-cols-3 gap-1 overflow-hidden rounded-lg border border-[#B8CDE0]/18 bg-[#0E1624] p-1.5">
            <div className="demo-scan-sweep-x pointer-events-none absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-transparent via-[#B8CDE0]/45 to-transparent" />
            <div className="rounded bg-[#2D6A54]/30 py-2 text-center font-mono-tech text-[7.5px] font-bold text-[#96C7B2]">
              WIDE
            </div>
            <div className="rounded bg-amber-500/18 py-2 text-center font-mono-tech text-[7.5px] font-bold text-amber-200">
              BLUR
            </div>
            <div className="rounded bg-[#2D6A54]/30 py-2 text-center font-mono-tech text-[7.5px] font-bold text-[#96C7B2]">
              CLOSE
            </div>
          </div>

          <p className="font-mono-tech mt-1.5 text-center text-[8px] text-[#96A8BC]">
            GRID 4×4 · EXIF · DHASH
          </p>
        </div>

        <div className="rounded-xl border border-[#B8CDE0]/22 bg-[#141E30]/95 p-2.5 font-mono-tech shadow-lg sm:p-3">
          <p className="text-[8.5px] text-[#8FAECA]">GDRIVE/</p>
          <div className={cn("mt-1.5 space-y-1", isHero ? "text-[11px]" : "text-[8.5px]")}>
            <p className="truncate text-[#96C7B2]">├ Tajam/Wide</p>
            <p className="truncate text-[#B8CDE0]">├ Tajam/Close</p>
            <p className="truncate text-amber-200/85">└ Blur/</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SalesAnalyticsDemo({ isHero }: { isHero: boolean }) {
  const bars = [
    { label: "NOV 17", h: "96%", delay: "0s", tone: "normal" },
    { label: "MAR 18", h: "92%", delay: "0.2s", tone: "normal" },
    { label: "MAY 18", h: "91%", delay: "0.4s", tone: "normal" },
    { label: "AUG 18", h: "81%", delay: "0.6s", tone: "warn" },
    { label: "SEP 18", h: "10%", delay: "0.8s", tone: "drop" },
  ];

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center",
        isHero ? "px-6 pt-14 pb-8 sm:px-12" : "px-4 pt-12 pb-3.5",
      )}
    >
      <div className="flex w-full max-w-[600px] flex-col gap-2.5 rounded-xl border border-[#B8CDE0]/24 bg-[#141E30]/95 p-3 shadow-lg sm:p-4">
        <div className="flex items-center justify-between gap-2 font-mono-tech text-[9px]">
          <span className="truncate text-[#B8CDE0]">OLIST RCA // 99.4K ORDERS · R$ 16.01M</span>
          <span className="shrink-0 rounded-full border border-[#B8CDE0]/26 bg-[#35577D]/40 px-2 py-0.5 text-[8px] text-[#DCE6F2]">
            PY · SCIPY · RFM
          </span>
        </div>

        <div className={cn("grid grid-cols-5 items-end gap-2 pt-2", isHero ? "h-44 sm:h-52" : "h-24")}>
          {bars.map((bar) => (
            <div key={bar.label} className="flex h-full flex-col items-center justify-end gap-1">
              <div
                style={{ height: bar.h, animationDelay: bar.delay }}
                className={cn(
                  "demo-bar-wave w-full rounded-t-md border",
                  bar.tone === "drop"
                    ? "border-rose-300/45 bg-gradient-to-t from-rose-900/50 to-rose-400/75"
                    : bar.tone === "warn"
                      ? "border-amber-200/45 bg-gradient-to-t from-amber-800/45 to-amber-300/75"
                      : "border-[#B8CDE0]/32 bg-gradient-to-t from-[#1F334D] via-[#35577D] to-[#7C9CBC]",
                )}
              />
              <span className="font-mono-tech text-[8px] text-[#96A8BC]">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SmartWifiDemo({ isHero }: { isHero: boolean }) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center",
        isHero ? "px-6 pt-14 pb-8 sm:px-10" : "px-3.5 pt-12 pb-3.5",
      )}
    >
      <div className="grid w-full max-w-[620px] grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="rounded-xl border border-[#B8CDE0]/24 bg-[#141E30]/95 p-2.5 font-mono-tech shadow-lg sm:p-3.5">
          <p className="text-[8.5px] text-[#8FAECA]">NESTJS · MIKROTIK</p>
          <p className={cn("mt-1 font-sans font-semibold text-[#EDF2F7]", isHero ? "text-sm" : "text-[11px]")}>
            Multi-Tenant SSE
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-[8.5px] text-[#96C7B2]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8EC5AE]" />
            100 AP · 136ms
          </p>
        </div>

        <div className="relative flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20">
          <span className="demo-radar-ring absolute inset-0 rounded-full border border-[#B8CDE0]/45" />
          <span
            style={{ animationDelay: "1.4s" }}
            className="demo-radar-ring absolute inset-0 rounded-full border border-[#8FAECA]/40"
          />
          <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#B8CDE0]/40 bg-[#18253A] sm:h-12 sm:w-12">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#B8CDE0"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="h-5 w-5"
            >
              <path d="M5 12.55a11 11 0 0 1 14.08 0" />
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
              <circle cx="12" cy="19.5" r="1" fill="#EDF2F7" stroke="none" />
            </svg>
          </div>
        </div>

        <div className="rounded-xl border border-[#B8CDE0]/22 bg-[#141E30]/95 p-2.5 font-mono-tech shadow-lg sm:p-3.5">
          <p className="text-[8.5px] text-[#B8CDE0]">POSTGRES · PRISMA</p>
          <p className={cn("mt-1 font-sans font-semibold text-[#EDF2F7]", isHero ? "text-sm" : "text-[11px]")}>
            Atomic Vouchers
          </p>
          <p className="mt-1.5 text-[8.5px] text-[#96A8BC]">AES-256-GCM ✓</p>
        </div>
      </div>
    </div>
  );
}

function VolunteerCppDemo({ isHero }: { isHero: boolean }) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center",
        isHero ? "px-6 pt-14 pb-8 sm:px-10" : "px-3.5 pt-12 pb-3.5",
      )}
    >
      <div className="grid w-full max-w-[660px] grid-cols-[1.05fr_auto_1fr] items-center gap-2 sm:gap-3">
        <div className="rounded-xl border border-[#B8CDE0]/24 bg-[#141E30]/95 p-2.5 font-mono-tech shadow-lg sm:p-3.5">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-semibold text-[#B8CDE0]">MLL-01 (M-N)</span>
            <span className="rounded bg-[#2D6A54]/30 px-1.5 py-0.5 text-[7.5px] text-[#96C7B2]">
              NO STL
            </span>
          </div>
          <div className={cn("mt-2 space-y-1.5", isHero ? "text-[11px]" : "text-[8.5px]")}>
            <div className="flex items-center justify-between rounded-md border border-[#B8CDE0]/18 bg-[#0E1624] px-2 py-1 text-[#EDF2F7]">
              <span>Kegiatan_A</span>
              <span className="text-[#96C7B2]">3/5 ✓</span>
            </div>
            <div className="flex items-center justify-between rounded-md border border-[#B8CDE0]/16 bg-[#0E1624] px-2 py-1 text-[#B8CDE0]">
              <span>→ Relawan</span>
              <span>SKILL ✓</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="font-mono-tech rounded-full border border-[#B8CDE0]/28 bg-[#18253A] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#B8CDE0]">
            SYNC
          </span>
          <div className="relative h-0.5 w-6 overflow-hidden rounded-full bg-[#35577D]/45 sm:w-8">
            <span className="demo-packet-flow absolute top-0 left-0 h-full w-4 rounded-full bg-[#B8CDE0]" />
          </div>
        </div>

        <div className="rounded-xl border border-[#B8CDE0]/24 bg-[#141E30]/95 p-2.5 font-mono-tech shadow-lg sm:p-3.5">
          <p className="text-[8.5px] font-semibold text-[#B8CDE0]">BST // YYYYMMDD</p>
          <div className="mt-2 flex flex-col items-center">
            <span className="rounded-md border border-[#B8CDE0]/35 bg-[#35577D]/55 px-2 py-0.5 text-[8.5px] font-bold text-[#EDF2F7]">
              20260512
            </span>
            <div className="my-1 flex w-20 justify-between px-3 text-[9px] text-[#8FAECA]/70">
              <span>/</span>
              <span>\</span>
            </div>
            <div className="flex items-center gap-2 text-[8px]">
              <span className="rounded border border-[#B8CDE0]/22 bg-[#0E1624] px-1.5 py-0.5 text-[#B8CDE0]">
                0420
              </span>
              <span className="demo-cursor-blink rounded border border-[#8EC5AE]/40 bg-[#2D6A54]/30 px-1.5 py-0.5 text-[#96C7B2]">
                0601 ✓
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioWebDemo({ isHero }: { isHero: boolean }) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center",
        isHero ? "px-6 pt-14 pb-8 sm:px-10" : "px-3.5 pt-12 pb-3.5",
      )}
    >
      <div className="flex w-full max-w-[620px] flex-col gap-2.5 rounded-xl border border-[#B8CDE0]/24 bg-[#141E30]/95 p-3 shadow-lg sm:p-4">
        <div className="flex items-center justify-between rounded-full border border-[#B8CDE0]/22 bg-gradient-to-r from-[#141E30] to-[#263E5B] px-3 py-1 font-mono-tech text-[8.5px]">
          <span className="font-bold tracking-widest text-[#EDF2F7]">
            AFFAN<span className="text-[#8FAECA]">.</span>
          </span>
          <span className="flex items-center gap-1.5 text-[#B8CDE0]">
            <span className="rounded-full bg-[#35577D]/60 px-1.5 py-0.5 text-[7.5px] text-white">
              HOME
            </span>
            <span>PRJ</span>
            <span>EXP</span>
          </span>
          <span className="text-[#B8CDE0]">☀ · EN/ID</span>
        </div>

        <div className="grid grid-cols-[1.2fr_0.8fr] items-center gap-3 pt-1">
          <div className="space-y-1.5">
            <div className="h-2 w-16 rounded-full bg-[#8FAECA]/50" />
            <div className={cn("font-display font-bold text-[#EDF2F7]", isHero ? "text-base" : "text-xs")}>
              Beyond Code, Building Impact.
            </div>
            <div className="flex flex-wrap gap-1 font-mono-tech text-[7.5px]">
              <span className="rounded bg-[#35577D]/45 px-1.5 py-0.5 text-[#DCE6F2]">
                NEXT.JS 16
              </span>
              <span className="rounded bg-[#2D6A54]/30 px-1.5 py-0.5 text-[#96C7B2]">
                LIVE PAGES
              </span>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="demo-radar-ring pointer-events-none absolute inset-1 rounded-full border border-[#B8CDE0]/35" />
            <div className="animate-subtle-float relative flex h-20 w-16 flex-col justify-between overflow-hidden rounded-[6px] border border-white/90 bg-gradient-to-br from-[#F8FAFC] to-[#E3EBF3] p-1.5 pl-3 text-[#141E30] shadow-lg sm:h-24 sm:w-20">
              <span className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-[#141E30] to-[#35577D]" />
              <span className="h-1 w-6 rounded-sm bg-[#35577D]" />
              <div className="h-7 w-full rounded-[3px] bg-[#141E30]" />
              <span className="font-mono-tech text-[6.5px] font-bold text-[#35577D]">
                AFFAN.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AlgorithmVisualizerDemo({ isHero }: { isHero: boolean }) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center",
        isHero ? "px-6 pt-14 pb-8 sm:px-10" : "px-4 pt-12 pb-3.5",
      )}
    >
      <div className="flex w-full max-w-[560px] flex-col gap-2.5 rounded-xl border border-[#B8CDE0]/24 bg-[#141E30]/95 p-3 shadow-lg sm:p-4">
        <div className="flex items-center justify-between font-mono-tech text-[9px]">
          <span className="text-[#B8CDE0]">C++17 // STRUKTUR DATA STEPPER</span>
          <span className="rounded-full bg-[#2D6A54]/30 px-1.5 py-0.5 text-[8px] font-bold text-[#96C7B2]">
            LIVE · 108 C++ TESTS
          </span>
        </div>

        <div className={cn("flex items-end justify-center gap-2 pt-2", isHero ? "h-40 sm:h-48" : "h-24")}>
          <div className="h-[34%] w-5 rounded-t-md border border-[#B8CDE0]/28 bg-[#35577D]/55" />
          <div className="demo-algo-swap-a h-[86%] w-5 rounded-t-md border border-[#DCE6F2]/55 bg-gradient-to-t from-[#35577D] to-[#8FAECA]" />
          <div className="demo-algo-swap-b h-[48%] w-5 rounded-t-md border border-[#B8CDE0]/45 bg-gradient-to-t from-[#263E5B] to-[#6E90B3]" />
          <div className="h-[66%] w-5 rounded-t-md border border-[#B8CDE0]/28 bg-[#35577D]/65" />
          <div className="h-[94%] w-5 rounded-t-md border border-[#B8CDE0]/28 bg-[#35577D]/55" />
        </div>
      </div>
    </div>
  );
}

function WasteClassifierDemo({ isHero }: { isHero: boolean }) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center",
        isHero ? "px-6 pt-14 pb-8 sm:px-10" : "px-3.5 pt-12 pb-3.5",
      )}
    >
      <div className="grid w-full max-w-[680px] grid-cols-[0.95fr_auto_1.15fr] items-center gap-2 sm:gap-3">
        <div className="relative overflow-hidden rounded-xl border border-[#8EC5AE]/32 bg-[#141E30]/95 p-2.5 shadow-lg sm:p-3.5">
          <div className="flex items-center justify-between gap-1 font-mono-tech text-[8px]">
            <span className="font-semibold text-[#96C7B2]">224×224 RGB</span>
            <span className="rounded bg-amber-400/18 px-1.5 py-0.5 text-[7.5px] font-bold text-amber-200">
              TOP 1
            </span>
          </div>
          <div className="relative mt-2 overflow-hidden rounded-lg border border-[#B8CDE0]/20 bg-[#0E1624] px-2 py-2.5 text-center font-mono-tech">
            <div className="demo-scan-sweep-x pointer-events-none absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-transparent via-[#96C7B2]/45 to-transparent" />
            <p className={cn("font-bold text-[#EDF2F7]", isHero ? "text-xs" : "text-[9.5px]")}>
              EfficientNet-B0
            </p>
            <p className="mt-0.5 text-[7.5px] text-[#B8CDE0]">TTA: ORIG + FLIP</p>
          </div>
          <p className="mt-1.5 font-mono-tech text-[7.5px] text-[#96A8BC]">
            ONNX WEB · τ=50%
          </p>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="font-mono-tech rounded-full border border-[#8EC5AE]/35 bg-[#18253A] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#96C7B2]">
            9→4
          </span>
          <div className="relative h-0.5 w-6 overflow-hidden rounded-full bg-[#35577D]/45 sm:w-8">
            <span className="demo-packet-flow absolute top-0 left-0 h-full w-4 rounded-full bg-[#8EC5AE]" />
          </div>
        </div>

        <div className="rounded-xl border border-[#B8CDE0]/24 bg-[#141E30]/95 p-2.5 font-mono-tech shadow-lg sm:p-3.5">
          <div className="flex items-center justify-between gap-1 text-[8px]">
            <span className="text-[#B8CDE0]">4-BIN OUTPUT</span>
            <span className="rounded bg-[#2D6A54]/30 px-1.5 py-0.5 font-bold text-[#96C7B2]">
              98.5% ACC
            </span>
          </div>
          <div className={cn("mt-2 grid grid-cols-2 gap-1.5", isHero ? "text-[10px]" : "text-[8px]")}>
            <span className="rounded-md border border-[#8EC5AE]/32 bg-[#2D6A54]/24 px-1.5 py-1 text-center font-bold text-[#96C7B2]">
              ORGANIK
            </span>
            <span className="rounded-md border border-amber-300/30 bg-amber-500/14 px-1.5 py-1 text-center font-bold text-amber-200">
              ANORGANIK
            </span>
            <span className="rounded-md border border-rose-300/30 bg-rose-500/14 px-1.5 py-1 text-center font-bold text-rose-200">
              B3 (BATERAI)
            </span>
            <span className="rounded-md border border-[#B8CDE0]/24 bg-[#21334E] px-1.5 py-1 text-center font-bold text-[#B8CDE0]">
              RESIDU
            </span>
          </div>
          <p className="mt-1.5 text-[7.5px] text-[#96A8BC]">
            REALWASTE: +39.2 PTS · FORTRAN &apos;26
          </p>
        </div>
      </div>
    </div>
  );
}
