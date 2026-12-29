import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale } from "@/i18n/config";
import { buildPageMetadata } from "@/lib/metadata";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ShowcaseSection } from "@/components/layout/ShowcaseSection";
import { ContactForm } from "@/components/contact/ContactForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildPageMetadata(locale, "contact", "contact");
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-24 lg:px-8">
      <ShowcaseSection
        sectionId="contact-main"
        side="right"
        locale={locale}
        initialVisible
      >
        <SectionHeader
          eyebrow={dict.contact.eyebrow}
          title={dict.contact.title}
          subtitle={dict.contact.description}
        />

        <Suspense
          fallback={
            <div className="mt-14 h-96 animate-pulse rounded-3xl border border-[#B8CDE0]/16 bg-[#182438]" />
          }
        >
          <ContactForm locale={locale} dict={dict} />
        </Suspense>
      </ShowcaseSection>
    </div>
  );
}
