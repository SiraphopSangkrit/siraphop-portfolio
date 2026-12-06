import type { SkillCategory, SkillRecord } from "@/lib/db/schema";
import { UI_COPY, type Locale } from "@/lib/i18n";

interface CapabilitiesSectionProps {
  skills: SkillRecord[];
  locale: Locale;
}

const CATEGORY_ORDER: SkillCategory[] = [
  "frontend",
  "backend",
  "cloud_devops",
  "tools",
];

export function CapabilitiesSection({
  skills,
  locale,
}: CapabilitiesSectionProps) {
  const t = UI_COPY[locale].stack;

  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    label: t.categories[category],
    items: skills.filter((s) => s.category === category),
  }));

  return (
    <section
      id="stack"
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

        <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] sm:grid-cols-2 sm:divide-y-0">
          {grouped.map((group, index) => (
            <div
              key={group.category}
              className={`p-6 sm:p-8 ${
                index % 2 === 0 ? "sm:border-r sm:border-[var(--border-subtle)]" : ""
              } ${index < 2 ? "sm:border-b sm:border-[var(--border-subtle)]" : ""}`}
            >
              <h3 className="font-mono text-xs font-medium text-[var(--fg-muted)]">
                {group.label}
              </h3>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill.id}
                    className={`rounded-md border px-3 py-2 text-sm transition-colors ${
                      skill.featured
                        ? "border-[var(--border-strong)] bg-[var(--bg-surface)] font-medium text-[var(--fg-primary)]"
                        : "border-[var(--border-subtle)] bg-transparent text-[var(--fg-secondary)]"
                    }`}
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
