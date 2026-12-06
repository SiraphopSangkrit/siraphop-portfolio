"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Database, Lock } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { GitHubIcon } from "@/components/icons/BrandIcons";

interface LoginFormProps {
  dbConfigured: boolean;
  githubEnabled: boolean;
  missingAuthVars?: string[];
  callbackUrl: string;
  initialError?: string;
}

export function LoginForm({
  dbConfigured,
  githubEnabled,
  missingAuthVars = [],
  callbackUrl,
  initialError,
}: LoginFormProps) {
  const [githubLoading, setGithubLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError ?? null);

  const isReady = dbConfigured && githubEnabled;

  const handleGithubSignIn = async () => {
    setGithubLoading(true);
    setError(null);
    try {
      const result = await authClient.signIn.social({
        provider: "github",
        callbackURL: callbackUrl,
        errorCallbackURL: "/login?error=unauthorized",
      });
      if (result?.error) {
        setError(
          result.error.message ||
            "ไม่สามารถเข้าสู่ระบบด้วย GitHub ได้ กรุณาตรวจสอบสิทธิ์บัญชี"
        );
        setGithubLoading(false);
      }
    } catch {
      setError("ไม่สามารถเชื่อมต่อไปยัง GitHub OAuth ได้ในขณะนี้");
      setGithubLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--fg-primary)]">
      <div className="mx-auto flex min-h-screen max-w-[1160px] flex-col justify-between border-x border-[var(--border-subtle)] px-5 py-8 sm:px-8">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>กลับหน้าพอร์ตโฟลิโอ</span>
          </Link>
          <span className="font-mono text-xs text-[var(--fg-muted)]">
            OWNER PORTAL
          </span>
        </div>

        <div className="mx-auto my-12 w-full max-w-[440px]">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-elevated)] sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--fg-primary)]">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <h1 className="text-xl font-semibold tracking-tight text-[var(--fg-primary)]">
                  เข้าสู่ระบบหลังบ้าน
                </h1>
                <p className="text-xs text-[var(--fg-muted)]">
                  Siraphop Sangkrit Portfolio CMS
                </p>
              </div>
            </div>

            {!isReady && (
              <div className="mt-6 rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4 text-xs leading-relaxed text-[var(--fg-secondary)]">
                <div className="flex items-center gap-2 font-medium text-[var(--fg-primary)]">
                  <Database className="h-4 w-4 text-[var(--accent-cobalt)]" />
                  <span>
                    {!dbConfigured
                      ? "ยังไม่ได้เชื่อมต่อฐานข้อมูล PostgreSQL"
                      : "ยังไม่ได้ตั้งค่า GitHub OAuth ใน Runtime"}
                  </span>
                </div>
                {missingAuthVars.length > 0 && (
                  <p className="mt-2 text-[var(--fg-primary)]">
                    ตัวแปร Runtime ที่ยังขาด:{" "}
                    <code className="font-mono">{missingAuthVars.join(", ")}</code>
                  </p>
                )}
                <p className="mt-2">
                  คัดลอก <code className="font-mono">.env.example</code> เป็น{" "}
                  <code className="font-mono">.env</code> แล้วตั้งค่า{" "}
                  <code className="font-mono">DATABASE_URL</code>,{" "}
                  <code className="font-mono">BETTER_AUTH_SECRET</code>,{" "}
                  <code className="font-mono">ADMIN_EMAIL</code>,{" "}
                  <code className="font-mono">GITHUB_CLIENT_ID</code> และ{" "}
                  <code className="font-mono">GITHUB_CLIENT_SECRET</code>
                </p>
                <p className="mt-2 text-[var(--fg-muted)]">
                  GitHub OAuth Callback URL:{" "}
                  <code className="font-mono text-[var(--fg-primary)]">
                    /api/auth/callback/github
                  </code>
                </p>
                <pre className="mt-2 overflow-x-auto rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-[11px] text-[var(--fg-primary)]">
                  npm run db:push &amp;&amp; npm run db:seed
                </pre>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-6 rounded-md border border-[var(--status-danger)]/40 bg-[var(--status-danger-soft)] px-3.5 py-2.5 text-xs text-[var(--fg-primary)]"
              >
                {error}
              </div>
            )}

            <div className="mt-6">
              <button
                type="button"
                onClick={handleGithubSignIn}
                disabled={!isReady || githubLoading}
                className="inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-md bg-[var(--accent-cobalt)] px-4 text-sm font-medium text-[var(--accent-cobalt-fg)] transition-colors hover:bg-[var(--accent-cobalt-hover)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>
                  {githubLoading
                    ? "กำลังเชื่อมต่อไปยัง GitHub..."
                    : "เข้าสู่ระบบด้วย GitHub"}
                </span>
              </button>
            </div>

            <p className="mt-6 text-center text-xs text-[var(--fg-muted)]">
              อนุญาตเฉพาะบัญชี GitHub ของเจ้าของพอร์ตที่ตรงกับ{" "}
              <code className="font-mono">ADMIN_EMAIL</code> เท่านั้น
            </p>
          </div>
        </div>

        <p className="text-center font-mono text-[11px] text-[var(--fg-muted)]">
          GitHub OAuth · Better Auth · Drizzle PostgreSQL
        </p>
      </div>
    </div>
  );
}
