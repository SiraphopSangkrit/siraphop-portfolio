import crypto from "node:crypto";
import path from "node:path";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { getOptionalCloudflareEnv } from "@/lib/cloudflare";

const ALLOWED_FOLDERS = new Set(["projects", "avatar", "resume"]);

const ALLOWED_MIME_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "application/pdf": "pdf",
};

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10MB
const LOCAL_R2_ROOT = path.join(process.cwd(), ".local-r2");

export function isValidMediaKey(key: string): boolean {
  if (!key || key.startsWith("/") || key.includes("..") || key.includes("\\")) {
    return false;
  }
  const segments = key.split("/");
  if (segments.length < 2) return false;
  return ALLOWED_FOLDERS.has(segments[0]);
}

export async function uploadMediaFile(
  file: File,
  folder: string
): Promise<{ key: string; url: string; storage: "r2" | "local" }> {
  if (!ALLOWED_FOLDERS.has(folder)) {
    throw new Error("Invalid upload folder.");
  }

  const ext = ALLOWED_MIME_TYPES[file.type];
  if (!ext) {
    throw new Error(
      "Unsupported file type. Allowed: JPG, PNG, WebP, AVIF, and PDF."
    );
  }

  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error("File size must be between 1 byte and 10 MB.");
  }

  const key = `${folder}/${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const buffer = await file.arrayBuffer();
  const cfEnv = await getOptionalCloudflareEnv();

  if (cfEnv?.MEDIA_BUCKET) {
    await cfEnv.MEDIA_BUCKET.put(key, buffer, {
      httpMetadata: {
        contentType: file.type,
        cacheControl: "public, max-age=31536000, immutable",
      },
    });
    const publicBase = (
      cfEnv.NEXT_PUBLIC_R2_PUBLIC_URL ?? process.env.NEXT_PUBLIC_R2_PUBLIC_URL ?? ""
    ).replace(/\/$/, "");
    return {
      key,
      url: publicBase ? `${publicBase}/${key}` : `/api/media/${key}`,
      storage: "r2",
    };
  }

  const targetPath = path.join(LOCAL_R2_ROOT, key);
  await mkdir(path.dirname(targetPath), { recursive: true });
  await writeFile(targetPath, Buffer.from(buffer));

  return {
    key,
    url: `/api/media/${key}`,
    storage: "local",
  };
}

function guessContentType(key: string): string {
  const lower = key.toLowerCase();
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".avif")) return "image/avif";
  if (lower.endsWith(".pdf")) return "application/pdf";
  return "application/octet-stream";
}

export async function readMediaFile(key: string): Promise<{
  body: ArrayBuffer | ReadableStream;
  contentType: string;
  etag?: string;
} | null> {
  if (!isValidMediaKey(key)) {
    return null;
  }

  const cfEnv = await getOptionalCloudflareEnv();
  if (cfEnv?.MEDIA_BUCKET) {
    const obj = await cfEnv.MEDIA_BUCKET.get(key);
    if (!obj) return null;
    const body = obj.body ?? (await obj.arrayBuffer());
    return {
      body,
      contentType: obj.httpMetadata?.contentType ?? guessContentType(key),
      etag: obj.httpEtag,
    };
  }

  try {
    const filePath = path.join(LOCAL_R2_ROOT, key);
    const data = await readFile(filePath);
    const arrayBuffer = data.buffer.slice(
      data.byteOffset,
      data.byteOffset + data.byteLength
    ) as ArrayBuffer;
    return {
      body: arrayBuffer,
      contentType: guessContentType(key),
    };
  } catch {
    return null;
  }
}
