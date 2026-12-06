import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { experiences } from "@/lib/db/schema";
import { getAllExperiencesAdmin, getPublishedExperiences } from "@/lib/data/portfolio";
import { getAdminSession, requireAdminSession } from "@/lib/auth-guard";

const ExperiencePayloadSchema = z.object({
  companyTh: z.string().trim().min(1),
  companyEn: z.string().trim().default(""),
  positionTh: z.string().trim().min(1),
  positionEn: z.string().trim().default(""),
  locationTh: z.string().trim().default(""),
  locationEn: z.string().trim().default(""),
  descriptionTh: z.string().trim().default(""),
  descriptionEn: z.string().trim().default(""),
  achievementsTh: z.array(z.string().trim()).default([]),
  achievementsEn: z.array(z.string().trim()).default([]),
  technologies: z.array(z.string().trim()).default([]),
  startDate: z.string().trim().min(4),
  endDate: z.string().trim().nullable().optional(),
  current: z.boolean().default(false),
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
    const data = await getAllExperiencesAdmin();
    return NextResponse.json({ success: true, data });
  }

  const result = await getPublishedExperiences();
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
    const parsed = ExperiencePayloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid experience payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const db = await getDb();
    const [created] = await db
      .insert(experiences)
      .values({
        ...parsed.data,
        endDate: parsed.data.current ? null : parsed.data.endDate ?? null,
        updatedAt: new Date(),
      })
      .returning();

    revalidatePath("/");
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/experiences error:", error);
    return NextResponse.json({ success: false, error: "Failed to create experience" }, { status: 500 });
  }
}
