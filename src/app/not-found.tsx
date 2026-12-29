import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function GlobalNotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <div className="relative max-w-lg">
        <p className="font-mono-tech text-xs tracking-[0.26em] text-[#8FAECA] uppercase">
          AFFAN // ERROR 404
        </p>
        <h1 className="font-display mt-4 text-6xl font-bold tracking-tight text-[#EDF2F7] sm:text-7xl">
          404
        </h1>
        <p className="font-display mt-4 text-2xl font-semibold text-[#EDF2F7]">
          Page Not Found
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#96A8BC] sm:text-base">
          The page you are looking for does not exist or may have been moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/en"
            data-keep-light-text="true"
            className="inline-flex items-center gap-2 rounded-full border border-[#B8CDE0]/28 bg-gradient-to-r from-[#233853] to-[#35577D] px-6 py-3 text-sm font-medium text-[#EDF2F7] shadow-lg transition-colors hover:from-[#2C4768] hover:to-[#416894]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home (EN)</span>
          </Link>
          <Link
            href="/id"
            className="inline-flex items-center gap-2 rounded-full border border-[#B8CDE0]/22 bg-[#18253A] px-6 py-3 text-sm font-medium text-[#EDF2F7] transition-colors hover:border-[#8FAECA]"
          >
            <span>Beranda (ID)</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
