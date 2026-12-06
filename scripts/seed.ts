import "dotenv/config";
import { getDb } from "../src/lib/db";
import { siteSettings, skills } from "../src/lib/db/schema";
import { FALLBACK_SITE_SETTINGS, FALLBACK_SKILLS } from "../src/lib/data/fallback";

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required to run db:seed.");
  }

  const db = await getDb();

  console.log("1. Upserting default site_settings...");
  await db
    .insert(siteSettings)
    .values({
      ...FALLBACK_SITE_SETTINGS,
      email: adminEmail || FALLBACK_SITE_SETTINGS.email,
      updatedAt: new Date(),
    })
    .onConflictDoNothing({ target: siteSettings.id });

  console.log("2. Checking starter skills...");
  const existingSkills = await db.select({ id: skills.id }).from(skills).limit(1);
  if (existingSkills.length === 0) {
    await db.insert(skills).values(
      FALLBACK_SKILLS.map((item) => ({
        name: item.name,
        category: item.category,
        featured: item.featured,
        sortOrder: item.sortOrder,
      }))
    );
    console.log(`   Inserted ${FALLBACK_SKILLS.length} starter skills.`);
  } else {
    console.log("   Skills already populated; skipping.");
  }

  console.log(
    "Seed completed. Sign in via GitHub OAuth at /login using the account matching ADMIN_EMAIL."
  );
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
