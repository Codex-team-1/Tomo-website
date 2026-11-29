import type { LocaleCode } from "@/i18n";

export interface OpeningHoursRow {
  id: "monThu" | "fri" | "satSun" | "ramadan";
  hours: string;
}

/**
 * Tomo (Hydra, Algiers) site metadata.
 * Location & Maps link come from the verified Google Maps listing;
 * opening hours and menu prices remain illustrative demo placeholders.
 */
export const SITE_INFO = {
  brandName: "Tomo",
  tagline: "Coffee Brunch Bakery",
  instagramHandle: "@tomo_coffee_brunch_bakery",
  instagramUrl: "https://www.instagram.com/tomo_coffee_brunch_bakery",
  phoneDisplay: "0555 01 83 56",
  phoneHref: "tel:+213555018356",
  whatsappDigits: "213555018356",
  directionsUrl:
    "https://www.google.com/maps/place/TOMO+Coffee+Brunch+%26+Bakery/@36.7472143,3.0287484,15z/data=!4m15!1m8!3m7!1s0x128fb31ba6d472b3:0xf62c2c79d845fe6!2sTOMO+Coffee+Brunch+%26+Bakery!8m2!3d36.7472143!4d3.0390481!10e5!16s%2Fg%2F11yd5kpxk6!3m5!1s0x128fb31ba6d472b3:0xf62c2c79d845fe6!8m2!3d36.7472143!4d3.0390481!16s%2Fg%2F11yd5kpxk6?hl=fr",
  address: {
    fr: "18 Rue de Savoie, Hydra 16000, Alger",
    ar: "18 شارع سافوا، حيدرة 16000، الجزائر",
    en: "18 Rue de Savoie, Hydra 16000, Algiers",
  },
  parkingNote: {
    fr: "Stationnement : Rue de Savoie (selon disponibilité)",
    ar: "موقف السيارات: شارع سافوا (حسب التوفّر)",
    en: "Parking: Rue de Savoie (street availability)",
  },
  hours: [
    { id: "monThu", hours: "08:30 – 21:30" },
    { id: "fri", hours: "14:30 – 22:30" },
    { id: "satSun", hours: "09:00 – 22:30" },
    { id: "ramadan", hours: "20:00 – 01:30" },
  ] satisfies OpeningHoursRow[],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_INFO.whatsappDigits}?text=${encoded}`;
}

export function getDefaultWhatsAppGreeting(locale: LocaleCode): string {
  switch (locale) {
    case "ar":
      return "مرحباً Tomo، أود الاستفسار عن المقهى والقائمة.";
    case "en":
      return "Hello Tomo, I would like to ask about the café and menu.";
    case "fr":
    default:
      return "Bonjour Tomo, je souhaite vous contacter à propos du café et de la carte.";
  }
}
