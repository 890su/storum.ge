import { localePaths, type Locale } from "./locales";

export const inquiryLabels = {
  "personal-storage": "Personal belongings storage",
  "oversized-storage": "Oversized cargo storage",
  "regular-inventory-storage": "Regular inventory storage",
  "temporary-inventory-storage": "Seasonal or one-off inventory storage",
} as const;

export type StorageInquiry = keyof typeof inquiryLabels;

export const inventoryServices = ["regular-inventory-storage", "temporary-inventory-storage"] as const;
export type InventoryService = (typeof inventoryServices)[number];

export function inventoryPaths(service: InventoryService): Record<Locale, string> {
  return {
    ka: `${localePaths.ka}${service}/`,
    en: `${localePaths.en}${service}/`,
    ru: `${localePaths.ru}${service}/`,
  };
}
