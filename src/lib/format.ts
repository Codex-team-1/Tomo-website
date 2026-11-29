import type { LocaleCode } from "@/i18n";

/**
 * Format a price in Algerian Dinars using Western digits (0-9) in all locales.
 * Example: "1 200 DA" (FR/EN) or "1 200 ج.د" (AR).
 */
export function formatPriceDA(amount: number, locale: LocaleCode): string {
  const formattedNumber = new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/\u202f|\u00a0/g, " ");

  if (locale === "ar") {
    return `${formattedNumber} ج.د`;
  }
  return `${formattedNumber} DA`;
}
