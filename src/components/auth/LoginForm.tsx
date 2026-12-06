"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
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
            "ไม่สามารถเข้าสู่ระบบได้ กรุณาตรวจสอบสิทธิ์บัญชี"
        );
        setGithubLoading(false);
      }
    } catch {
      setError("ไม่สามารถเข้าสู่ระบบได้ในขณะนี้");
      setGithubLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--fg-primary)]">
      <div className="mx-auto flex min-h-screen max-w-[1160px] flex-col justify-between border-x border-[var(--border-subtle)] px-5 py-8 sm:px-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>กลับหน้าหลัก</span>
          </Link>
        </div>

        <div className="mx-auto my-12 w-full max-w-[400px]">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-elevated)] sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--fg-primary)]">
                <Lock className="h-4 w-4" />
              </div>
              <h1 className="text-xl font-semibold tracking-tight text-[var(--fg-primary)]">
                เข้าสู่ระบบ
              </h1>
            </div>

            {!isReady && (
              <div className="mt-6 rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-3.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
                <p className="font-medium text-[var(--fg-primary)]">
                  ระบบเข้าสู่ระบบยังไม่พร้อมใช้งาน
                </p>
                {missingAuthVars.length > 0 && (
                  <p className="mt-1.5 font-mono text-[11px] text-[var(--fg-muted)]">
                    Missing: {missingAuthVars.join(", ")}
                  </p>
                )}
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
                    ? "กำลังเชื่อมต่อ..."
                    : "เข้าสู่ระบบด้วย GitHub"}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div />
      </div>
    </div>
  );
}
