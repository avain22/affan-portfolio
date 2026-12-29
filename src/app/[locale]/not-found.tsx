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
      <div className="relative max-w-lg">
        <p className="font-mono-tech text-xs tracking-[0.26em] text-[#8FAECA] uppercase">
          ERROR // {dict.notFound.code}
        </p>
        <h1 className="font-display mt-4 text-6xl font-bold tracking-tight text-[#EDF2F7] sm:text-7xl">
          {dict.notFound.code}
        </h1>
        <p className="font-display mt-4 text-2xl font-semibold text-[#EDF2F7]">
          {dict.notFound.title}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#96A8BC] sm:text-base">
          {dict.notFound.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/${locale}`}
            data-keep-light-text="true"
            className="inline-flex items-center gap-2 rounded-full border border-[#B8CDE0]/28 bg-gradient-to-r from-[#233853] to-[#35577D] px-6 py-3 text-sm font-medium text-[#EDF2F7] shadow-lg transition-colors hover:from-[#2C4768] hover:to-[#416894]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{dict.notFound.backHome}</span>
          </Link>
          <Link
            href={`/${locale}/projects`}
            className="inline-flex items-center gap-2 rounded-full border border-[#B8CDE0]/22 bg-[#18253A] px-6 py-3 text-sm font-medium text-[#EDF2F7] transition-colors hover:border-[#8FAECA]"
          >
            <FolderKanban className="h-4 w-4 text-[#8FAECA]" aria-hidden="true" />
            <span>{dict.notFound.viewProjects}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
