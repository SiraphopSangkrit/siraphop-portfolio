import type { ExperienceRecord } from "@/lib/db/schema";
import { UI_COPY, pickLocalized, pickLocalizedList, type Locale } from "@/lib/i18n";

interface ExperienceSectionProps {
  experiences: ExperienceRecord[];
  locale: Locale;
}

function formatMonthYear(value: string | null | undefined, locale: Locale): string {
  if (!value) return "";
  const match = /^(\d{4})-(\d{2})/.exec(value);
  if (!match) return value;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const date = new Date(Date.UTC(year, month, 1));
  return new Intl.DateTimeFormat(locale === "th" ? "th-TH" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function ExperienceSection({
  experiences,
  locale,
}: ExperienceSectionProps) {
  const t = UI_COPY[locale].experience;

  return (
    <section
      id="experience"
      className="scroll-mt-16 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-[1160px] border-x border-[var(--border-subtle)]">
        <div className="border-b border-[var(--border-subtle)] px-5 py-12 sm:px-8 sm:py-16">
          <h2 className="text-balance text-2xl font-medium text-[var(--fg-primary)] sm:text-3xl">
            {t.heading}
          </h2>
          <p className="mt-3 max-w-[66ch] text-base text-[var(--fg-secondary)]">
            {t.description}
          </p>
        </div>

        {experiences.length === 0 ? (
          <div className="px-5 py-16 text-center text-sm text-[var(--fg-muted)] sm:px-8">
            {t.empty}
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)]">
            {experiences.map((exp) => {
              const company = pickLocalized(exp.companyTh, exp.companyEn, locale);
              const position = pickLocalized(exp.positionTh, exp.positionEn, locale);
              const location = pickLocalized(exp.locationTh, exp.locationEn, locale);
              const description = pickLocalized(
                exp.descriptionTh,
                exp.descriptionEn,
                locale
              );
              const achievements = pickLocalizedList(
                exp.achievementsTh,
                exp.achievementsEn,
                locale
              );

              const startLabel = formatMonthYear(exp.startDate, locale);
              const endLabel = exp.current
                ? t.present
                : formatMonthYear(exp.endDate, locale);

              return (
                <div
                  key={exp.id}
                  className="grid grid-cols-1 gap-6 px-5 py-10 sm:px-8 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-4">
                    <p className="font-mono text-xs font-medium text-[var(--fg-primary)] tabular-nums">
                      {startLabel} — {endLabel}
                    </p>
                    {location && (
                      <p className="mt-2 text-xs text-[var(--fg-muted)]">
                        {location}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="text-lg font-medium text-[var(--fg-primary)] sm:text-xl">
                      {position}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--accent-cobalt)]">
                      {company}
                    </p>

                    {description && (
                      <p className="mt-4 max-w-[66ch] text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                        {description}
                      </p>
                    )}

                    {achievements.length > 0 && (
                      <ul className="mt-4 space-y-2 text-sm text-[var(--fg-secondary)]">
                        {achievements.map((item, idx) => (
                          <li key={idx} className="flex gap-3">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-strong)]"
                              aria-hidden="true"
                            />
                            <span className="max-w-[64ch]">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {exp.technologies.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--fg-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
