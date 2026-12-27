import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function GlobalNotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#3B82F6]/18 blur-[120px]"
      />
      <div className="relative max-w-lg">
        <p className="font-mono-tech text-xs tracking-[0.26em] text-[#38BDF8] uppercase">
          AFFAN // ERROR 404
        </p>
        <h1 className="font-display mt-4 text-6xl font-bold tracking-tight text-[#F3F6FC] sm:text-7xl">
          404
        </h1>
        <p className="font-display mt-4 text-2xl font-semibold text-[#F3F6FC]">
          Page Not Found
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
          The page you are looking for does not exist or may have been moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/en"
            className="inline-flex items-center gap-2 rounded-full bg-[#3B82F6] px-6 py-3 text-sm font-medium text-[#F3F6FC] shadow-[0_10px_28px_-8px_rgba(59,130,246,0.7)] transition-colors hover:bg-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home (EN)</span>
          </Link>
          <Link
            href="/id"
            className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/28 bg-[#101727] px-6 py-3 text-sm font-medium text-[#F3F6FC] transition-colors hover:border-[#3B82F6]"
          >
            <span>Beranda (ID)</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
