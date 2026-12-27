import type { Locale } from "@/i18n/config";

export function persistLocalePreference(locale: Locale): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("affan-locale", locale);
    const cookieTarget = document;
    cookieTarget.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore storage errors in restricted environments
  }
}
