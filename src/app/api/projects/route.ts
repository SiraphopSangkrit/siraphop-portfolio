import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { getAllProjectsAdmin, getPublishedProjects } from "@/lib/data/portfolio";
import { getAdminSession, requireAdminSession } from "@/lib/auth-guard";

const ProjectPayloadSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must use lowercase letters, numbers, and hyphens"),
  titleTh: z.string().trim().min(1),
  titleEn: z.string().trim().default(""),
  summaryTh: z.string().trim().min(1),
  summaryEn: z.string().trim().default(""),
  contentTh: z.string().default(""),
  contentEn: z.string().default(""),
  roleTh: z.string().trim().default("Software Developer"),
  roleEn: z.string().trim().default("Software Developer"),
  year: z.string().trim().default("2026"),
  coverImageUrl: z.string().trim().default(""),
  galleryUrls: z.array(z.string().trim()).default([]),
  demoUrl: z.string().trim().default(""),
  repoUrl: z.string().trim().default(""),
  technologies: z.array(z.string().trim()).default([]),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export async function GET(request: NextRequest) {
  const scope = request.nextUrl.searchParams.get("scope");
  if (scope === "admin") {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
    const data = await getAllProjectsAdmin();
    return NextResponse.json({ success: true, data });
  }

  const result = await getPublishedProjects();
  return NextResponse.json({ success: true, data: result.data, isFallback: result.isFallback });
}

export async function POST(request: NextRequest) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = ProjectPayloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid project payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const db = await getDb();
    const [created] = await db
      .insert(projects)
      .values({
        ...parsed.data,
        updatedAt: new Date(),
      })
      .returning();

    revalidatePath("/");
    revalidatePath(`/projects/${created.slug}`);

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create project (slug may already exist)" },
      { status: 500 }
    );
  }
}
