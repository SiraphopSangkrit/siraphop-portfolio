import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";
import { getSiteSettings } from "@/lib/data/portfolio";
import { requireAdminSession } from "@/lib/auth-guard";

const PrincipleSchema = z.object({
  titleTh: z.string().trim().min(1),
  titleEn: z.string().trim().default(""),
  bodyTh: z.string().trim().min(1),
  bodyEn: z.string().trim().default(""),
});

const SettingsSchema = z.object({
  ownerNameTh: z.string().trim().min(1),
  ownerNameEn: z.string().trim().min(1),
  roleTitleTh: z.string().trim().min(1),
  roleTitleEn: z.string().trim().min(1),
  heroHeadlineTh: z.string().trim().min(1),
  heroHeadlineEn: z.string().trim().default(""),
  heroSubheadlineTh: z.string().trim().min(1),
  heroSubheadlineEn: z.string().trim().default(""),
  aboutStoryTh: z.string().trim().min(1),
  aboutStoryEn: z.string().trim().default(""),
  principlesJson: z.array(PrincipleSchema).default([]),
  availableForWork: z.boolean().default(true),
  availabilityLabelTh: z.string().trim().min(1),
  availabilityLabelEn: z.string().trim().default(""),
  locationTh: z.string().trim().default(""),
  locationEn: z.string().trim().default(""),
  email: z.string().trim().email(),
  githubUrl: z.string().trim().default(""),
  linkedinUrl: z.string().trim().default(""),
  avatarUrl: z.string().trim().default(""),
  resumeUrl: z.string().trim().default(""),
});

export async function GET() {
  const result = await getSiteSettings();
  return NextResponse.json({ success: true, data: result.data, isFallback: result.isFallback });
}

export async function PUT(request: NextRequest) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = SettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid settings data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const db = await getDb();
    const values = {
      id: "default",
      ...parsed.data,
      updatedAt: new Date(),
    };

    const [saved] = await db
      .insert(siteSettings)
      .values(values)
      .onConflictDoUpdate({
        target: siteSettings.id,
        set: {
          ...parsed.data,
          updatedAt: new Date(),
        },
      })
      .returning();

    revalidatePath("/");
    return NextResponse.json({ success: true, data: saved });
  } catch (error) {
    console.error("PUT /api/settings error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save settings" },
      { status: 500 }
    );
  }
}
