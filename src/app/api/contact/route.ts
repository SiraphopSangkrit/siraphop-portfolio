import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { contactMessages } from "@/lib/db/schema";
import { verifyTurnstileToken } from "@/lib/turnstile";

const ContactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  inquiryType: z.enum(["employment", "freelance", "general"]).default("general"),
  companyOrBudget: z.string().trim().max(160).optional().default(""),
  subject: z.string().trim().min(2).max(200),
  message: z.string().trim().min(10).max(5000),
  turnstileToken: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = ContactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const remoteIp =
      request.headers.get("cf-connecting-ip") ??
      request.headers.get("x-forwarded-for");

    const turnstile = await verifyTurnstileToken(
      parsed.data.turnstileToken,
      remoteIp
    );
    if (!turnstile.ok) {
      return NextResponse.json(
        { success: false, error: turnstile.error ?? "Turnstile verification failed" },
        { status: 400 }
      );
    }

    if (!(await isDatabaseConfigured())) {
      return NextResponse.json(
        {
          success: false,
          error:
            "ฐานข้อมูล PostgreSQL ยังไม่ได้เชื่อมต่อ กรุณาติดต่อทางอีเมลโดยตรงชั่วคราว",
        },
        { status: 503 }
      );
    }

    const db = await getDb();
    const [created] = await db
      .insert(contactMessages)
      .values({
        name: parsed.data.name,
        email: parsed.data.email,
        inquiryType: parsed.data.inquiryType,
        companyOrBudget: parsed.data.companyOrBudget,
        subject: parsed.data.subject,
        message: parsed.data.message,
        status: "unread",
      })
      .returning({ id: contactMessages.id });

    return NextResponse.json(
      { success: true, data: { id: created.id } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { success: false, error: "ไม่สามารถบันทึกข้อความได้ กรุณาลองใหม่อีกครั้ง" },
      { status: 500 }
    );
  }
}
