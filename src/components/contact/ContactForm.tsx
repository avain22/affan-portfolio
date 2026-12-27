"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/content/profile";
import { pickLocale, type Dictionary, type Locale } from "@/i18n/config";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation";
import { isConfiguredUrl, isConfiguredValue, withBasePath } from "@/lib/utils";
import { MagneticButton } from "@/components/animations/MagneticButton";

interface ContactFormProps {
  locale: Locale;
  dict: Dictionary;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | {
      status: "unconfigured";
      mailtoHref: string | null;
    }
  | { status: "error"; message: string };

export function ContactForm({ locale, dict }: ContactFormProps) {
  const searchParams = useSearchParams();
  const [startedAt, setStartedAt] = useState<number | undefined>(undefined);
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  useEffect(() => {
    if (submitState.status !== "idle") return;
    const rafId = requestAnimationFrame(() => {
      setStartedAt(Date.now());
    });
    return () => cancelAnimationFrame(rafId);
  }, [submitState.status]);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  useEffect(() => {
    const topic = searchParams.get("topic");
    const project = searchParams.get("project");
    if (topic === "cv") {
      setValue(
        "subject",
        locale === "id" ? "Permintaan CV Terbaru" : "Request for Latest CV",
      );
    } else if (project) {
      setValue(
        "subject",
        locale === "id" ? `Diskusi Proyek: ${project}` : `Project Inquiry: ${project}`,
      );
    }
  }, [locale, searchParams, setValue]);

  const translateValidation = (code?: string) => {
    if (!code) return null;
    const key = code as keyof typeof dict.contact.validation;
    return dict.contact.validation[key] ?? code;
  };

  const buildMailtoHref = (values: ContactFormValues): string | null => {
    if (!isConfiguredValue(profile.email)) return null;
    const body = `${values.message}\n\n---\nFrom: ${values.fullName} (${values.email})`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: "submitting" });

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      setSubmitState({
        status: "unconfigured",
        mailtoHref: buildMailtoHref(values),
      });
      return;
    }

    try {
      const response = await fetch(withBasePath("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          startedAt,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        message?: string;
      };

      if (response.ok && payload.ok) {
        setSubmitState({ status: "success" });
        reset();
        return;
      }

      if (payload.code === "EMAIL_NOT_CONFIGURED" || response.status === 404 || response.status === 405) {
        setSubmitState({
          status: "unconfigured",
          mailtoHref: buildMailtoHref(values),
        });
        return;
      }

      setSubmitState({
        status: "error",
        message: payload.message || dict.contact.form.genericError,
      });
    } catch {
      setSubmitState({
        status: "unconfigured",
        mailtoHref: buildMailtoHref(values),
      });
    }
  };

  const hasGithub = isConfiguredUrl(profile.githubUrl);
  const hasLinkedin = isConfiguredUrl(profile.linkedinUrl);
  const hasEmail = isConfiguredValue(profile.email);

  const inputBase =
    "mt-2 w-full rounded-xl border border-[#38BDF8]/20 bg-[#090D16]/85 px-4 py-3 text-sm text-[#F3F6FC] placeholder:text-[#94A3B8]/55 transition-colors focus:border-[#3B82F6] focus:outline-none";

  return (
    <div className="mt-14 space-y-8">
      {/* Top: Contact Form */}
      <div className="surface-card rounded-3xl p-6 sm:p-8">
        {submitState.status === "success" ? (
          <div className="py-10 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-400/12 text-emerald-300">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="font-display mt-5 text-2xl font-bold text-[#F3F6FC]">
              {dict.contact.form.successTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#94A3B8]">
              {dict.contact.form.successBody}
            </p>
            <div className="mt-8">
              <MagneticButton
                type="button"
                variant="secondary"
                size="md"
                onClick={() => setSubmitState({ status: "idle" })}
              >
                {dict.contact.form.sendAnother}
              </MagneticButton>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            {/* Hidden honeypot field for spam protection */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register("website")}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-fullName"
                  className="font-mono-tech block text-xs tracking-[0.14em] text-[#94A3B8] uppercase"
                >
                  {dict.contact.form.fullName}
                </label>
                <input
                  id="contact-fullName"
                  type="text"
                  autoComplete="name"
                  placeholder={dict.contact.form.fullNamePlaceholder}
                  aria-invalid={Boolean(errors.fullName)}
                  className={inputBase}
                  {...register("fullName")}
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-300">
                    {translateValidation(errors.fullName.message)}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono-tech block text-xs tracking-[0.14em] text-[#94A3B8] uppercase"
                >
                  {dict.contact.form.email}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder={dict.contact.form.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  className={inputBase}
                  {...register("email")}
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-300">
                    {translateValidation(errors.email.message)}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="font-mono-tech block text-xs tracking-[0.14em] text-[#94A3B8] uppercase"
              >
                {dict.contact.form.subject}
              </label>
              <input
                id="contact-subject"
                type="text"
                placeholder={dict.contact.form.subjectPlaceholder}
                aria-invalid={Boolean(errors.subject)}
                className={inputBase}
                {...register("subject")}
              />
              {errors.subject && (
                <p role="alert" className="mt-1.5 text-xs text-rose-300">
                  {translateValidation(errors.subject.message)}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="font-mono-tech block text-xs tracking-[0.14em] text-[#94A3B8] uppercase"
              >
                {dict.contact.form.message}
              </label>
              <textarea
                id="contact-message"
                rows={6}
                placeholder={dict.contact.form.messagePlaceholder}
                aria-invalid={Boolean(errors.message)}
                className={`${inputBase} resize-y`}
                {...register("message")}
              />
              {errors.message && (
                <p role="alert" className="mt-1.5 text-xs text-rose-300">
                  {translateValidation(errors.message.message)}
                </p>
              )}
            </div>

            {/* Missing credentials fallback banner */}
            {submitState.status === "unconfigured" && (
              <div
                role="status"
                className="rounded-2xl border border-amber-300/35 bg-amber-400/10 p-5 text-sm text-amber-100"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-amber-200">
                      {dict.contact.form.errorFallbackTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-amber-100/85">
                      {dict.contact.form.errorFallbackBody}
                    </p>
                    {submitState.mailtoHref ? (
                      <a
                        href={submitState.mailtoHref}
                        className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/15 px-4 py-1.5 text-xs font-medium text-amber-100 transition-colors hover:bg-amber-300/25"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{dict.contact.form.mailtoButton}</span>
                      </a>
                    ) : (
                      <p className="mt-2 font-mono-tech text-[11px] text-amber-200/80">
                        {dict.contact.form.mailtoUnavailable}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Generic error banner */}
            {submitState.status === "error" && (
              <div
                role="alert"
                className="rounded-2xl border border-rose-400/40 bg-rose-400/12 px-4 py-3 text-sm text-rose-200"
              >
                {submitState.message}
              </div>
            )}

            <div className="pt-2">
              <MagneticButton
                type="submit"
                variant="primary"
                size="lg"
                disabled={submitState.status === "submitting"}
              >
                {submitState.status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{dict.contact.form.sending}</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{dict.contact.form.submit}</span>
                  </>
                )}
              </MagneticButton>
            </div>
          </form>
        )}
      </div>

      {/* Bottom: Direct Channels (GitHub, LinkedIn, Email, Location) */}
      <aside className="space-y-4">
        <div className="surface-card overflow-hidden rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#F3F6FC]">
            {dict.contact.channels.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
            {dict.contact.channels.subtitle}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {/* GitHub */}
            {hasGithub ? (
              <a
                href={profile.githubUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center justify-between gap-2.5 overflow-hidden rounded-2xl border border-[#38BDF8]/18 bg-[#090D16]/78 p-3.5 transition-colors hover:border-[#3B82F6]/65 sm:p-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#131B2E] text-[#38BDF8]">
                    <GithubIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#F3F6FC]">
                      {dict.contact.channels.github}
                    </p>
                    <p className="font-mono-tech mt-0.5 text-[11px] leading-snug break-all text-[#94A3B8]">
                      {profile.githubUrl!.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3B82F6]" />
              </a>
            ) : (
              <div className="flex min-w-0 items-center justify-between gap-2.5 overflow-hidden rounded-2xl border border-[#38BDF8]/12 bg-[#090D16]/60 p-3.5 opacity-75 sm:p-4">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#94A3B8]/20 bg-[#131B2E] text-[#94A3B8]">
                    <GithubIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#F3F6FC]">
                      {dict.contact.channels.github}
                    </p>
                    <p className="font-mono-tech mt-0.5 text-[11px] leading-snug break-words text-[#94A3B8]">
                      {dict.contact.channels.notConfigured}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* LinkedIn */}
            {hasLinkedin ? (
              <a
                href={profile.linkedinUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center justify-between gap-2.5 overflow-hidden rounded-2xl border border-[#38BDF8]/18 bg-[#090D16]/78 p-3.5 transition-colors hover:border-[#3B82F6]/65 sm:p-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#131B2E] text-[#38BDF8]">
                    <LinkedinIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#F3F6FC]">
                      {dict.contact.channels.linkedin}
                    </p>
                    <p className="font-mono-tech mt-0.5 text-[11px] leading-snug break-all text-[#94A3B8]">
                      {profile.linkedinUrl!.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3B82F6]" />
              </a>
            ) : (
              <div className="flex min-w-0 items-center justify-between gap-2.5 overflow-hidden rounded-2xl border border-[#38BDF8]/12 bg-[#090D16]/60 p-3.5 opacity-75 sm:p-4">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#94A3B8]/20 bg-[#131B2E] text-[#94A3B8]">
                    <LinkedinIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#F3F6FC]">
                      {dict.contact.channels.linkedin}
                    </p>
                    <p className="font-mono-tech mt-0.5 text-[11px] leading-snug break-words text-[#94A3B8]">
                      {dict.contact.channels.notConfigured}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Email */}
            {hasEmail ? (
              <a
                href={`mailto:${profile.email}`}
                className="group flex min-w-0 items-center justify-between gap-2.5 overflow-hidden rounded-2xl border border-[#38BDF8]/18 bg-[#090D16]/78 p-3.5 transition-colors hover:border-[#3B82F6]/65 sm:p-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#131B2E] text-[#38BDF8]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#F3F6FC]">
                      {dict.contact.channels.email}
                    </p>
                    <p className="font-mono-tech mt-0.5 text-[11px] leading-snug break-all text-[#94A3B8]">
                      {profile.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3B82F6]" />
              </a>
            ) : (
              <div className="flex min-w-0 items-center justify-between gap-2.5 overflow-hidden rounded-2xl border border-[#38BDF8]/12 bg-[#090D16]/60 p-3.5 opacity-75 sm:p-4">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#94A3B8]/20 bg-[#131B2E] text-[#94A3B8]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#F3F6FC]">
                      {dict.contact.channels.email}
                    </p>
                    <p className="font-mono-tech mt-0.5 text-[11px] leading-snug break-words text-[#94A3B8]">
                      {dict.contact.channels.notConfigured}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Location */}
            <div className="flex min-w-0 items-center justify-between gap-2.5 overflow-hidden rounded-2xl border border-[#38BDF8]/16 bg-[#090D16]/72 p-3.5 sm:p-4">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#131B2E] text-[#38BDF8]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#F3F6FC]">
                    {dict.about.profileCard.locationLabel}
                  </p>
                  <p className="font-mono-tech mt-0.5 text-[11px] leading-snug break-words text-[#94A3B8]">
                    {pickLocale(profile.location, locale)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
