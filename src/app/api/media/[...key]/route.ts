import { NextRequest, NextResponse } from "next/server";
import { readMediaFile } from "@/lib/storage/r2";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ key: string[] }> }
) {
  const { key: segments } = await context.params;
  const key = segments.join("/");

  const media = await readMediaFile(key);
  if (!media) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const headers = new Headers();
  headers.set("Content-Type", media.contentType);
  headers.set("Cache-Control", "public, max-age=31536000, immutable");
  if (media.etag) {
    headers.set("ETag", media.etag);
  }

  return new NextResponse(media.body, { status: 200, headers });
}
