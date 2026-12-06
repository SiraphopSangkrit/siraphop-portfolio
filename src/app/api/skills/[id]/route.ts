import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { skills } from "@/lib/db/schema";
import { requireAdminSession } from "@/lib/auth-guard";

const SkillUpdateSchema = z.object({
  name: z.string().trim().min(1).max(80).optional(),
  category: z.enum(["frontend", "backend", "cloud_devops", "tools"]).optional(),
  featured: z.boolean().optional(),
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
    const parsed = SkillUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid update payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const db = await getDb();
    const [updated] = await db
      .update(skills)
      .set(parsed.data)
      .where(eq(skills.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json({ success: false, error: "Skill not found" }, { status: 404 });
    }

    revalidatePath("/");
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("PUT /api/skills/[id] error:", error);
    return NextResponse.json({ success: false, error: "Failed to update skill" }, { status: 500 });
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
    const [deleted] = await db.delete(skills).where(eq(skills.id, id)).returning();

    if (!deleted) {
      return NextResponse.json({ success: false, error: "Skill not found" }, { status: 404 });
    }

    revalidatePath("/");
    return NextResponse.json({ success: true, data: deleted });
  } catch (error) {
    console.error("DELETE /api/skills/[id] error:", error);
    return NextResponse.json({ success: false, error: "Failed to delete skill" }, { status: 500 });
  }
}
