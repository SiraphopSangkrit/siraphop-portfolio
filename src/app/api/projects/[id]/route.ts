import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { requireAdminSession } from "@/lib/auth-guard";

const ProjectUpdateSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .optional(),
  titleTh: z.string().trim().min(1).optional(),
  titleEn: z.string().trim().optional(),
  summaryTh: z.string().trim().min(1).optional(),
  summaryEn: z.string().trim().optional(),
  contentTh: z.string().optional(),
  contentEn: z.string().optional(),
  roleTh: z.string().trim().optional(),
  roleEn: z.string().trim().optional(),
  year: z.string().trim().optional(),
  coverImageUrl: z.string().trim().optional(),
  galleryUrls: z.array(z.string().trim()).optional(),
  demoUrl: z.string().trim().optional(),
  repoUrl: z.string().trim().optional(),
  technologies: z.array(z.string().trim()).optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const db = await getDb();
  const [found] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);

  if (!found) {
    return NextResponse.json({ success: false, error: "Project not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: found });
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = ProjectUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid update payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const db = await getDb();
    const [updated] = await db
      .update(projects)
      .set({
        ...parsed.data,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json({ success: false, error: "Project not found" }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath(`/projects/${updated.slug}`);

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("PUT /api/projects/[id] error:", error);
    return NextResponse.json({ success: false, error: "Failed to update project" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const db = await getDb();
    const [deleted] = await db
      .delete(projects)
      .where(eq(projects.id, id))
      .returning();

    if (!deleted) {
      return NextResponse.json({ success: false, error: "Project not found" }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath(`/projects/${deleted.slug}`);

    return NextResponse.json({ success: true, data: deleted });
  } catch (error) {
    console.error("DELETE /api/projects/[id] error:", error);
    return NextResponse.json({ success: false, error: "Failed to delete project" }, { status: 500 });
  }
}
