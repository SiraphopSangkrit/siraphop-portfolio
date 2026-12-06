import { toNextJsHandler } from "better-auth/next-js";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/db";

async function handle(request: Request, method: "GET" | "POST") {
  if (!(await isDatabaseConfigured())) {
    return NextResponse.json(
      {
        error:
          "PostgreSQL is not configured yet. Add DATABASE_URL to .env and run npm run db:push && npm run db:seed.",
      },
      { status: 503 }
    );
  }

  const auth = await getAuth();
  const handlers = toNextJsHandler(auth);
  return method === "GET" ? handlers.GET(request) : handlers.POST(request);
}

export async function GET(request: Request) {
  return handle(request, "GET");
}

export async function POST(request: Request) {
  return handle(request, "POST");
}
