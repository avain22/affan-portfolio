"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface ProjectMiniDemoProps {
  slug: string;
  size?: "card" | "hero";
  className?: string;
}

/**
 * Lightweight, 100% pure-CSS GPU animated mini-demos tailored for each project.
 * Automatically pauses off-screen instances invisibly via `data-demo-inview`
 * while keeping every visible mini-demo 100% live and paint-isolated.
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
        "relative h-full w-full overflow-hidden bg-[#080D18] select-none",
        className,
      )}
    >
      {/* Subtle cobalt-cyan studio glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(59,130,246,0.22) 0%, rgba(56,189,248,0.08) 46%, rgba(8,13,24,0) 76%)",
        }}
      />

      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.14) 1px, transparent 1px)",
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
        {/* Left VS Code .alg editor */}
        <div className="relative overflow-hidden rounded-xl border border-[#3B82F6]/45 bg-[#0C1426]/95 shadow-lg">
          <div className="flex items-center justify-between border-b border-[#38BDF8]/16 bg-[#111D35] px-2.5 py-1.5 font-mono-tech text-[9px] text-[#93C5FD]">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#94A3B8]/40" />
            </span>
            <span className="truncate">latihan.alg</span>
          </div>
          <div
            className={cn(
              "relative space-y-1 px-2.5 py-2 font-mono-tech leading-snug text-[#CBD5E1]",
              isHero ? "text-xs sm:text-[13px] py-3.5 px-4 space-y-1.5" : "text-[9.5px]",
            )}
          >
            {/* Animated syntax highlight scanner bar */}
            <div className="demo-scan-line pointer-events-none absolute top-2 right-1.5 left-1.5 h-4 rounded bg-[#38BDF8]/18 border-l-2 border-[#38BDF8]" />
            <p className="relative truncate">
              <span className="font-semibold text-[#38BDF8]">program</span> JumlahGenap
            </p>
            <p className="relative truncate">
              <span className="font-semibold text-[#38BDF8]">kamus</span> n :{" "}
              <span className="text-[#60A5FA]">integer</span>
            </p>
            <p className="relative truncate">
              <span className="font-semibold text-[#38BDF8]">algoritma</span>
            </p>
            <p className="relative truncate pl-2 text-[#93C5FD]">
              for i &lt;- 1 to n do
              <span className="demo-cursor-blink ml-0.5 inline-block h-2.5 w-1 bg-[#38BDF8] align-middle" />
            </p>
          </div>
        </div>

        {/* Center animated conversion arrow */}
        <div className="flex flex-col items-center gap-1">
          <span className="font-mono-tech rounded-full border border-[#38BDF8]/45 bg-[#0F182C] px-2 py-0.5 text-[8px] font-semibold tracking-wider text-[#38BDF8]">
            GO
          </span>
          <div className="relative h-0.5 w-6 overflow-hidden rounded-full bg-[#3B82F6]/30 sm:w-9">
            <span className="demo-packet-flow absolute top-0 left-0 h-full w-4 rounded-full bg-[#38BDF8]" />
          </div>
        </div>

        {/* Right Go output pane */}
        <div className="overflow-hidden rounded-xl border border-[#38BDF8]/35 bg-[#0C1426]/95 shadow-lg">
          <div className="flex items-center justify-between border-b border-[#38BDF8]/16 bg-[#111D35] px-2.5 py-1.5 font-mono-tech text-[9px] text-[#38BDF8]">
            <span className="truncate">main.go</span>
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.2 text-[8px] text-emerald-300">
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
              <span className="text-[#60A5FA]">package</span> main
            </p>
            <p className="truncate">
              <span className="text-[#60A5FA]">func</span> main() {"{"}
            </p>
            <p className="truncate pl-2 text-[#93C5FD]">fmt.Scan(&amp;n)</p>
            <p className="truncate pl-2 text-emerald-300/90">{"// ✓ valid Go"}</p>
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
        {/* Telegram trigger */}
        <div className="rounded-xl border border-[#3B82F6]/45 bg-[#0C1426]/95 p-2.5 shadow-lg sm:p-3">
          <p className="font-mono-tech text-[8.5px] tracking-wider text-[#38BDF8] uppercase">
            TELEGRAM
          </p>
          <p className={cn("font-display mt-1 font-bold text-[#F3F6FC]", isHero ? "text-sm" : "text-[11px]")}>
            /drive
          </p>
          <div className="relative mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1E293B]">
            <span className="demo-packet-flow absolute top-0 left-0 h-full w-8 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8]" />
          </div>
          <p className="font-mono-tech mt-1.5 text-[8px] text-[#94A3B8]">5-USER QUEUE</p>
        </div>

        {/* Center In-RAM Analyzer with moving laser sweep */}
        <div className="relative overflow-hidden rounded-xl border border-[#38BDF8]/50 bg-[#0E182D]/95 p-2.5 shadow-lg sm:p-3.5">
          <div className="flex items-center justify-between gap-1">
            <span className="font-mono-tech text-[8.5px] font-semibold text-[#93C5FD]">
              IN-RAM
            </span>
            <span className="font-mono-tech rounded-full bg-[#3B82F6]/20 px-1.5 py-0.5 text-[7.5px] text-[#38BDF8]">
              0 MB DISK
            </span>
          </div>

          <div className="relative mt-2 grid grid-cols-3 gap-1 overflow-hidden rounded-lg border border-[#38BDF8]/20 bg-[#070C17] p-1.5">
            {/* Scanning laser sweep */}
            <div className="demo-scan-sweep-x pointer-events-none absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-transparent via-[#38BDF8]/55 to-transparent" />
            <div className="rounded bg-emerald-500/20 py-2 text-center font-mono-tech text-[7.5px] font-bold text-emerald-300">
              WIDE
            </div>
            <div className="rounded bg-amber-500/20 py-2 text-center font-mono-tech text-[7.5px] font-bold text-amber-300">
              BLUR
            </div>
            <div className="rounded bg-emerald-500/20 py-2 text-center font-mono-tech text-[7.5px] font-bold text-emerald-300">
              CLOSE
            </div>
          </div>

          <p className="font-mono-tech mt-1.5 text-center text-[8px] text-[#94A3B8]">
            GRID 4×4 · EXIF · DHASH
          </p>
        </div>

        {/* Google Drive sorted tree */}
        <div className="rounded-xl border border-[#38BDF8]/35 bg-[#0C1426]/95 p-2.5 font-mono-tech shadow-lg sm:p-3">
          <p className="text-[8.5px] text-[#38BDF8]">GDRIVE/</p>
          <div className={cn("mt-1.5 space-y-1", isHero ? "text-[11px]" : "text-[8.5px]")}>
            <p className="truncate text-emerald-300">├ Tajam/Wide</p>
            <p className="truncate text-[#93C5FD]">├ Tajam/Close</p>
            <p className="truncate text-amber-300/85">└ Blur/</p>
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
      <div className="flex w-full max-w-[600px] flex-col gap-2.5 rounded-xl border border-[#3B82F6]/38 bg-[#0C1426]/95 p-3 shadow-lg sm:p-4">
        <div className="flex items-center justify-between gap-2 font-mono-tech text-[9px]">
          <span className="truncate text-[#93C5FD]">OLIST RCA // 99.4K ORDERS · R$ 16.01M</span>
          <span className="shrink-0 rounded-full border border-[#38BDF8]/35 bg-[#3B82F6]/16 px-2 py-0.5 text-[8px] text-[#38BDF8]">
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
                    ? "border-rose-400/60 bg-gradient-to-t from-rose-600/45 to-rose-400"
                    : bar.tone === "warn"
                      ? "border-amber-300/55 bg-gradient-to-t from-amber-500/40 to-amber-300"
                      : "border-[#38BDF8]/40 bg-gradient-to-t from-[#3B82F6]/35 via-[#3B82F6]/70 to-[#38BDF8]",
                )}
              />
              <span className="font-mono-tech text-[8px] text-[#94A3B8]">{bar.label}</span>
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
        {/* Left NestJS + MikroTik card */}
        <div className="rounded-xl border border-[#3B82F6]/38 bg-[#0C1426]/95 p-2.5 font-mono-tech shadow-lg sm:p-3.5">
          <p className="text-[8.5px] text-[#38BDF8]">NESTJS · MIKROTIK</p>
          <p className={cn("mt-1 font-sans font-semibold text-[#F3F6FC]", isHero ? "text-sm" : "text-[11px]")}>
            Multi-Tenant SSE
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-[8.5px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            100 AP · 136ms
          </p>
        </div>

        {/* Center pulsing WiFi radar */}
        <div className="relative flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20">
          <span className="demo-radar-ring absolute inset-0 rounded-full border border-[#38BDF8]/70" />
          <span
            style={{ animationDelay: "1.4s" }}
            className="demo-radar-ring absolute inset-0 rounded-full border border-[#3B82F6]/70"
          />
          <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#38BDF8]/65 bg-[#0F1930] shadow-[0_0_24px_rgba(56,189,248,0.45)] sm:h-12 sm:w-12">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="h-5 w-5"
            >
              <path d="M5 12.55a11 11 0 0 1 14.08 0" />
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
              <circle cx="12" cy="19.5" r="1" fill="#F3F6FC" stroke="none" />
            </svg>
          </div>
        </div>

        {/* Right PostgreSQL + Prisma Voucher ledger */}
        <div className="rounded-xl border border-[#38BDF8]/32 bg-[#0C1426]/95 p-2.5 font-mono-tech shadow-lg sm:p-3.5">
          <p className="text-[8.5px] text-[#93C5FD]">POSTGRES · PRISMA</p>
          <p className={cn("mt-1 font-sans font-semibold text-[#F3F6FC]", isHero ? "text-sm" : "text-[11px]")}>
            Atomic Vouchers
          </p>
          <p className="mt-1.5 text-[8.5px] text-[#94A3B8]">AES-256-GCM ✓</p>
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
        {/* Left: MLL-01 Volunteer <-> Event Linked List */}
        <div className="rounded-xl border border-[#3B82F6]/45 bg-[#0C1426]/95 p-2.5 font-mono-tech shadow-lg sm:p-3.5">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-semibold text-[#38BDF8]">MLL-01 (M-N)</span>
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[7.5px] text-emerald-300">
              NO STL
            </span>
          </div>
          <div className={cn("mt-2 space-y-1.5", isHero ? "text-[11px]" : "text-[8.5px]")}>
            <div className="flex items-center justify-between rounded-md border border-[#38BDF8]/25 bg-[#090F1E] px-2 py-1 text-[#F3F6FC]">
              <span>Kegiatan_A</span>
              <span className="text-emerald-300">3/5 ✓</span>
            </div>
            <div className="flex items-center justify-between rounded-md border border-[#3B82F6]/25 bg-[#090F1E] px-2 py-1 text-[#93C5FD]">
              <span>→ Relawan</span>
              <span>SKILL ✓</span>
            </div>
          </div>
        </div>

        {/* Center sync stream */}
        <div className="flex flex-col items-center gap-1">
          <span className="font-mono-tech rounded-full border border-[#38BDF8]/40 bg-[#0F182C] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#38BDF8]">
            SYNC
          </span>
          <div className="relative h-0.5 w-6 overflow-hidden rounded-full bg-[#3B82F6]/30 sm:w-8">
            <span className="demo-packet-flow absolute top-0 left-0 h-full w-4 rounded-full bg-[#38BDF8]" />
          </div>
        </div>

        {/* Right: Recursive Date-Indexed BST */}
        <div className="rounded-xl border border-[#38BDF8]/40 bg-[#0C1426]/95 p-2.5 font-mono-tech shadow-lg sm:p-3.5">
          <p className="text-[8.5px] font-semibold text-[#93C5FD]">BST // YYYYMMDD</p>
          <div className="mt-2 flex flex-col items-center">
            <span className="rounded-md border border-[#38BDF8]/65 bg-[#3B82F6]/25 px-2 py-0.5 text-[8.5px] font-bold text-[#F3F6FC]">
              20260512
            </span>
            <div className="my-1 flex w-20 justify-between px-3 text-[9px] text-[#38BDF8]/70">
              <span>/</span>
              <span>\</span>
            </div>
            <div className="flex items-center gap-2 text-[8px]">
              <span className="rounded border border-[#38BDF8]/30 bg-[#090F1E] px-1.5 py-0.5 text-[#93C5FD]">
                0420
              </span>
              <span className="demo-cursor-blink rounded border border-emerald-400/55 bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">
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
      <div className="flex w-full max-w-[620px] flex-col gap-2.5 rounded-xl border border-[#38BDF8]/38 bg-[#0C1426]/95 p-3 shadow-lg sm:p-4">
        {/* Mini floating pill navbar */}
        <div className="flex items-center justify-between rounded-full border border-[#38BDF8]/30 bg-[#090F1E] px-3 py-1 font-mono-tech text-[8.5px]">
          <span className="font-bold tracking-widest text-[#F3F6FC]">
            AFFAN<span className="text-[#38BDF8]">.</span>
          </span>
          <span className="flex items-center gap-1.5 text-[#93C5FD]">
            <span className="rounded-full bg-[#3B82F6]/25 px-1.5 py-0.5 text-[7.5px] text-white">
              HOME
            </span>
            <span>PRJ</span>
            <span>EXP</span>
          </span>
          <span className="text-[#38BDF8]">☀ · EN/ID</span>
        </div>

        {/* Mini hero split + floating semi-sharp white collector card */}
        <div className="grid grid-cols-[1.2fr_0.8fr] items-center gap-3 pt-1">
          <div className="space-y-1.5">
            <div className="h-2 w-16 rounded-full bg-[#38BDF8]/50" />
            <div className={cn("font-display font-bold text-[#F3F6FC]", isHero ? "text-base" : "text-xs")}>
              Beyond Code, Building Impact.
            </div>
            <div className="flex flex-wrap gap-1 font-mono-tech text-[7.5px]">
              <span className="rounded bg-[#3B82F6]/25 px-1.5 py-0.5 text-[#93C5FD]">
                NEXT.JS 16
              </span>
              <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">
                LIVE PAGES
              </span>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="demo-radar-ring pointer-events-none absolute inset-1 rounded-full border border-[#38BDF8]/45" />
            <div className="animate-subtle-float relative flex h-20 w-16 flex-col justify-between overflow-hidden rounded-[6px] border border-white bg-gradient-to-br from-white to-[#E6EFFD] p-1.5 pl-3 text-[#0B1221] shadow-[0_0_24px_rgba(56,189,248,0.45)] sm:h-24 sm:w-20">
              <span className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-[#0B1221] to-[#2563EB]" />
              <span className="h-1 w-6 rounded-sm bg-[#2563EB]" />
              <div className="h-7 w-full rounded-[3px] bg-[#0F172A]" />
              <span className="font-mono-tech text-[6.5px] font-bold text-[#1D4ED8]">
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
      <div className="flex w-full max-w-[560px] flex-col gap-2.5 rounded-xl border border-[#3B82F6]/38 bg-[#0C1426]/95 p-3 shadow-lg sm:p-4">
        <div className="flex items-center justify-between font-mono-tech text-[9px]">
          <span className="text-[#38BDF8]">C++17 // STRUKTUR DATA STEPPER</span>
          <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[8px] font-bold text-emerald-300">
            LIVE · 108 C++ TESTS
          </span>
        </div>

        <div className={cn("flex items-end justify-center gap-2 pt-2", isHero ? "h-40 sm:h-48" : "h-24")}>
          <div className="h-[34%] w-5 rounded-t-md bg-[#3B82F6]/45 border border-[#3B82F6]/60" />
          {/* Two actively swapping cyan bars */}
          <div className="demo-algo-swap-a h-[86%] w-5 rounded-t-md bg-gradient-to-t from-[#3B82F6] to-[#38BDF8] border border-[#BAE6FD]/70 shadow-[0_0_16px_rgba(56,189,248,0.45)]" />
          <div className="demo-algo-swap-b h-[48%] w-5 rounded-t-md bg-gradient-to-t from-[#38BDF8]/65 to-[#93C5FD] border border-[#38BDF8]/70" />
          <div className="h-[66%] w-5 rounded-t-md bg-[#3B82F6]/55 border border-[#3B82F6]/60" />
          <div className="h-[94%] w-5 rounded-t-md bg-[#3B82F6]/45 border border-[#3B82F6]/60" />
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
        {/* Left: 224x224 Input + Scanning Laser */}
        <div className="relative overflow-hidden rounded-xl border border-emerald-400/45 bg-[#0C1426]/95 p-2.5 shadow-lg sm:p-3.5">
          <div className="flex items-center justify-between gap-1 font-mono-tech text-[8px]">
            <span className="font-semibold text-emerald-300">224×224 RGB</span>
            <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-[7.5px] font-bold text-amber-300">
              TOP 1
            </span>
          </div>
          <div className="relative mt-2 overflow-hidden rounded-lg border border-[#38BDF8]/25 bg-[#070C17] px-2 py-2.5 text-center font-mono-tech">
            <div className="demo-scan-sweep-x pointer-events-none absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />
            <p className={cn("font-bold text-[#F3F6FC]", isHero ? "text-xs" : "text-[9.5px]")}>
              EfficientNet-B0
            </p>
            <p className="mt-0.5 text-[7.5px] text-[#93C5FD]">TTA: ORIG + FLIP</p>
          </div>
          <p className="mt-1.5 font-mono-tech text-[7.5px] text-[#94A3B8]">
            ONNX WEB · τ=50%
          </p>
        </div>

        {/* Center animated inference flow */}
        <div className="flex flex-col items-center gap-1">
          <span className="font-mono-tech rounded-full border border-emerald-400/45 bg-[#0F182C] px-1.5 py-0.5 text-[7.5px] font-semibold text-emerald-300">
            9→4
          </span>
          <div className="relative h-0.5 w-6 overflow-hidden rounded-full bg-[#3B82F6]/30 sm:w-8">
            <span className="demo-packet-flow absolute top-0 left-0 h-full w-4 rounded-full bg-emerald-400" />
          </div>
        </div>

        {/* Right: 4 Bins + Headline Accuracy */}
        <div className="rounded-xl border border-[#38BDF8]/38 bg-[#0C1426]/95 p-2.5 font-mono-tech shadow-lg sm:p-3.5">
          <div className="flex items-center justify-between gap-1 text-[8px]">
            <span className="text-[#93C5FD]">4-BIN OUTPUT</span>
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-300">
              98.5% ACC
            </span>
          </div>
          <div className={cn("mt-2 grid grid-cols-2 gap-1.5", isHero ? "text-[10px]" : "text-[8px]")}>
            <span className="rounded-md border border-emerald-400/40 bg-emerald-500/18 px-1.5 py-1 text-center font-bold text-emerald-300">
              ORGANIK
            </span>
            <span className="rounded-md border border-amber-400/40 bg-amber-500/18 px-1.5 py-1 text-center font-bold text-amber-300">
              ANORGANIK
            </span>
            <span className="rounded-md border border-rose-400/40 bg-rose-500/18 px-1.5 py-1 text-center font-bold text-rose-300">
              B3 (BATERAI)
            </span>
            <span className="rounded-md border border-slate-400/35 bg-slate-500/20 px-1.5 py-1 text-center font-bold text-slate-300">
              RESIDU
            </span>
          </div>
          <p className="mt-1.5 text-[7.5px] text-[#94A3B8]">
            REALWASTE: +39.2 PTS · FORTRAN &apos;26
          </p>
        </div>
      </div>
    </div>
  );
}
