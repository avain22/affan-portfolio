"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, FileText, X, ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import type { Dictionary, Locale } from "@/i18n/config";
import { isConfiguredValue, withBasePath } from "@/lib/utils";
import { MagneticButton } from "@/components/animations/MagneticButton";

interface CvActionButtonProps {
  locale: Locale;
  dict: Dictionary;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
}

export function CvActionButton({
  locale,
  dict,
  variant = "secondary",
  size = "lg",
}: CvActionButtonProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const hasCv = isConfiguredValue(profile.cvUrl);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  if (hasCv) {
    return (
      <MagneticButton
        href={withBasePath(profile.cvUrl!)}
        download
        variant={variant}
        size={size}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>{dict.hero.downloadCv}</span>
      </MagneticButton>
    );
  }

  return (
    <>
      <MagneticButton
        type="button"
        variant={variant}
        size={size}
        onClick={() => setModalOpen(true)}
      >
        <FileText className="h-4 w-4" aria-hidden="true" />
        <span>{dict.hero.downloadCv}</span>
      </MagneticButton>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1624]/82 px-4 backdrop-blur-md"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#B8CDE0]/22 bg-[#182438] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#8FAECA] uppercase">
                  DOCUMENT // CV
                </p>
                <h2
                  id="cv-dialog-title"
                  className="font-display mt-1 text-xl font-semibold text-[#EDF2F7]"
                >
                  {dict.cvModal.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={dict.cvModal.close}
                className="rounded-lg p-1.5 text-[#96A8BC] transition-colors hover:bg-[#243855] hover:text-[#EDF2F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#96A8BC]">
              {dict.cvModal.pendingMessage}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full border border-[#B8CDE0]/24 px-4 py-2 text-xs font-medium text-[#96A8BC] transition-colors hover:border-[#8FAECA]/60 hover:text-[#EDF2F7]"
              >
                {dict.cvModal.close}
              </button>
              <Link
                href={`/${locale}/contact?topic=cv`}
                onClick={() => setModalOpen(false)}
                data-keep-light-text="true"
                className="inline-flex items-center gap-2 rounded-full bg-[#35577D] px-4 py-2 text-xs font-medium text-[#EDF2F7] transition-colors hover:bg-[#416894]"
              >
                <span>{dict.cvModal.goToContact}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
