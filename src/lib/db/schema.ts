import {
  pgTable,
  text,
  boolean,
  integer,
  timestamp,
  uuid,
  jsonb,
} from "drizzle-orm/pg-core";

export interface PrincipleItem {
  titleTh: string;
  titleEn: string;
  bodyTh: string;
  bodyEn: string;
}

export type SkillCategory = "frontend" | "backend" | "cloud_devops" | "tools";
export type InquiryType = "employment" | "freelance" | "general";
export type MessageStatus = "unread" | "read" | "archived";

/* -------------------------------------------------------------------------- */
/* Better Auth Core Tables                                                    */
/* -------------------------------------------------------------------------- */

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  role: text("role").notNull().default("admin"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

/* -------------------------------------------------------------------------- */
/* Portfolio Domain Tables (Bilingual TH/EN)                                  */
/* -------------------------------------------------------------------------- */

export const siteSettings = pgTable("site_settings", {
  id: text("id").primaryKey().default("default"),
  ownerNameTh: text("owner_name_th").notNull(),
  ownerNameEn: text("owner_name_en").notNull(),
  roleTitleTh: text("role_title_th").notNull(),
  roleTitleEn: text("role_title_en").notNull(),
  heroHeadlineTh: text("hero_headline_th").notNull(),
  heroHeadlineEn: text("hero_headline_en").notNull(),
  heroSubheadlineTh: text("hero_subheadline_th").notNull(),
  heroSubheadlineEn: text("hero_subheadline_en").notNull(),
  aboutStoryTh: text("about_story_th").notNull(),
  aboutStoryEn: text("about_story_en").notNull(),
  principlesJson: jsonb("principles_json").$type<PrincipleItem[]>().notNull().default([]),
  availableForWork: boolean("available_for_work").notNull().default(true),
  availabilityLabelTh: text("availability_label_th").notNull(),
  availabilityLabelEn: text("availability_label_en").notNull(),
  locationTh: text("location_th").notNull(),
  locationEn: text("location_en").notNull(),
  email: text("email").notNull(),
  githubUrl: text("github_url").notNull().default(""),
  linkedinUrl: text("linkedin_url").notNull().default(""),
  avatarUrl: text("avatar_url").notNull().default("/96740d03-eb0b-415e-88fd-b8f2bc4f2091.jpg"),
  resumeUrl: text("resume_url").notNull().default(""),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  titleTh: text("title_th").notNull(),
  titleEn: text("title_en").notNull().default(""),
  summaryTh: text("summary_th").notNull(),
  summaryEn: text("summary_en").notNull().default(""),
  contentTh: text("content_th").notNull().default(""),
  contentEn: text("content_en").notNull().default(""),
  roleTh: text("role_th").notNull().default("Software Developer"),
  roleEn: text("role_en").notNull().default("Software Developer"),
  year: text("year").notNull().default("2026"),
  coverImageUrl: text("cover_image_url").notNull().default(""),
  galleryUrls: jsonb("gallery_urls").$type<string[]>().notNull().default([]),
  demoUrl: text("demo_url").notNull().default(""),
  repoUrl: text("repo_url").notNull().default(""),
  technologies: jsonb("technologies").$type<string[]>().notNull().default([]),
  featured: boolean("featured").notNull().default(false),
  published: boolean("published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const experiences = pgTable("experiences", {
  id: uuid("id").defaultRandom().primaryKey(),
  companyTh: text("company_th").notNull(),
  companyEn: text("company_en").notNull().default(""),
  positionTh: text("position_th").notNull(),
  positionEn: text("position_en").notNull().default(""),
  locationTh: text("location_th").notNull().default(""),
  locationEn: text("location_en").notNull().default(""),
  descriptionTh: text("description_th").notNull().default(""),
  descriptionEn: text("description_en").notNull().default(""),
  achievementsTh: jsonb("achievements_th").$type<string[]>().notNull().default([]),
  achievementsEn: jsonb("achievements_en").$type<string[]>().notNull().default([]),
  technologies: jsonb("technologies").$type<string[]>().notNull().default([]),
  startDate: text("start_date").notNull(),
  endDate: text("end_date"),
  current: boolean("current").notNull().default(false),
  published: boolean("published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const skills = pgTable("skills", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  category: text("category").$type<SkillCategory>().notNull().default("frontend"),
  featured: boolean("featured").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const contactMessages = pgTable("contact_messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  inquiryType: text("inquiry_type").$type<InquiryType>().notNull().default("general"),
  companyOrBudget: text("company_or_budget").notNull().default(""),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  status: text("status").$type<MessageStatus>().notNull().default("unread"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type SiteSettingsRecord = typeof siteSettings.$inferSelect;
export type ProjectRecord = typeof projects.$inferSelect;
export type ExperienceRecord = typeof experiences.$inferSelect;
export type SkillRecord = typeof skills.$inferSelect;
export type ContactMessageRecord = typeof contactMessages.$inferSelect;
