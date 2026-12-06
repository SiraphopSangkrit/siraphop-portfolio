import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError } from "better-auth/api";
import { getDb } from "@/lib/db";
import * as schema from "@/lib/db/schema";
import { getOptionalCloudflareEnv } from "@/lib/cloudflare";

export async function getAuth() {
  const cfEnv = await getOptionalCloudflareEnv();
  const db = await getDb();

  const secret =
    cfEnv?.BETTER_AUTH_SECRET ??
    process.env.BETTER_AUTH_SECRET ??
    "dev-only-insecure-secret-change-me-in-production";

  const baseURL =
    cfEnv?.BETTER_AUTH_URL ??
    process.env.BETTER_AUTH_URL ??
    process.env.NEXT_PUBLIC_APP_URL ??
    "http://localhost:3005";

  const adminEmail = (cfEnv?.ADMIN_EMAIL ?? process.env.ADMIN_EMAIL ?? "")
    .trim()
    .toLowerCase();

  const githubClientId = cfEnv?.GITHUB_CLIENT_ID ?? process.env.GITHUB_CLIENT_ID ?? "";
  const githubClientSecret =
    cfEnv?.GITHUB_CLIENT_SECRET ?? process.env.GITHUB_CLIENT_SECRET ?? "";

  return betterAuth({
    secret,
    baseURL,
    database: drizzleAdapter(db, {
      provider: "pg",
      schema: {
        user: schema.user,
        session: schema.session,
        account: schema.account,
        verification: schema.verification,
      },
    }),
    emailAndPassword: {
      enabled: false,
    },
    socialProviders: {
      github: {
        clientId: githubClientId,
        clientSecret: githubClientSecret,
      },
    },
    user: {
      additionalFields: {
        role: {
          type: "string",
          required: false,
          defaultValue: "admin",
        },
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (newUser) => {
            if (!adminEmail || newUser.email.toLowerCase() !== adminEmail) {
              throw new APIError("FORBIDDEN", {
                message:
                  "บัญชี GitHub นี้ไม่ได้รับอนุญาตให้เข้าสู่ระบบผู้ดูแล (Owner email allowlist only).",
              });
            }
            return { data: { ...newUser, role: "admin" } };
          },
        },
      },
    },
  });
}

export async function getMissingGithubAuthVars(): Promise<string[]> {
  const cfEnv = await getOptionalCloudflareEnv();
  const missing: string[] = [];

  const id = (cfEnv?.GITHUB_CLIENT_ID ?? process.env.GITHUB_CLIENT_ID ?? "").trim();
  const secret = (
    cfEnv?.GITHUB_CLIENT_SECRET ??
    process.env.GITHUB_CLIENT_SECRET ??
    ""
  ).trim();
  const adminEmail = (cfEnv?.ADMIN_EMAIL ?? process.env.ADMIN_EMAIL ?? "").trim();

  if (!id) missing.push("GITHUB_CLIENT_ID");
  if (!secret) missing.push("GITHUB_CLIENT_SECRET");
  if (!adminEmail) missing.push("ADMIN_EMAIL");

  return missing;
}

export async function isGithubOAuthConfigured(): Promise<boolean> {
  const missing = await getMissingGithubAuthVars();
  return missing.length === 0;
}
