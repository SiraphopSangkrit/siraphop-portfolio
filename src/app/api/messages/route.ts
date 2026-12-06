import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth-guard";
import { getContactMessagesAdmin } from "@/lib/data/portfolio";

export async function GET() {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await getContactMessagesAdmin();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("GET /api/messages error:", error);
    return NextResponse.json({ success: false, error: "Failed to load messages" }, { status: 500 });
  }
}
