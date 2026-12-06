import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getAllExperiencesAdmin,
  getAllProjectsAdmin,
  getContactMessagesAdmin,
  getSiteSettings,
  getSkills,
} from "@/lib/data/portfolio";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [settingsRes, projects, experiences, skillsRes, messages] =
    await Promise.all([
      getSiteSettings(),
      getAllProjectsAdmin(),
      getAllExperiencesAdmin(),
      getSkills(),
      getContactMessagesAdmin(),
    ]);

  const publishedProjects = projects.filter((p) => p.published).length;
  const unreadMessages = messages.filter((m) => m.status === "unread").length;

  const stats = [
    {
      label: "ผลงานทั้งหมด / เผยแพร่",
      value: `${publishedProjects} / ${projects.length}`,
      href: "/admin/projects",
    },
    {
      label: "ประสบการณ์ทำงาน",
      value: String(experiences.length),
      href: "/admin/experience",
    },
    {
      label: "ทักษะในระบบ",
      value: String(skillsRes.data.length),
      href: "/admin/skills",
    },
    {
      label: "ข้อความยังไม่ได้อ่าน",
      value: String(unreadMessages),
      href: "/admin/messages",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--fg-primary)]">
            ภาพรวมพอร์ตโฟลิโอ
          </h1>
          <p className="mt-1 text-sm text-[var(--fg-secondary)]">
            จัดการเนื้อหา 2 ภาษา (TH/EN), ไฟล์บน Cloudflare R2 และกล่องข้อความติดต่องาน
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs">
          <span
            className={`h-2 w-2 rounded-full ${
              settingsRes.data.availableForWork
                ? "bg-[var(--status-emerald)]"
                : "bg-[var(--fg-muted)]"
            }`}
          />
          <span className="text-[var(--fg-secondary)]">
            {settingsRes.data.availableForWork
              ? "เปิดสถานะพร้อมรับงาน"
              : "ปิดสถานะรับงานชั่วคราว"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
          >
            <p className="text-xs text-[var(--fg-muted)]">{item.label}</p>
            <p className="mt-2 font-mono text-2xl font-semibold text-[var(--fg-primary)] tabular-nums">
              {item.value}
            </p>
          </Link>
        ))}
      </div>

      {/* Recent Messages */}
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
          <h2 className="text-sm font-semibold text-[var(--fg-primary)]">
            ข้อความติดต่อล่าสุด
          </h2>
          <Link
            href="/admin/messages"
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-cobalt)] hover:underline"
          >
            <span>ดูทั้งหมด</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {messages.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-[var(--fg-muted)]">
            ยังไม่มีข้อความติดต่อเข้ามา
          </p>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)]">
            {messages.slice(0, 5).map((msg) => (
              <div
                key={msg.id}
                className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {msg.status === "unread" && (
                      <span className="h-2 w-2 rounded-full bg-[var(--accent-cobalt)]" />
                    )}
                    <p className="truncate text-sm font-medium text-[var(--fg-primary)]">
                      {msg.subject}
                    </p>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[var(--fg-muted)]">
                    {msg.name} ({msg.email}) · {msg.inquiryType}
                  </p>
                </div>
                <span className="font-mono text-xs text-[var(--fg-muted)] tabular-nums">
                  {new Date(msg.createdAt).toLocaleDateString("th-TH")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
