import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/i18n/config";
import { profile } from "@/content/profile";
import { getSiteUrl, isConfiguredUrl } from "@/lib/utils";

type PageKey = keyof ReturnType<typeof getDictionary>["meta"]["pages"];

export function buildPageMetadata(
  locale: Locale,
  pageKey: PageKey,
  pathSuffix = "",
): Metadata {
  const dict = getDictionary(locale);
  const pageMeta = dict.meta.pages[pageKey];
  const siteUrl = getSiteUrl();
  const normalizedPath = pathSuffix ? `/${pathSuffix.replace(/^\/+/, "")}` : "";
  const canonical = `${siteUrl}/${locale}${normalizedPath}`;

  return {
    title: pageMeta.title,
    description: pageMeta.description,
    alternates: {
      canonical,
      languages: {
        en: `${siteUrl}/en${normalizedPath}`,
        id: `${siteUrl}/id${normalizedPath}`,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      url: canonical,
      siteName: dict.meta.siteTitle,
      title: pageMeta.title,
      description: pageMeta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: pageMeta.title,
      description: pageMeta.description,
    },
  };
}

export function buildPersonJsonLd(locale: Locale) {
  const siteUrl = getSiteUrl();
  const sameAs: string[] = [];
  if (isConfiguredUrl(profile.githubUrl)) {
    sameAs.push(profile.githubUrl);
  }
  if (isConfiguredUrl(profile.linkedinUrl)) {
    sameAs.push(profile.linkedinUrl);
  }

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    alternateName: profile.displayName,
    url: `${siteUrl}/${locale}`,
    description: profile.positioning[locale],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Telkom University",
    },
    homeLocation: {
      "@type": "Place",
      name: profile.location[locale],
    },
    knowsAbout: [
      "Software Development",
      "TypeScript",
      "Node.js",
      "Golang",
      "C++",
      "Python",
      "SQL",
      "Data Analytics",
      "VS Code Extensions",
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}
