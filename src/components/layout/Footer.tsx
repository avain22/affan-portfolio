import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/content/profile";
import { pickLocale, type Dictionary, type Locale } from "@/i18n/config";
import { isConfiguredUrl, isConfiguredValue } from "@/lib/utils";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const year = new Date().getFullYear();

  const navLinks = [
    { label: dict.nav.home, href: `/${locale}` },
    { label: dict.nav.about, href: `/${locale}/about` },
    { label: dict.nav.projects, href: `/${locale}/projects` },
    { label: dict.nav.skills, href: `/${locale}/skills` },
    { label: dict.nav.experience, href: `/${locale}/experience` },
    { label: dict.nav.journey, href: `/${locale}/journey` },
    { label: dict.nav.contact, href: `/${locale}/contact` },
  ];

  const hasGithub = isConfiguredUrl(profile.githubUrl);
  const hasLinkedin = isConfiguredUrl(profile.linkedinUrl);
  const hasEmail = isConfiguredValue(profile.email);

  return (
    <footer className="border-t border-[#B8CDE0]/14 bg-[#101929]">
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-24 lg:px-8 lg:pb-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link
              href={`/${locale}`}
              className="font-display inline-flex items-center gap-0.5 text-xl font-bold tracking-[0.14em] text-[#EDF2F7]"
            >
              <span>{profile.displayName}</span>
              <span className="text-[#8FAECA]">.</span>
            </Link>
            <p className="font-mono-tech mt-3 text-xs tracking-[0.16em] text-[#8FAECA] uppercase">
              {pickLocale(profile.tagline, locale)}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#96A8BC]">
              {pickLocale(profile.positioning, locale)}
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-4">
            <h2 className="font-mono-tech text-xs font-medium tracking-[0.18em] text-[#EDF2F7] uppercase">
              {dict.footer.navigation}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#96A8BC] transition-colors hover:text-[#B8CDE0]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect column */}
          <div className="md:col-span-3">
            <h2 className="font-mono-tech text-xs font-medium tracking-[0.18em] text-[#EDF2F7] uppercase">
              {dict.footer.connect}
            </h2>
            <div className="mt-4 flex flex-col gap-2.5 text-sm">
              {hasGithub ? (
                <a
                  href={profile.githubUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#96A8BC] transition-colors hover:text-[#EDF2F7]"
                >
                  <GithubIcon className="h-4 w-4 text-[#8FAECA]" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex items-center gap-2.5 text-[#96A8BC] transition-colors hover:text-[#EDF2F7]"
                >
                  <GithubIcon className="h-4 w-4 text-[#96A8BC]/70" aria-hidden="true" />
                  <span>GitHub</span>
                </Link>
              )}

              {hasLinkedin ? (
                <a
                  href={profile.linkedinUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#96A8BC] transition-colors hover:text-[#EDF2F7]"
                >
                  <LinkedinIcon className="h-4 w-4 text-[#8FAECA]" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex items-center gap-2.5 text-[#96A8BC] transition-colors hover:text-[#EDF2F7]"
                >
                  <LinkedinIcon className="h-4 w-4 text-[#96A8BC]/70" aria-hidden="true" />
                  <span>LinkedIn</span>
                </Link>
              )}

              {hasEmail ? (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 text-[#96A8BC] transition-colors hover:text-[#EDF2F7]"
                >
                  <Mail className="h-4 w-4 text-[#8FAECA]" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
              ) : (
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex items-center gap-2.5 text-[#96A8BC] transition-colors hover:text-[#EDF2F7]"
                >
                  <Mail className="h-4 w-4 text-[#8FAECA]" aria-hidden="true" />
                  <span>{dict.nav.contact}</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#B8CDE0]/14 pt-6 text-xs text-[#96A8BC] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.displayName}. {dict.footer.rights}
          </p>
          <p className="font-mono-tech text-[11px] tracking-wide text-[#96A8BC]/80">
            {dict.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
