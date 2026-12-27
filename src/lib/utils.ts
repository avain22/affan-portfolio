import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, "");
  }
  return "http://localhost:3000";
}

export function isConfiguredUrl(value: string | null | undefined): value is string {
  return Boolean(value && value.trim().length > 0 && /^https?:\/\//i.test(value.trim()));
}

export function isConfiguredValue(value: string | null | undefined): value is string {
  return Boolean(value && value.trim().length > 0);
}
