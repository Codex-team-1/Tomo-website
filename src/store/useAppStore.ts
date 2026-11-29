import { create } from "zustand";
import i18n, { type LocaleCode } from "@/i18n";
import { readStorageItem, writeStorageItem } from "@/lib/storage";

export type ThemeMode = "light" | "dark";

interface AppState {
  locale: LocaleCode;
  theme: ThemeMode;
  setLocale: (locale: LocaleCode) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

const THEME_STORAGE_KEY = "tomo-theme";

function getInitialTheme(): ThemeMode {
  const saved = readStorageItem(THEME_STORAGE_KEY);
  if (saved === "dark" || saved === "light") return saved;
  return "light";
}

function applyDocumentTheme(theme: ThemeMode): void {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", theme === "dark");
  writeStorageItem(THEME_STORAGE_KEY, theme);
}

const initialTheme = getInitialTheme();
applyDocumentTheme(initialTheme);

export const useAppStore = create<AppState>((set, get) => ({
  locale: (i18n.language as LocaleCode) || "fr",
  theme: initialTheme,
  setLocale: (locale) => {
    void i18n.changeLanguage(locale);
    set({ locale });
  },
  setTheme: (theme) => {
    applyDocumentTheme(theme);
    set({ theme });
  },
  toggleTheme: () => {
    const next: ThemeMode = get().theme === "light" ? "dark" : "light";
    applyDocumentTheme(next);
    set({ theme: next });
  },
}));
