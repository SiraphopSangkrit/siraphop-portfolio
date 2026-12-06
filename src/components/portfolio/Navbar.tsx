"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useLocaleTheme } from "@/components/providers/LocaleThemeProvider";
import { UI_COPY, pickLocalized } from "@/lib/i18n";

interface NavbarProps {
  ownerNameTh: string;
  ownerNameEn: string;
  roleTitleTh: string;
  roleTitleEn: string;
}

export function Navbar({
  ownerNameTh,
  ownerNameEn,
  roleTitleTh,
  roleTitleEn,
}: NavbarProps) {
  const { locale, theme, setLocale, toggleTheme } = useLocaleTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[locale].nav;

  const ownerName = pickLocalized(ownerNameTh, ownerNameEn, locale);
  const roleTitle = pickLocalized(roleTitleTh, roleTitleEn, locale);

  const navItems = [
    { href: "/#work", label: t.work },
    { href: "/#experience", label: t.experience },
    { href: "/#stack", label: t.stack },
    { href: "/#about", label: t.about },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between border-x border-[var(--border-subtle)] px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-baseline gap-3 text-[var(--fg-primary)] transition-opacity hover:opacity-85"
        >
          <span className="text-[15px] font-medium">
            {ownerName}
          </span>
          <span className="hidden font-mono text-xs text-[var(--fg-muted)] sm:inline">
            / {roleTitle}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Language Switcher TH / EN */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex h-8 items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-xs font-medium"
          >
            <button
              type="button"
              onClick={() => setLocale("th")}
              className={`rounded px-2 py-1 transition-colors ${
                locale === "th"
                  ? "bg-[var(--bg-subtle)] text-[var(--fg-primary)]"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
              }`}
              aria-pressed={locale === "th"}
            >
              TH
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded px-2 py-1 transition-colors ${
                locale === "en"
                  ? "bg-[var(--bg-subtle)] text-[var(--fg-primary)]"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
              }`}
              aria-pressed={locale === "en"}
            >
              EN
            </button>
          </div>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Primary Contact CTA */}
          <Link
            href="/#contact"
            className="hidden h-8 items-center rounded-md bg-[var(--accent-cobalt)] px-4 text-xs font-medium text-[var(--accent-cobalt-fg)] transition-colors hover:bg-[var(--accent-cobalt-hover)] sm:inline-flex"
          >
            {t.contact}
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] md:hidden">
          <nav className="mx-auto flex max-w-[1160px] flex-col gap-1 border-x border-[var(--border-subtle)] px-5 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex h-10 items-center justify-center rounded-md bg-[var(--accent-cobalt)] px-4 text-sm font-medium text-[var(--accent-cobalt-fg)]"
            >
              {t.contact}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
