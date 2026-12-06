export type Locale = "th" | "en";
export type ThemeMode = "dark" | "light";

export function parseLocale(value?: string | null): Locale {
  return value === "en" ? "en" : "th";
}

export function parseTheme(value?: string | null): ThemeMode {
  return value === "light" ? "light" : "dark";
}

export function pickLocalized(
  th: string | null | undefined,
  en: string | null | undefined,
  locale: Locale
): string {
  const thVal = (th ?? "").trim();
  const enVal = (en ?? "").trim();
  if (locale === "en") {
    return enVal || thVal;
  }
  return thVal || enVal;
}

export function pickLocalizedList(
  th: string[] | null | undefined,
  en: string[] | null | undefined,
  locale: Locale
): string[] {
  const thList = (th ?? []).filter(Boolean);
  const enList = (en ?? []).filter(Boolean);
  if (locale === "en") {
    return enList.length > 0 ? enList : thList;
  }
  return thList.length > 0 ? thList : enList;
}

export const UI_COPY = {
  th: {
    nav: {
      work: "ผลงาน",
      experience: "ประสบการณ์",
      stack: "ความเชี่ยวชาญ",
      about: "เกี่ยวกับผม",
      contact: "ติดต่องาน",
      admin: "หลังบ้าน",
    },
    hero: {
      viewWork: "ดูผลงานคัดสรร",
      downloadResume: "ดาวน์โหลด Resume",
      contactMe: "ติดต่องาน",
      roleLabel: "ตำแหน่ง",
      locationLabel: "พื้นที่ทำงาน",
      focusLabel: "โฟกัสหลัก",
      focusValue: "Full-stack Web · Edge & PostgreSQL",
      sampleBanner:
        "กำลังแสดงข้อมูลตัวอย่างเริ่มต้น — เชื่อมต่อ PostgreSQL และจัดการเนื้อหาจริงได้ที่ /admin",
    },
    work: {
      heading: "ผลงานคัดสรร",
      description:
        "ตัวอย่างระบบและซอฟต์แวร์ที่ออกแบบและพัฒนา ตั้งแต่โครงสร้างฐานข้อมูลไปจนถึงประสบการณ์ผู้ใช้",
      readCaseStudy: "อ่าน Case Study",
      liveDemo: "ดูระบบจริง",
      sourceCode: "ซอร์สโค้ด",
      empty: "ยังไม่มีผลงานที่เผยแพร่ในขณะนี้",
      backToWork: "กลับไปหน้าผลงาน",
      galleryHeading: "ภาพประกอบระบบ",
      roleLabel: "บทบาท",
      yearLabel: "ปีที่พัฒนา",
      stackLabel: "เทคโนโลยีหลัก",
    },
    experience: {
      heading: "ประสบการณ์ทำงาน",
      description: "ประวัติการร่วมงานและบทบาทความรับผิดชอบด้านวิศวกรรมซอฟต์แวร์",
      present: "ปัจจุบัน",
      empty: "ยังไม่มีรายการประสบการณ์ทำงาน",
    },
    stack: {
      heading: "ความเชี่ยวชาญและเทคโนโลยี",
      description: "เครื่องมือและสแต็กที่ใช้งานจริงในการพัฒนาและดูแลระบบโปรดักชัน",
      categories: {
        frontend: "Frontend & Product UI",
        backend: "Backend & PostgreSQL",
        cloud_devops: "Cloudflare & DevOps",
        tools: "Workflow & Tooling",
      },
    },
    about: {
      heading: "เกี่ยวกับผมและหลักการทำงาน",
      principlesHeading: "แนวทางการทำงาน",
    },
    contact: {
      heading: "เริ่มพูดคุยเรื่องงานหรือโปรเจกต์",
      description:
        "ยินดีรับพิจารณาทั้งตำแหน่ง Software Developer ประจำ และงานพัฒนาซอฟต์แวร์แบบฟรีแลนซ์ ส่งรายละเอียดไว้ได้ทันที",
      copyEmail: "คัดลอกอีเมล",
      copied: "คัดลอกแล้ว",
      directChannels: "ช่องทางติดต่อโดยตรง",
      form: {
        inquiryType: "ประเภทการติดต่อ",
        types: {
          employment: "ตำแหน่งงานประจำ",
          freelance: "จ้างทำโปรเจกต์ฟรีแลนซ์",
          general: "พูดคุยทั่วไป",
        },
        name: "ชื่อผู้ติดต่อ",
        namePlaceholder: "เช่น คุณธนา ฝ่ายบุคคล / ชื่อของคุณ",
        email: "อีเมลติดต่อกลับ",
        emailPlaceholder: "you@company.com",
        companyOrBudget: "องค์กร / ขอบเขตงบประมาณ (ไม่บังคับ)",
        companyOrBudgetPlaceholder: "ชื่อบริษัท หรือช่วงงบประมาณเบื้องต้น",
        subject: "หัวข้อ",
        subjectPlaceholder: "เช่น สนใจชวนสัมภาษณ์ตำแหน่ง Software Developer",
        message: "รายละเอียด",
        messagePlaceholder:
          "เล่าลักษณะงาน ระยะเวลา หรือปัญหาที่อยากให้ช่วยพัฒนาได้เลยครับ...",
        submit: "ส่งข้อความ",
        submitting: "กำลังส่งข้อความ...",
        success: "ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อเข้ามาครับ ผมจะตอบกลับโดยเร็วที่สุด",
      },
    },
    footer: {
      rights: "สงวนลิขสิทธิ์",
      ownerPortal: "สำหรับเจ้าของพอร์ต",
    },
  },
  en: {
    nav: {
      work: "Work",
      experience: "Experience",
      stack: "Stack",
      about: "About",
      contact: "Contact",
      admin: "Admin",
    },
    hero: {
      viewWork: "View Selected Work",
      downloadResume: "Download Resume",
      contactMe: "Get in Touch",
      roleLabel: "ROLE",
      locationLabel: "LOCATION",
      focusLabel: "FOCUS",
      focusValue: "Full-stack Web · Edge & PostgreSQL",
      sampleBanner:
        "Showing starter sample data — connect PostgreSQL and manage live content in /admin.",
    },
    work: {
      heading: "Selected Work",
      description:
        "Production systems and web applications engineered from database schema to user interface.",
      readCaseStudy: "Read Case Study",
      liveDemo: "Live Demo",
      sourceCode: "Source",
      empty: "No published projects yet.",
      backToWork: "Back to Selected Work",
      galleryHeading: "System Gallery",
      roleLabel: "Role",
      yearLabel: "Year",
      stackLabel: "Core Stack",
    },
    experience: {
      heading: "Experience",
      description: "Engineering roles, responsibilities, and delivered impact.",
      present: "Present",
      empty: "No experience entries yet.",
    },
    stack: {
      heading: "Capabilities & Stack",
      description: "Production technologies and workflows used day to day.",
      categories: {
        frontend: "Frontend & Product UI",
        backend: "Backend & PostgreSQL",
        cloud_devops: "Cloudflare & DevOps",
        tools: "Workflow & Tooling",
      },
    },
    about: {
      heading: "About & Working Principles",
      principlesHeading: "Engineering Principles",
    },
    contact: {
      heading: "Let's Discuss a Role or Project",
      description:
        "Open to Software Developer full-time opportunities and focused freelance engagements. Send a note directly below.",
      copyEmail: "Copy Email",
      copied: "Copied",
      directChannels: "Direct Channels",
      form: {
        inquiryType: "Inquiry Type",
        types: {
          employment: "Full-time Role",
          freelance: "Freelance Project",
          general: "General Inquiry",
        },
        name: "Your Name",
        namePlaceholder: "Alex Chen",
        email: "Email Address",
        emailPlaceholder: "alex@company.com",
        companyOrBudget: "Company or Estimated Budget (Optional)",
        companyOrBudgetPlaceholder: "Company name or project scope",
        subject: "Subject",
        subjectPlaceholder: "Software Developer role / Web platform build",
        message: "Message",
        messagePlaceholder:
          "Share details about the role, project scope, or timeline...",
        submit: "Send Message",
        submitting: "Sending...",
        success: "Message received. Thank you for reaching out — I will respond shortly.",
      },
    },
    footer: {
      rights: "All rights reserved.",
      ownerPortal: "Owner Portal",
    },
  },
} as const;
