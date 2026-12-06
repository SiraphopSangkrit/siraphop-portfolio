import type { SiteSettingsRecord } from "@/lib/db/schema";
import { UI_COPY, pickLocalized, type Locale } from "@/lib/i18n";

interface AboutSectionProps {
  settings: SiteSettingsRecord;
  locale: Locale;
}

export function AboutSection({ settings, locale }: AboutSectionProps) {
  const t = UI_COPY[locale].about;
  const story = pickLocalized(settings.aboutStoryTh, settings.aboutStoryEn, locale);
  const principles = settings.principlesJson ?? [];

  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-[1160px] border-x border-[var(--border-subtle)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="px-5 py-14 sm:px-8 sm:py-16 lg:col-span-6 lg:border-r lg:border-[var(--border-subtle)]">
            <h2 className="text-balance text-2xl font-medium text-[var(--fg-primary)] sm:text-3xl">
              {t.heading}
            </h2>
            <p className="mt-6 max-w-[64ch] whitespace-pre-line text-base leading-relaxed text-[var(--fg-secondary)]">
              {story}
            </p>
          </div>

          <div className="border-t border-[var(--border-subtle)] lg:col-span-6 lg:border-t-0">
            <div className="divide-y divide-[var(--border-subtle)]">
              {principles.map((item, idx) => (
                <div key={idx} className="px-5 py-7 sm:px-8">
                  <h3 className="text-base font-medium text-[var(--fg-primary)]">
                    {pickLocalized(item.titleTh, item.titleEn, locale)}
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {pickLocalized(item.bodyTh, item.bodyEn, locale)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
