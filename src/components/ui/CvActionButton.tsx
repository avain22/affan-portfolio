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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D16]/82 px-4 backdrop-blur-md"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#38BDF8]/25 bg-[#0F1624] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#38BDF8] uppercase">
                  DOCUMENT // CV
                </p>
                <h2
                  id="cv-dialog-title"
                  className="font-display mt-1 text-xl font-semibold text-[#F3F6FC]"
                >
                  {dict.cvModal.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={dict.cvModal.close}
                className="rounded-lg p-1.5 text-[#94A3B8] transition-colors hover:bg-[#1A243B] hover:text-[#F3F6FC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
              {dict.cvModal.pendingMessage}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full border border-[#38BDF8]/25 px-4 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#38BDF8]/55 hover:text-[#F3F6FC]"
              >
                {dict.cvModal.close}
              </button>
              <Link
                href={`/${locale}/contact?topic=cv`}
                onClick={() => setModalOpen(false)}
                className="inline-flex items-center gap-2 rounded-full bg-[#3B82F6] px-4 py-2 text-xs font-medium text-[#F3F6FC] transition-colors hover:bg-[#2563EB]"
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
