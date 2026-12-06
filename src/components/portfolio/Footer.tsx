import Link from "next/link";
import { Lock } from "lucide-react";
import { UI_COPY, pickLocalized, type Locale } from "@/lib/i18n";

interface FooterProps {
  ownerNameTh: string;
  ownerNameEn: string;
  locale: Locale;
}

export function Footer({ ownerNameTh, ownerNameEn, locale }: FooterProps) {
  const t = UI_COPY[locale].footer;
  const ownerName = pickLocalized(ownerNameTh, ownerNameEn, locale);

  return (
    <footer className="bg-[var(--bg-canvas)]">
      <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 border-x border-[var(--border-subtle)] px-5 py-8 text-xs text-[var(--fg-muted)] sm:flex-row sm:items-center sm:px-8">
        <p className="tabular-nums">
          © {new Date().getFullYear()} {ownerName}. {t.rights}
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <span className="font-mono text-[11px]">
            Next.js · PostgreSQL · Cloudflare
          </span>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
          >
            <Lock className="h-3 w-3" />
            <span>{t.ownerPortal}</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
