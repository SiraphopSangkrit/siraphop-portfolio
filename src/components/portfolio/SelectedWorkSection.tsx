import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { ProjectRecord } from "@/lib/db/schema";
import { UI_COPY, pickLocalized, type Locale } from "@/lib/i18n";
import { GitHubIcon } from "@/components/icons/BrandIcons";

interface SelectedWorkSectionProps {
  projects: ProjectRecord[];
  locale: Locale;
}

function ProjectVisualPlate({
  title,
  coverImageUrl,
  technologies,
}: {
  title: string;
  coverImageUrl: string;
  technologies: string[];
}) {
  if (coverImageUrl) {
    return (
      <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverImageUrl}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  // Architectural wireframe preview plate when a project has no cover photo yet
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
        </div>
        <span className="font-mono text-[11px] text-[var(--fg-muted)]">
          CASE STUDY
        </span>
      </div>

      <div className="my-auto py-4">
        <p className="line-clamp-2 text-lg font-medium text-[var(--fg-primary)]">
          {title}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3">
        {technologies.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[11px] text-[var(--fg-secondary)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SelectedWorkSection({
  projects,
  locale,
}: SelectedWorkSectionProps) {
  const t = UI_COPY[locale].work;

  return (
    <section id="work" className="scroll-mt-16 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-[1160px] border-x border-[var(--border-subtle)]">
        <div className="border-b border-[var(--border-subtle)] px-5 py-12 sm:px-8 sm:py-16">
          <h2 className="text-balance text-2xl font-medium text-[var(--fg-primary)] sm:text-3xl">
            {t.heading}
          </h2>
          <p className="mt-3 max-w-[66ch] text-base text-[var(--fg-secondary)]">
            {t.description}
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="px-5 py-16 text-center text-sm text-[var(--fg-muted)] sm:px-8">
            {t.empty}
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)]">
            {projects.map((project) => {
              const title = pickLocalized(project.titleTh, project.titleEn, locale);
              const summary = pickLocalized(
                project.summaryTh,
                project.summaryEn,
                locale
              );
              const role = pickLocalized(project.roleTh, project.roleEn, locale);

              return (
                <article
                  key={project.id}
                  className="group grid grid-cols-1 gap-8 px-5 py-10 transition-colors hover:bg-[var(--bg-surface)]/70 sm:px-8 sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-10"
                >
                  <div className="lg:col-span-6">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block focus-visible:rounded-md"
                    >
                      <ProjectVisualPlate
                        title={title}
                        coverImageUrl={project.coverImageUrl}
                        technologies={project.technologies}
                      />
                    </Link>
                  </div>

                  <div className="flex flex-col justify-between lg:col-span-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[var(--fg-muted)] tabular-nums">
                        <span>{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role}</span>
                      </div>

                      <h3 className="mt-3 text-xl font-medium text-[var(--fg-primary)] sm:text-2xl">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="transition-colors hover:text-[var(--accent-cobalt)]"
                        >
                          {title}
                        </Link>
                      </h3>

                      <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                        {summary}
                      </p>

                      {project.technologies.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <li
                              key={tech}
                              className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--fg-secondary)]"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-5">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-primary)] transition-colors hover:text-[var(--accent-cobalt)]"
                      >
                        <span>{t.readCaseStudy}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>{t.liveDemo}</span>
                        </a>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          <span>{t.sourceCode}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
