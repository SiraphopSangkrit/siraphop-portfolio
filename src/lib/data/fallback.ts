import type {
  SiteSettingsRecord,
  ProjectRecord,
  ExperienceRecord,
  SkillRecord,
} from "@/lib/db/schema";

const now = new Date("2026-01-01T00:00:00.000Z");

export const FALLBACK_SITE_SETTINGS: SiteSettingsRecord = {
  id: "default",
  ownerNameTh: "สิรภพ สังกฤษ",
  ownerNameEn: "Siraphop Sangkrit",
  roleTitleTh: "Software Developer",
  roleTitleEn: "Software Developer",
  heroHeadlineTh: "ออกแบบและพัฒนาซอฟต์แวร์เว็บที่เสถียร คมชัด และใช้งานได้จริงในระดับโปรดักชัน",
  heroHeadlineEn: "Designing and engineering resilient web software built for production.",
  heroSubheadlineTh:
    "รับออกแบบและพัฒนาเว็บแอปพลิเคชันแบบ Full-stack ตั้งแต่โครงสร้างฐานข้อมูล ระบบหลังบ้าน ไปจนถึงหน้าตาที่ใช้งานลื่นไหล — พร้อมร่วมงานทั้งตำแหน่งประจำและโปรเจกต์ฟรีแลนซ์",
  heroSubheadlineEn:
    "Full-stack software developer focused on clean system architecture, dependable APIs, and refined interfaces — available for product engineering roles and freelance engagements.",
  aboutStoryTh:
    "ผมเป็น Software Developer ที่ให้ความสำคัญกับทั้งโครงสร้างวิศวกรรมเบื้องหลังและรายละเอียดของประสบการณ์ผู้ใช้ เชื่อว่าซอฟต์แวร์ที่ดีควรอ่านโค้ดต่อได้ง่าย ดูแลต่อได้ในระยะยาว และส่งมอบคุณค่าทางธุรกิจได้อย่างชัดเจน ไม่ว่าจะเป็นการร่วมงานกับทีมพัฒนาในองค์กร หรือการรับผิดชอบส่งมอบระบบให้ลูกค้าแบบครบวงจร",
  aboutStoryEn:
    "I am a Software Developer who cares equally about underlying engineering architecture and interface clarity. Good software should stay maintainable as requirements evolve and deliver measurable value — whether collaborating inside a product engineering team or shipping end-to-end systems for freelance clients.",
  principlesJson: [
    {
      titleTh: "โครงสร้างชัดเจน ดูแลต่อได้จริง",
      titleEn: "Maintainable Architecture",
      bodyTh: "วางสคีมาฐานข้อมูล Type-safe และแบ่งขอบเขตโค้ดให้ทีมรับช่วงต่อหรือขยายฟีเจอร์ได้โดยไม่สะดุด",
      bodyEn: "Type-safe schemas, predictable boundaries, and clean data flows built for teams to extend safely.",
    },
    {
      titleTh: "อินเทอร์เฟซเรียบคม ใช้งานง่าย",
      titleEn: "Clarity Over Noise",
      bodyTh: "ลดสิ่งรบกวนสายตา โฟกัสลำดับความสำคัญของข้อมูล การตอบสนองที่ไว และการรองรับทุกขนาดหน้าจอ",
      bodyEn: "Restrained layouts with strong hierarchy, fast interactions, and responsive ergonomics across devices.",
    },
    {
      titleTh: "สื่อสารตรงไปตรงมาและส่งมอบตรงเวลา",
      titleEn: "Reliable Delivery",
      bodyTh: "ทำงานร่วมกับทีมและลูกค้าด้วยขอบเขตงานที่ชัดเจน อัปเดตความคืบหน้าสม่ำเสมอ และทดสอบก่อนขึ้นระบบจริง",
      bodyEn: "Clear scope, consistent progress updates, and production-ready verification before every release.",
    },
  ],
  availableForWork: true,
  availabilityLabelTh: "พร้อมรับงานประจำและโปรเจกต์ฟรีแลนซ์",
  availabilityLabelEn: "Available for Full-time & Freelance",
  locationTh: "ประเทศไทย (Remote / Hybrid)",
  locationEn: "Thailand (Remote / Hybrid)",
  email: "siraphop@example.com",
  githubUrl: "https://github.com/siraphop",
  linkedinUrl: "https://linkedin.com/in/siraphop",
  avatarUrl: "/96740d03-eb0b-415e-88fd-b8f2bc4f2091.jpg",
  resumeUrl: "",
  updatedAt: now,
};

export const FALLBACK_PROJECTS: ProjectRecord[] = [];

export const FALLBACK_EXPERIENCES: ExperienceRecord[] = [];

export const FALLBACK_SKILLS: SkillRecord[] = [
  { id: "00000000-0000-4000-8000-000000000201", name: "TypeScript", category: "frontend", featured: true, sortOrder: 0, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000202", name: "React", category: "frontend", featured: true, sortOrder: 1, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000203", name: "Next.js", category: "frontend", featured: true, sortOrder: 2, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000204", name: "Tailwind CSS", category: "frontend", featured: true, sortOrder: 3, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000205", name: "Node.js", category: "backend", featured: true, sortOrder: 0, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000206", name: "PostgreSQL", category: "backend", featured: true, sortOrder: 1, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000207", name: "REST APIs", category: "backend", featured: true, sortOrder: 2, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000208", name: "Docker", category: "cloud_devops", featured: true, sortOrder: 0, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000209", name: "Git & CI/CD", category: "tools", featured: true, sortOrder: 0, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000210", name: "Linux", category: "tools", featured: false, sortOrder: 1, createdAt: now },
];
