import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth-guard";
import { isDatabaseConfigured } from "@/lib/db";
import { getMissingGithubAuthVars } from "@/lib/auth";
import { LoginForm } from "@/components/auth/LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const session = await getAdminSession();
  const params = await searchParams;
  const callbackUrl =
    params.callbackUrl && params.callbackUrl.startsWith("/admin")
      ? params.callbackUrl
      : "/admin";

  if (session) {
    redirect(callbackUrl);
  }

  const [dbConfigured, missingAuthVars] = await Promise.all([
    isDatabaseConfigured(),
    getMissingGithubAuthVars(),
  ]);

  const initialError = params.error
    ? "บัญชี GitHub นี้ไม่ได้รับอนุญาตให้เข้าสู่ระบบผู้ดูแล หรือการยืนยันตัวตนไม่สำเร็จ"
    : undefined;

  return (
    <LoginForm
      dbConfigured={dbConfigured}
      githubEnabled={missingAuthVars.length === 0}
      missingAuthVars={missingAuthVars}
      callbackUrl={callbackUrl}
      initialError={initialError}
    />
  );
}
