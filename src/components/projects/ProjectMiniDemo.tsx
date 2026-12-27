import { cn } from "@/lib/utils";

interface ProjectMiniDemoProps {
  slug: string;
  size?: "card" | "hero";
  className?: string;
}

/**
 * Lightweight, 100% pure-CSS GPU animated mini-demos tailored for each project.
 * Zero React intervals, zero WebGL overhead, and respects `prefers-reduced-motion`.
 */
export function ProjectMiniDemo({
  slug,
  size = "card",
  className,
}: ProjectMiniDemoProps) {
  const isHero = size === "hero";

  return (
    <div
      data-project-demo="true"
      aria-hidden="true"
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

      {slug === "telu-pseudocode-extension" && <TeluPseudocodeDemo isHero={isHero} />}
      {slug === "photo-sorter-telegram-bot" && <PhotoSorterBotDemo isHero={isHero} />}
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
    { label: "Q1", h: "42%", delay: "0s" },
    { label: "Q2", h: "64%", delay: "0.25s" },
    { label: "Q3", h: "54%", delay: "0.5s" },
    { label: "Q4", h: "82%", delay: "0.75s" },
    { label: "Q5", h: "96%", delay: "1.0s" },
  ];

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center",
        isHero ? "px-6 pt-14 pb-8 sm:px-12" : "px-4 pt-12 pb-3.5",
      )}
    >
      <div className="flex w-full max-w-[600px] flex-col gap-2.5 rounded-xl border border-[#3B82F6]/38 bg-[#0C1426]/95 p-3 shadow-lg sm:p-4">
        <div className="flex items-center justify-between font-mono-tech text-[9px]">
          <span className="truncate text-[#93C5FD]">SELECT sku, SUM(rev) GROUP BY period</span>
          <span className="shrink-0 rounded-full border border-[#38BDF8]/35 bg-[#3B82F6]/16 px-2 py-0.5 text-[8px] text-[#38BDF8]">
            SQL · PY · R
          </span>
        </div>

        <div className={cn("grid grid-cols-5 items-end gap-2 pt-2", isHero ? "h-44 sm:h-52" : "h-24")}>
          {bars.map((bar) => (
            <div key={bar.label} className="flex h-full flex-col items-center justify-end gap-1">
              <div
                style={{ height: bar.h, animationDelay: bar.delay }}
                className="demo-bar-wave w-full rounded-t-md border border-[#38BDF8]/40 bg-gradient-to-t from-[#3B82F6]/35 via-[#3B82F6]/70 to-[#38BDF8]"
              />
              <span className="font-mono-tech text-[8.5px] text-[#94A3B8]">{bar.label}</span>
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
        {/* Left Golang Auth card */}
        <div className="rounded-xl border border-[#3B82F6]/38 bg-[#0C1426]/95 p-2.5 font-mono-tech shadow-lg sm:p-3.5">
          <p className="text-[8.5px] text-[#38BDF8]">GOLANG ENGINE</p>
          <p className={cn("mt-1 font-sans font-semibold text-[#F3F6FC]", isHero ? "text-sm" : "text-[11px]")}>
            Session Auth
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-[8.5px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            ACTIVE · 01:42h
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

        {/* Right MySQL quota ledger */}
        <div className="rounded-xl border border-[#38BDF8]/32 bg-[#0C1426]/95 p-2.5 font-mono-tech shadow-lg sm:p-3.5">
          <p className="text-[8.5px] text-[#93C5FD]">MYSQL LEDGER</p>
          <p className={cn("mt-1 font-sans font-semibold text-[#F3F6FC]", isHero ? "text-sm" : "text-[11px]")}>
            Timed Vouchers
          </p>
          <p className="mt-1.5 text-[8.5px] text-[#94A3B8]">AUTO-REVOKE ✓</p>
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
          <span className="text-[#38BDF8]">C++ // SORT &amp; TREE STEPPER</span>
          <span className="text-[#93C5FD]">O(n log n)</span>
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
