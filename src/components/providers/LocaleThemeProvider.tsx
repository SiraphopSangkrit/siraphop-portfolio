"use client";

import { createContext, useContext, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Locale, ThemeMode } from "@/lib/i18n";

interface LocaleThemeContextValue {
  locale: Locale;
  theme: ThemeMode;
  setLocale: (next: Locale) => void;
  toggleTheme: () => void;
  isPending: boolean;
}

const LocaleThemeContext = createContext<LocaleThemeContextValue | null>(null);

export function LocaleThemeProvider({
  initialLocale,
  initialTheme,
  children,
}: {
  initialLocale: Locale;
  initialTheme: ThemeMode;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [theme, setThemeState] = useState<ThemeMode>(initialTheme);
  const [isPending, startTransition] = useTransition();

  const setLocale = (next: Locale) => {
    if (next === locale) return;
    setLocaleState(next);
    document.cookie = `portfolio_locale=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = next;
    startTransition(() => {
      router.refresh();
    });
  };

  const toggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    setThemeState(next);
    document.cookie = `portfolio_theme=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  return (
    <LocaleThemeContext.Provider
      value={{ locale, theme, setLocale, toggleTheme, isPending }}
    >
      {children}
    </LocaleThemeContext.Provider>
  );
}

export function useLocaleTheme() {
  const ctx = useContext(LocaleThemeContext);
  if (!ctx) {
    throw new Error("useLocaleTheme must be used inside LocaleThemeProvider");
  }
  return ctx;
}
