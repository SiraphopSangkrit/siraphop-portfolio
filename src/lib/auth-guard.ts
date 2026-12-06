import { headers } from "next/headers";
import { getAuth } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/db";
import { getOptionalCloudflareEnv } from "@/lib/cloudflare";

export interface AdminSession {
  user: {
    id: string;
    email: string;
    name: string;
    image?: string | null;
  };
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (!(await isDatabaseConfigured())) {
    return null;
  }

  try {
    const auth = await getAuth();
    const requestHeaders = await headers();
    const session = await auth.api.getSession({
      headers: requestHeaders,
    });

    if (!session?.user) {
      return null;
    }

    const cfEnv = await getOptionalCloudflareEnv();
    const adminEmail = (cfEnv?.ADMIN_EMAIL ?? process.env.ADMIN_EMAIL ?? "")
      .trim()
      .toLowerCase();

    if (adminEmail && session.user.email.toLowerCase() !== adminEmail) {
      return null;
    }

    return {
      user: {
        id: session.user.id,
        email: session.user.email,
        name: session.user.name,
        image: session.user.image,
      },
    };
  } catch (error) {
    console.error("Failed to verify admin session:", error);
    return null;
  }
}

export async function requireAdminSession(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}
