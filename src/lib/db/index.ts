import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import { getOptionalCloudflareEnv } from "@/lib/cloudflare";

export type Database = NodePgDatabase<typeof schema>;

declare global {
  var __portfolioPgPool: Pool | undefined;
}

function isValidPostgresUrl(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed.startsWith("postgres://") && !trimmed.startsWith("postgresql://")) {
    return false;
  }
  if (trimmed.includes("ep-example") || trimmed.includes("user:password@")) {
    return false;
  }
  return true;
}

export async function resolveConnectionString(): Promise<{
  connectionString: string | null;
  viaHyperdrive: boolean;
}> {
  const cfEnv = await getOptionalCloudflareEnv();
  const hyperdriveUrl = cfEnv?.HYPERDRIVE?.connectionString;

  if (isValidPostgresUrl(hyperdriveUrl)) {
    return { connectionString: hyperdriveUrl, viaHyperdrive: true };
  }

  const envUrl = cfEnv?.DATABASE_URL ?? process.env.DATABASE_URL;
  if (isValidPostgresUrl(envUrl)) {
    return { connectionString: envUrl, viaHyperdrive: false };
  }

  return { connectionString: null, viaHyperdrive: false };
}

export async function isDatabaseConfigured(): Promise<boolean> {
  const { connectionString } = await resolveConnectionString();
  return connectionString !== null;
}

export async function getDb(): Promise<Database> {
  const { connectionString, viaHyperdrive } = await resolveConnectionString();
  if (!connectionString) {
    throw new Error(
      "PostgreSQL connection string is not configured. Set DATABASE_URL or bind Cloudflare HYPERDRIVE."
    );
  }

  // On Cloudflare Workers (Hyperdrive), create a request-scoped Pool so TCP sockets never leak across isolates.
  if (viaHyperdrive) {
    const pool = new Pool({
      connectionString,
      max: 5,
    });
    return drizzle(pool, { schema });
  }

  // In Node.js (local dev / CLI scripts), reuse the cached connection pool.
  if (!global.__portfolioPgPool) {
    global.__portfolioPgPool = new Pool({
      connectionString,
      max: 10,
    });
  }

  return drizzle(global.__portfolioPgPool, { schema });
}
