import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { readStorageItem, writeStorageItem } from "@/lib/storage";
import fr from "./locales/fr.json";
import ar from "./locales/ar.json";
import en from "./locales/en.json";

export type LocaleCode = "fr" | "ar" | "en";

const STORAGE_KEY = "tomo-locale";

export function isSupportedLocale(value: string | null): value is LocaleCode {
  return value === "fr" || value === "ar" || value === "en";
}

export function applyDocumentLocale(locale: LocaleCode): void {
  const dir = locale === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = locale;
  document.documentElement.dir = dir;
}

const savedLocale = readStorageItem(STORAGE_KEY);
const initialLocale: LocaleCode = isSupportedLocale(savedLocale)
  ? savedLocale
  : "fr";

applyDocumentLocale(initialLocale);

void i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: fr },
    ar: { translation: ar },
    en: { translation: en },
  },
  lng: initialLocale,
  fallbackLng: "fr",
  interpolation: {
    escapeValue: false,
  },
});

i18n.on("languageChanged", (lng) => {
  const nextLocale: LocaleCode = isSupportedLocale(lng) ? lng : "fr";
  applyDocumentLocale(nextLocale);
  writeStorageItem(STORAGE_KEY, nextLocale);
});

export default i18n;
