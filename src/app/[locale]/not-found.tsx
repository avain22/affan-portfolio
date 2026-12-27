"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, FolderKanban } from "lucide-react";
import { getDictionary, isValidLocale, defaultLocale, type Locale } from "@/i18n/config";

export default function LocaleNotFound() {
  const pathname = usePathname();
  const segment = pathname?.split("/")[1] ?? "";
  const locale: Locale = isValidLocale(segment) ? segment : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <section className="relative flex min-h-[calc(100vh-14rem)] flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#3B82F6]/18 blur-[110px]"
      />
      <div className="relative max-w-lg">
        <p className="font-mono-tech text-xs tracking-[0.26em] text-[#38BDF8] uppercase">
          ERROR // {dict.notFound.code}
        </p>
        <h1 className="font-display mt-4 text-6xl font-bold tracking-tight text-[#F3F6FC] sm:text-7xl">
          {dict.notFound.code}
        </h1>
        <p className="font-display mt-4 text-2xl font-semibold text-[#F3F6FC]">
          {dict.notFound.title}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
          {dict.notFound.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#3B82F6] px-6 py-3 text-sm font-medium text-[#F3F6FC] shadow-[0_10px_28px_-8px_rgba(59,130,246,0.7)] transition-colors hover:bg-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{dict.notFound.backHome}</span>
          </Link>
          <Link
            href={`/${locale}/projects`}
            className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/28 bg-[#101727] px-6 py-3 text-sm font-medium text-[#F3F6FC] transition-colors hover:border-[#3B82F6]"
          >
            <FolderKanban className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
            <span>{dict.notFound.viewProjects}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
