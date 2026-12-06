import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { skills } from "@/lib/db/schema";
import { getSkills } from "@/lib/data/portfolio";
import { requireAdminSession } from "@/lib/auth-guard";

const SkillPayloadSchema = z.object({
  name: z.string().trim().min(1).max(80),
  category: z.enum(["frontend", "backend", "cloud_devops", "tools"]),
  featured: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export async function GET() {
  const result = await getSkills();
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
    const parsed = SkillPayloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid skill payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const db = await getDb();
    const [created] = await db.insert(skills).values(parsed.data).returning();

    revalidatePath("/");
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/skills error:", error);
    return NextResponse.json({ success: false, error: "Failed to create skill" }, { status: 500 });
  }
}
