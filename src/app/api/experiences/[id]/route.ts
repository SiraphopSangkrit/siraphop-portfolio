import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { experiences } from "@/lib/db/schema";
import { requireAdminSession } from "@/lib/auth-guard";

const ExperienceUpdateSchema = z.object({
  companyTh: z.string().trim().min(1).optional(),
  companyEn: z.string().trim().optional(),
  positionTh: z.string().trim().min(1).optional(),
  positionEn: z.string().trim().optional(),
  locationTh: z.string().trim().optional(),
  locationEn: z.string().trim().optional(),
  descriptionTh: z.string().trim().optional(),
  descriptionEn: z.string().trim().optional(),
  achievementsTh: z.array(z.string().trim()).optional(),
  achievementsEn: z.array(z.string().trim()).optional(),
  technologies: z.array(z.string().trim()).optional(),
  startDate: z.string().trim().min(4).optional(),
  endDate: z.string().trim().nullable().optional(),
  current: z.boolean().optional(),
  published: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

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
    const parsed = ExperienceUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid update payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const db = await getDb();
    const [updated] = await db
      .update(experiences)
      .set({
        ...parsed.data,
        endDate: parsed.data.current ? null : parsed.data.endDate,
        updatedAt: new Date(),
      })
      .where(eq(experiences.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json({ success: false, error: "Experience not found" }, { status: 404 });
    }

    revalidatePath("/");
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("PUT /api/experiences/[id] error:", error);
    return NextResponse.json({ success: false, error: "Failed to update experience" }, { status: 500 });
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
      .delete(experiences)
      .where(eq(experiences.id, id))
      .returning();

    if (!deleted) {
      return NextResponse.json({ success: false, error: "Experience not found" }, { status: 404 });
    }

    revalidatePath("/");
    return NextResponse.json({ success: true, data: deleted });
  } catch (error) {
    console.error("DELETE /api/experiences/[id] error:", error);
    return NextResponse.json({ success: false, error: "Failed to delete experience" }, { status: 500 });
  }
}
