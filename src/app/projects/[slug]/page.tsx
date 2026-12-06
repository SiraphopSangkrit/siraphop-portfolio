import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getProjectBySlug, getSiteSettings } from "@/lib/data/portfolio";
import { parseLocale, pickLocalized, UI_COPY } from "@/lib/i18n";
import { Navbar } from "@/components/portfolio/Navbar";
import { Footer } from "@/components/portfolio/Footer";
import { MarkdownRenderer } from "@/components/portfolio/MarkdownRenderer";
import { GitHubIcon } from "@/components/icons/BrandIcons";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data: project } = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.titleTh} — Siraphop Sangkrit`,
    description: project.summaryTh,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get("portfolio_locale")?.value);

  const [settingsRes, projectRes] = await Promise.all([
    getSiteSettings(),
    getProjectBySlug(slug),
  ]);

  const project = projectRes.data;
  if (!project) {
    notFound();
  }

  const settings = settingsRes.data;
  const t = UI_COPY[locale].work;
  const title = pickLocalized(project.titleTh, project.titleEn, locale);
  const summary = pickLocalized(project.summaryTh, project.summaryEn, locale);
  const role = pickLocalized(project.roleTh, project.roleEn, locale);
  const content = pickLocalized(project.contentTh, project.contentEn, locale);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--fg-primary)]">
      <Navbar
        ownerNameTh={settings.ownerNameTh}
        ownerNameEn={settings.ownerNameEn}
        roleTitleTh={settings.roleTitleTh}
        roleTitleEn={settings.roleTitleEn}
      />

      <main className="border-b border-[var(--border-subtle)]">
        <article className="mx-auto max-w-[1160px] border-x border-[var(--border-subtle)]">
          {/* Header Block */}
          <div className="border-b border-[var(--border-subtle)] px-5 py-12 sm:px-8 sm:py-16">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t.backToWork}</span>
            </Link>

            <h1 className="mt-8 max-w-[26ch] text-balance text-3xl font-medium text-[var(--fg-primary)] sm:text-5xl sm:leading-[1.12]">
              {title}
            </h1>

            <p className="mt-5 max-w-[68ch] text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
              {summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent-cobalt)] px-4 text-sm font-medium text-[var(--accent-cobalt-fg)] transition-colors hover:bg-[var(--accent-cobalt-hover)]"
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
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--fg-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>{t.sourceCode}</span>
                </a>
              )}
            </div>
          </div>

          {/* Spec Bar */}
          <dl className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-5 py-4 sm:px-8">
              <dt className="font-mono text-xs text-[var(--fg-muted)]">
                {t.roleLabel}
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--fg-primary)]">
                {role}
              </dd>
            </div>
            <div className="px-5 py-4 sm:px-8">
              <dt className="font-mono text-xs text-[var(--fg-muted)]">
                {t.yearLabel}
              </dt>
              <dd className="mt-1 font-mono text-sm text-[var(--fg-primary)] tabular-nums">
                {project.year}
              </dd>
            </div>
            <div className="px-5 py-4 sm:px-8">
              <dt className="font-mono text-xs text-[var(--fg-muted)]">
                {t.stackLabel}
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 font-mono text-[11px] text-[var(--fg-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          {/* Cover Image */}
          {project.coverImageUrl && (
            <div className="border-b border-[var(--border-subtle)] p-5 sm:p-8">
              <div className="overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.coverImageUrl}
                  alt={title}
                  className="max-h-[620px] w-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Markdown Case Study Body */}
          {content && (
            <div className="px-5 py-12 sm:px-8 sm:py-16">
              <div className="mx-auto max-w-[74ch]">
                <MarkdownRenderer content={content} />
              </div>
            </div>
          )}

          {/* R2 Image Gallery */}
          {project.galleryUrls.length > 0 && (
            <div className="border-t border-[var(--border-subtle)] px-5 py-12 sm:px-8 sm:py-16">
              <h2 className="text-xl font-medium text-[var(--fg-primary)]">
                {t.galleryHeading}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.galleryUrls.map((url, idx) => (
                  <div
                    key={`${url}-${idx}`}
                    className="overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url}
                      alt={`${title} ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>

      <Footer
        ownerNameTh={settings.ownerNameTh}
        ownerNameEn={settings.ownerNameEn}
        locale={locale}
      />
    </div>
  );
}
