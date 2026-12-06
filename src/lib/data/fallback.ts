import type {
  SiteSettingsRecord,
  ProjectRecord,
  ExperienceRecord,
  SkillRecord,
} from "@/lib/db/schema";

const now = new Date("2026-01-01T00:00:00.000Z");

export const FALLBACK_SITE_SETTINGS: SiteSettingsRecord = {
  id: "default",
  ownerNameTh: "สิรภพ สังข์กฤต",
  ownerNameEn: "Siraphop Sangkrit",
  roleTitleTh: "Software Developer",
  roleTitleEn: "Software Developer",
  heroHeadlineTh: "ออกแบบและพัฒนาซอฟต์แวร์เว็บที่เสถียร คมชัด และใช้งานได้จริงในระดับโปรดักชัน",
  heroHeadlineEn: "Designing and engineering resilient web software built for production.",
  heroSubheadlineTh:
    "รับออกแบบและพัฒนาเว็บแอปพลิเคชันแบบ Full-stack ตั้งแต่สถาปัตยกรรมฐานข้อมูล ระบบหลังบ้าน ไปจนถึงหน้าตาที่ใช้งานลื่นไหล — พร้อมร่วมงานทั้งตำแหน่งประจำและโปรเจกต์ฟรีแลนซ์",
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

export const FALLBACK_PROJECTS: ProjectRecord[] = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    slug: "portfolio-edge-cms",
    titleTh: "ระบบพอร์ตโฟลิโอและหลังบ้าน CMS บน Cloudflare Edge (ตัวอย่าง)",
    titleEn: "Edge-First Portfolio & Bilingual CMS (Sample)",
    summaryTh:
      "ข้อมูลตัวอย่างสำหรับแสดงโครงสร้าง Case Study — ออกแบบด้วย Next.js App Router, Drizzle ORM บน PostgreSQL ผ่าน Cloudflare Hyperdrive พร้อมระบบ Auth และอัปโหลดไฟล์ขึ้น R2",
    summaryEn:
      "Sample case study demonstrating the architecture — Next.js App Router, Drizzle ORM on PostgreSQL via Cloudflare Hyperdrive, owner-only Better Auth, and R2 asset uploads.",
    contentTh: `## ภาพรวมโครงสร้าง (Sample Case Study)

รายการนี้เป็นข้อมูลตัวอย่างเริ่มต้นเพื่อให้เห็นรูปแบบการนำเสนอหน้า Case Study เมื่อเชื่อมต่อ PostgreSQL และล็อกอินเข้า \`/admin\` คุณสามารถแก้ไขหรือแทนที่ด้วยผลงานจริงของคุณได้ทันที

### โจทย์ทางวิศวกรรม
- ต้องการเว็บพอร์ตโฟลิโอที่รองรับทั้งภาษาไทยและภาษาอังกฤษโดยโหลดเร็วบน Edge
- ต้องการระบบหลังบ้านที่ปลอดภัยเฉพาะเจ้าของพอร์ต สามารถจัดการผลงาน ประสบการณ์ และรับข้อความติดต่องานได้ในที่เดียว

### สถาปัตยกรรมที่เลือกใช้
- **Runtime**: Next.js App Router บน Cloudflare Workers ผ่าน OpenNext
- **Database**: Neon Serverless PostgreSQL เชื่อมต่อผ่าน Cloudflare Hyperdrive และจัดการสคีมาด้วย Drizzle ORM
- **Authentication**: Better Auth เก็บเซสชันใน PostgreSQL พร้อม Allowlist เฉพาะอีเมลเจ้าของ
- **Storage**: Cloudflare R2 สำหรับเก็บรูปผลงาน รูปโปรไฟล์ และไฟล์ Resume PDF`,
    contentEn: `## Architecture Overview (Sample Case Study)

This entry is starter sample data illustrating how detailed case studies render. Once PostgreSQL is connected, sign in at \`/admin\` to replace it with your real production projects.

### Engineering Challenge
- Deliver a fast bilingual Thai/English portfolio on the edge without client-side loading flashes.
- Provide an owner-only CMS for projects, work experience, resume uploads, and client inquiries.

### Technical Stack
- **Runtime**: Next.js App Router deployed to Cloudflare Workers via OpenNext.
- **Database**: Neon Serverless PostgreSQL pooled through Cloudflare Hyperdrive with Drizzle ORM.
- **Authentication**: Better Auth backed by PostgreSQL sessions with strict owner allowlisting.
- **Storage**: Cloudflare R2 for project imagery, profile photos, and downloadable Resume PDFs.`,
    roleTh: "Software Developer",
    roleEn: "Software Developer",
    year: "2026",
    coverImageUrl: "",
    galleryUrls: [],
    demoUrl: "",
    repoUrl: "",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Cloudflare Workers", "R2"],
    featured: true,
    published: true,
    sortOrder: 0,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    slug: "operations-order-workspace",
    titleTh: "ระบบจัดการคำสั่งซื้อและเวิร์กโฟลว์ทีมปฏิบัติการ (ตัวอย่าง)",
    titleEn: "Operations & Order Management Workspace (Sample)",
    summaryTh:
      "ข้อมูลตัวอย่างสำหรับแสดงการจัดวางการ์ดผลงาน — แดชบอร์ดจัดการงานแบบเรียลไทม์ รองรับการกรองข้อมูลจำนวนมาก สิทธิ์การเข้าถึงตามบทบาท และออกรายงานสรุปอัตโนมัติ",
    summaryEn:
      "Sample entry illustrating project card hierarchy — role-based operational dashboard with fast filtering, audit logs, and automated reporting workflows.",
    contentTh: `## รายละเอียดตัวอย่าง

คุณสามารถใช้พื้นที่นี้เล่าบริบทของระบบ ปัญหาที่ลูกค้าหรือทีมพบ วิธีออกแบบ API/ฐานข้อมูล และผลลัพธ์หลังขึ้นระบบจริง พร้อมแนบภาพหน้าจอหลายมุมมองจาก Cloudflare R2

### จุดเด่นของการออกแบบระบบ
- แยกสิทธิ์การเข้าถึงระดับเส้นทางและฐานข้อมูลอย่างรัดกุม
- ออกแบบหน้าจอฝั่ง Operate ให้ค้นหาและอัปเดตสถานะงานได้ในไม่กี่คลิก`,
    contentEn: `## Sample Project Notes

Use this space to walk recruiters and prospective clients through the problem context, database and API design decisions, and measurable outcomes, accompanied by R2-hosted screenshots.

### System Highlights
- Strict role-based authorization enforced across both routes and mutations.
- High-clarity operational interface engineered for quick triage and status updates.`,
    roleTh: "Full-stack Developer",
    roleEn: "Full-stack Developer",
    year: "2025",
    coverImageUrl: "",
    galleryUrls: [],
    demoUrl: "",
    repoUrl: "",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    featured: true,
    published: true,
    sortOrder: 1,
    createdAt: now,
    updatedAt: now,
  },
];

export const FALLBACK_EXPERIENCES: ExperienceRecord[] = [
  {
    id: "00000000-0000-4000-8000-000000000101",
    companyTh: "บันทึกประสบการณ์ทำงานของคุณผ่าน /admin (ตัวอย่าง)",
    companyEn: "Add Your Work Experience via /admin (Sample)",
    positionTh: "Software Developer",
    positionEn: "Software Developer",
    locationTh: "ประเทศไทย",
    locationEn: "Thailand",
    descriptionTh:
      "ข้อมูลตัวอย่างเริ่มต้นเพื่อแสดงโครงสร้าง Timeline — เมื่อเชื่อมต่อ PostgreSQL แล้วสามารถเพิ่มประวัติการทำงานจริง ตำแหน่ง ช่วงเวลา และผลงานเด่นแต่ละแห่งได้จากหน้า /admin/experience",
    descriptionEn:
      "Starter sample entry illustrating the experience timeline layout. Connect PostgreSQL and manage your actual roles, dates, and achievements in /admin/experience.",
    achievementsTh: [
      "ออกแบบและพัฒนาเว็บแอปพลิเคชันทั้งฝั่ง Frontend และ Backend ด้วย TypeScript",
      "วางโครงสร้างฐานข้อมูลเชิงสัมพันธ์และปรับปรุงประสิทธิภาพการคิวรี",
    ],
    achievementsEn: [
      "Designed and shipped full-stack web applications using TypeScript and modern React.",
      "Architected relational database schemas and optimized API latency.",
    ],
    technologies: ["TypeScript", "Next.js", "PostgreSQL", "Node.js"],
    startDate: "2024-01",
    endDate: null,
    current: true,
    published: true,
    sortOrder: 0,
    createdAt: now,
    updatedAt: now,
  },
];

export const FALLBACK_SKILLS: SkillRecord[] = [
  { id: "00000000-0000-4000-8000-000000000201", name: "TypeScript", category: "frontend", featured: true, sortOrder: 0, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000202", name: "React", category: "frontend", featured: true, sortOrder: 1, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000203", name: "Next.js", category: "frontend", featured: true, sortOrder: 2, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000204", name: "Tailwind CSS", category: "frontend", featured: true, sortOrder: 3, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000205", name: "Node.js", category: "backend", featured: true, sortOrder: 0, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000206", name: "PostgreSQL", category: "backend", featured: true, sortOrder: 1, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000207", name: "Drizzle ORM", category: "backend", featured: true, sortOrder: 2, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000208", name: "REST & Auth APIs", category: "backend", featured: true, sortOrder: 3, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000209", name: "Cloudflare Workers", category: "cloud_devops", featured: true, sortOrder: 0, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000210", name: "Cloudflare R2 & Hyperdrive", category: "cloud_devops", featured: true, sortOrder: 1, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000211", name: "Docker", category: "cloud_devops", featured: false, sortOrder: 2, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000212", name: "Git & GitHub Actions", category: "tools", featured: true, sortOrder: 0, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000213", name: "Linux / Shell", category: "tools", featured: false, sortOrder: 1, createdAt: now },
  { id: "00000000-0000-4000-8000-000000000214", name: "Figma Handoff", category: "tools", featured: false, sortOrder: 2, createdAt: now },
];
