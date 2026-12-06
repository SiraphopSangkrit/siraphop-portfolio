import { asc, desc, eq } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import {
  siteSettings,
  projects,
  experiences,
  skills,
  contactMessages,
  type SiteSettingsRecord,
  type ProjectRecord,
  type ExperienceRecord,
  type SkillRecord,
  type ContactMessageRecord,
} from "@/lib/db/schema";
import {
  FALLBACK_SITE_SETTINGS,
  FALLBACK_PROJECTS,
  FALLBACK_EXPERIENCES,
  FALLBACK_SKILLS,
} from "./fallback";

export async function getSiteSettings(): Promise<{
  data: SiteSettingsRecord;
  isFallback: boolean;
}> {
  if (!(await isDatabaseConfigured())) {
    return { data: FALLBACK_SITE_SETTINGS, isFallback: true };
  }

  try {
    const db = await getDb();
    const rows = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.id, "default"))
      .limit(1);

    if (rows[0]) {
      return { data: rows[0], isFallback: false };
    }
    return { data: FALLBACK_SITE_SETTINGS, isFallback: true };
  } catch (error) {
    console.error("Failed to fetch site settings from PostgreSQL:", error);
    return { data: FALLBACK_SITE_SETTINGS, isFallback: true };
  }
}

export async function getPublishedProjects(): Promise<{
  data: ProjectRecord[];
  isFallback: boolean;
}> {
  if (!(await isDatabaseConfigured())) {
    return { data: FALLBACK_PROJECTS, isFallback: true };
  }

  try {
    const db = await getDb();
    const rows = await db
      .select()
      .from(projects)
      .where(eq(projects.published, true))
      .orderBy(desc(projects.featured), asc(projects.sortOrder), desc(projects.createdAt));

    return { data: rows, isFallback: false };
  } catch (error) {
    console.error("Failed to fetch projects from PostgreSQL:", error);
    return { data: FALLBACK_PROJECTS, isFallback: true };
  }
}

export async function getAllProjectsAdmin(): Promise<ProjectRecord[]> {
  const db = await getDb();
  return db
    .select()
    .from(projects)
    .orderBy(asc(projects.sortOrder), desc(projects.createdAt));
}

export async function getProjectBySlug(slug: string): Promise<{
  data: ProjectRecord | null;
  isFallback: boolean;
}> {
  if (!(await isDatabaseConfigured())) {
    const found = FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;
    return { data: found, isFallback: true };
  }

  try {
    const db = await getDb();
    const rows = await db
      .select()
      .from(projects)
      .where(eq(projects.slug, slug))
      .limit(1);

    const record = rows[0];
    if (!record || !record.published) {
      return { data: null, isFallback: false };
    }
    return { data: record, isFallback: false };
  } catch (error) {
    console.error("Failed to fetch project by slug from PostgreSQL:", error);
    const found = FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;
    return { data: found, isFallback: true };
  }
}

export async function getPublishedExperiences(): Promise<{
  data: ExperienceRecord[];
  isFallback: boolean;
}> {
  if (!(await isDatabaseConfigured())) {
    return { data: FALLBACK_EXPERIENCES, isFallback: true };
  }

  try {
    const db = await getDb();
    const rows = await db
      .select()
      .from(experiences)
      .where(eq(experiences.published, true))
      .orderBy(asc(experiences.sortOrder), desc(experiences.startDate));

    return { data: rows, isFallback: false };
  } catch (error) {
    console.error("Failed to fetch experiences from PostgreSQL:", error);
    return { data: FALLBACK_EXPERIENCES, isFallback: true };
  }
}

export async function getAllExperiencesAdmin(): Promise<ExperienceRecord[]> {
  const db = await getDb();
  return db
    .select()
    .from(experiences)
    .orderBy(asc(experiences.sortOrder), desc(experiences.startDate));
}

export async function getSkills(): Promise<{
  data: SkillRecord[];
  isFallback: boolean;
}> {
  if (!(await isDatabaseConfigured())) {
    return { data: FALLBACK_SKILLS, isFallback: true };
  }

  try {
    const db = await getDb();
    const rows = await db
      .select()
      .from(skills)
      .orderBy(asc(skills.category), asc(skills.sortOrder), asc(skills.name));

    return { data: rows, isFallback: false };
  } catch (error) {
    console.error("Failed to fetch skills from PostgreSQL:", error);
    return { data: FALLBACK_SKILLS, isFallback: true };
  }
}

export async function getContactMessagesAdmin(): Promise<ContactMessageRecord[]> {
  const db = await getDb();
  return db
    .select()
    .from(contactMessages)
    .orderBy(desc(contactMessages.createdAt));
}

export async function getUnreadMessagesCount(): Promise<number> {
  if (!(await isDatabaseConfigured())) return 0;
  try {
    const db = await getDb();
    const rows = await db
      .select({ id: contactMessages.id })
      .from(contactMessages)
      .where(eq(contactMessages.status, "unread"));
    return rows.length;
  } catch {
    return 0;
  }
}
