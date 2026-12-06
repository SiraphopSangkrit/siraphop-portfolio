import Link from "next/link";
import { ArrowDownRight, FileText, Mail } from "lucide-react";
import type { SiteSettingsRecord } from "@/lib/db/schema";
import { UI_COPY, pickLocalized, type Locale } from "@/lib/i18n";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";

interface HeroSectionProps {
  settings: SiteSettingsRecord;
  locale: Locale;
  isFallback: boolean;
}

export function HeroSection({ settings, locale, isFallback }: HeroSectionProps) {
  const t = UI_COPY[locale].hero;
  const ownerName = pickLocalized(settings.ownerNameTh, settings.ownerNameEn, locale);
  const roleTitle = pickLocalized(settings.roleTitleTh, settings.roleTitleEn, locale);
  const headline = pickLocalized(settings.heroHeadlineTh, settings.heroHeadlineEn, locale);
  const subheadline = pickLocalized(
    settings.heroSubheadlineTh,
    settings.heroSubheadlineEn,
    locale
  );
  const availability = pickLocalized(
    settings.availabilityLabelTh,
    settings.availabilityLabelEn,
    locale
  );
  const location = pickLocalized(settings.locationTh, settings.locationEn, locale);

  return (
    <section className="border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-[1160px] border-x border-[var(--border-subtle)]">
        {isFallback && (
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-2 text-xs text-[var(--fg-secondary)] sm:px-8">
            {t.sampleBanner}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left 8 columns: Editorial Positioning */}
          <div className="flex flex-col justify-between px-5 py-14 sm:px-8 sm:py-20 lg:col-span-8 lg:border-r lg:border-[var(--border-subtle)]">
            <div>
              {settings.availableForWork && (
                <div className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--fg-secondary)]">
                  <span
                    className="h-2 w-2 rounded-full bg-[var(--status-emerald)]"
                    aria-hidden="true"
                  />
                  <span>{availability}</span>
                </div>
              )}

              <h1 className="max-w-[22ch] text-balance text-3xl font-medium leading-[1.15] tracking-[-0.01em] text-[var(--fg-primary)] sm:text-5xl sm:leading-[1.12]">
                {headline}
              </h1>

              <p className="mt-6 max-w-[64ch] text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
                {subheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="#work"
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-[var(--accent-cobalt)] px-5 text-sm font-medium text-[var(--accent-cobalt-fg)] transition-colors hover:bg-[var(--accent-cobalt-hover)]"
                >
                  <span>{t.viewWork}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </Link>

                {settings.resumeUrl ? (
                  <a
                    href={settings.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--fg-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <FileText className="h-4 w-4 text-[var(--fg-secondary)]" />
                    <span>{t.downloadResume}</span>
                  </a>
                ) : (
                  <Link
                    href="#contact"
                    className="inline-flex h-11 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--fg-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <Mail className="h-4 w-4 text-[var(--fg-secondary)]" />
                    <span>{t.contactMe}</span>
                  </Link>
                )}
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-[var(--border-subtle)] pt-6 text-sm text-[var(--fg-secondary)]">
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--fg-primary)]"
              >
                <Mail className="h-4 w-4 text-[var(--fg-muted)]" />
                <span className="font-mono text-xs">{settings.email}</span>
              </a>
              {settings.githubUrl && (
                <a
                  href={settings.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--fg-primary)]"
                >
                  <GitHubIcon className="h-4 w-4 text-[var(--fg-muted)]" />
                  <span>GitHub</span>
                </a>
              )}
              {settings.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--fg-primary)]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[var(--fg-muted)]" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>

          {/* Right 4 columns: Portrait & Technical Spec Plate */}
          <div className="flex flex-col justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:col-span-4 lg:border-t-0">
            <div className="p-5 sm:p-6">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={settings.avatarUrl || "/96740d03-eb0b-415e-88fd-b8f2bc4f2091.jpg"}
                  alt={ownerName}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <dl className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] text-xs">
              <div className="flex items-center justify-between px-5 py-3 sm:px-6">
                <dt className="font-mono text-[var(--fg-muted)]">
                  {t.roleLabel}
                </dt>
                <dd className="font-medium text-[var(--fg-primary)]">{roleTitle}</dd>
              </div>
              <div className="flex items-center justify-between px-5 py-3 sm:px-6">
                <dt className="font-mono text-[var(--fg-muted)]">
                  {t.locationLabel}
                </dt>
                <dd className="text-[var(--fg-secondary)]">{location}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-3 sm:px-6">
                <dt className="font-mono text-[var(--fg-muted)]">
                  {t.focusLabel}
                </dt>
                <dd className="text-right font-mono text-[11px] text-[var(--fg-secondary)]">
                  {t.focusValue}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
