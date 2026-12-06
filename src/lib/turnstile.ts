import { getOptionalCloudflareEnv } from "@/lib/cloudflare";

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string | null
): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const cfEnv = await getOptionalCloudflareEnv();
  const secretKey = cfEnv?.TURNSTILE_SECRET_KEY ?? process.env.TURNSTILE_SECRET_KEY;

  // In local dev without Turnstile secret configured, allow form submission.
  if (!secretKey) {
    return { ok: true, skipped: true };
  }

  if (!token) {
    return { ok: false, error: "กรุณายืนยัน Cloudflare Turnstile ก่อนส่งข้อความ" };
  }

  try {
    const formData = new URLSearchParams();
    formData.set("secret", secretKey);
    formData.set("response", token);
    if (remoteIp) {
      formData.set("remoteip", remoteIp);
    }

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      }
    );

    const data = (await res.json()) as { success?: boolean };
    if (!data.success) {
      return { ok: false, error: "การยืนยันความปลอดภัยไม่ผ่าน กรุณาลองใหม่อีกครั้ง" };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "ไม่สามารถตรวจสอบ Cloudflare Turnstile ได้ในขณะนี้" };
  }
}
