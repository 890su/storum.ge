export const locales = ["ka", "en", "ru"] as const;
export type Locale = (typeof locales)[number];

export const localePaths: Record<Locale, string> = {
  ka: "/",
  en: "/en/",
  ru: "/ru/",
};

export const personalStoragePaths: Record<Locale, string> = {
  ka: "/personal-storage/",
  en: "/en/personal-storage/",
  ru: "/ru/personal-storage/",
};

export function canonicalFor(locale: Locale, paths = localePaths): string {
  return new URL(paths[locale], "https://storum.ge").toString();
}
