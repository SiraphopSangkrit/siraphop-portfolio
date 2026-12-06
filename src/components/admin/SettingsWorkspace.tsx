"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import type { SiteSettingsRecord } from "@/lib/db/schema";
import { R2UploadField } from "./R2UploadField";

interface SettingsWorkspaceProps {
  initialSettings: SiteSettingsRecord;
}

export function SettingsWorkspace({ initialSettings }: SettingsWorkspaceProps) {
  const router = useRouter();
  const [form, setForm] = useState(initialSettings);
  const [langTab, setLangTab] = useState<"th" | "en">("th");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setNotice(null);

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ownerNameTh: form.ownerNameTh,
          ownerNameEn: form.ownerNameEn,
          roleTitleTh: form.roleTitleTh,
          roleTitleEn: form.roleTitleEn,
          heroHeadlineTh: form.heroHeadlineTh,
          heroHeadlineEn: form.heroHeadlineEn,
          heroSubheadlineTh: form.heroSubheadlineTh,
          heroSubheadlineEn: form.heroSubheadlineEn,
          aboutStoryTh: form.aboutStoryTh,
          aboutStoryEn: form.aboutStoryEn,
          principlesJson: form.principlesJson,
          availableForWork: form.availableForWork,
          availabilityLabelTh: form.availabilityLabelTh,
          availabilityLabelEn: form.availabilityLabelEn,
          locationTh: form.locationTh,
          locationEn: form.locationEn,
          email: form.email,
          githubUrl: form.githubUrl,
          linkedinUrl: form.linkedinUrl,
          avatarUrl: form.avatarUrl,
          resumeUrl: form.resumeUrl,
        }),
      });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !json.success) {
        setNotice({ type: "err", text: json.error || "บันทึกการตั้งค่าไม่สำเร็จ" });
        return;
      }
      setNotice({ type: "ok", text: "อัปเดตข้อมูลโปรไฟล์และหน้าแรกเรียบร้อยแล้ว" });
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--fg-primary)]">
            โปรไฟล์, สถานะรับงาน และไฟล์ Resume
          </h1>
          <p className="mt-1 text-sm text-[var(--fg-secondary)]">
            แก้ไขข้อความหน้า Hero, About, ช่องทางติดต่อ และอัปโหลดรูปโปรไฟล์/Resume PDF ขึ้น Cloudflare R2
          </p>
        </div>

        <div className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setLangTab("th")}
            className={`rounded px-3 py-1.5 font-medium ${
              langTab === "th"
                ? "bg-[var(--bg-subtle)] text-[var(--fg-primary)]"
                : "text-[var(--fg-muted)]"
            }`}
          >
            ภาษาไทย (หลัก)
          </button>
          <button
            type="button"
            onClick={() => setLangTab("en")}
            className={`rounded px-3 py-1.5 font-medium ${
              langTab === "en"
                ? "bg-[var(--bg-subtle)] text-[var(--fg-primary)]"
                : "text-[var(--fg-muted)]"
            }`}
          >
            English
          </button>
        </div>
      </div>

      {notice && (
        <div
          role="status"
          className={`rounded-md border px-4 py-3 text-sm ${
            notice.type === "ok"
              ? "border-[var(--status-emerald)]/40 bg-[var(--status-emerald-soft)]"
              : "border-[var(--status-danger)]/40 bg-[var(--status-danger-soft)]"
          }`}
        >
          {notice.text}
        </div>
      )}

      {/* Availability & Identity */}
      <section className="space-y-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[var(--fg-primary)]">
            สถานะพร้อมรับงาน (Availability Badge)
          </h2>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--fg-secondary)]">
            <input
              type="checkbox"
              checked={form.availableForWork}
              onChange={(e) =>
                setForm({ ...form, availableForWork: e.target.checked })
              }
            />
            <span>แสดงป้ายพร้อมรับงานบนหน้าแรก</span>
          </label>
        </div>

        {langTab === "th" ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  ชื่อ-นามสกุล (TH)
                </label>
                <input
                  type="text"
                  required
                  value={form.ownerNameTh}
                  onChange={(e) =>
                    setForm({ ...form, ownerNameTh: e.target.value })
                  }
                  className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  ตำแหน่ง (TH)
                </label>
                <input
                  type="text"
                  required
                  value={form.roleTitleTh}
                  onChange={(e) =>
                    setForm({ ...form, roleTitleTh: e.target.value })
                  }
                  className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  พื้นที่ทำงาน (TH)
                </label>
                <input
                  type="text"
                  value={form.locationTh}
                  onChange={(e) =>
                    setForm({ ...form, locationTh: e.target.value })
                  }
                  className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                ข้อความป้ายสถานะรับงาน (TH)
              </label>
              <input
                type="text"
                required
                value={form.availabilityLabelTh}
                onChange={(e) =>
                  setForm({ ...form, availabilityLabelTh: e.target.value })
                }
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                Hero Headline (TH)
              </label>
              <textarea
                rows={2}
                required
                value={form.heroHeadlineTh}
                onChange={(e) =>
                  setForm({ ...form, heroHeadlineTh: e.target.value })
                }
                className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                Hero Subheadline (TH)
              </label>
              <textarea
                rows={3}
                required
                value={form.heroSubheadlineTh}
                onChange={(e) =>
                  setForm({ ...form, heroSubheadlineTh: e.target.value })
                }
                className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                เกี่ยวกับผม (TH)
              </label>
              <textarea
                rows={4}
                required
                value={form.aboutStoryTh}
                onChange={(e) =>
                  setForm({ ...form, aboutStoryTh: e.target.value })
                }
                className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  Full Name (EN)
                </label>
                <input
                  type="text"
                  required
                  value={form.ownerNameEn}
                  onChange={(e) =>
                    setForm({ ...form, ownerNameEn: e.target.value })
                  }
                  className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  Role Title (EN)
                </label>
                <input
                  type="text"
                  required
                  value={form.roleTitleEn}
                  onChange={(e) =>
                    setForm({ ...form, roleTitleEn: e.target.value })
                  }
                  className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  Location (EN)
                </label>
                <input
                  type="text"
                  value={form.locationEn}
                  onChange={(e) =>
                    setForm({ ...form, locationEn: e.target.value })
                  }
                  className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                Availability Label (EN)
              </label>
              <input
                type="text"
                value={form.availabilityLabelEn}
                onChange={(e) =>
                  setForm({ ...form, availabilityLabelEn: e.target.value })
                }
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                Hero Headline (EN)
              </label>
              <textarea
                rows={2}
                value={form.heroHeadlineEn}
                onChange={(e) =>
                  setForm({ ...form, heroHeadlineEn: e.target.value })
                }
                className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                Hero Subheadline (EN)
              </label>
              <textarea
                rows={3}
                value={form.heroSubheadlineEn}
                onChange={(e) =>
                  setForm({ ...form, heroSubheadlineEn: e.target.value })
                }
                className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                About Story (EN)
              </label>
              <textarea
                rows={4}
                value={form.aboutStoryEn}
                onChange={(e) =>
                  setForm({ ...form, aboutStoryEn: e.target.value })
                }
                className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm"
              />
            </div>
          </div>
        )}
      </section>

      {/* Direct Channels & R2 Uploads */}
      <section className="space-y-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <h2 className="text-sm font-semibold text-[var(--fg-primary)]">
          ช่องทางติดต่อและไฟล์บน Cloudflare R2
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-[var(--fg-secondary)]">
              Email
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-mono text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--fg-secondary)]">
              GitHub URL
            </label>
            <input
              type="url"
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--fg-secondary)]">
              LinkedIn URL
            </label>
            <input
              type="url"
              value={form.linkedinUrl}
              onChange={(e) =>
                setForm({ ...form, linkedinUrl: e.target.value })
              }
              className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs"
            />
          </div>
        </div>

        <R2UploadField
          label="รูปโปรไฟล์ (Avatar — Cloudflare R2)"
          folder="avatar"
          accept="image/jpeg,image/png,image/webp,image/avif"
          value={form.avatarUrl}
          onChange={(url) => setForm({ ...form, avatarUrl: url })}
          helperText="JPG, PNG, WebP หรือ AVIF ไม่เกิน 10MB"
        />

        <R2UploadField
          label="ไฟล์ Resume / CV (PDF — Cloudflare R2)"
          folder="resume"
          accept="application/pdf"
          value={form.resumeUrl}
          onChange={(url) => setForm({ ...form, resumeUrl: url })}
          helperText="อัปโหลดไฟล์ PDF เพื่อเปิดปุ่มดาวน์โหลด Resume บนหน้าแรกและส่วน Contact"
        />
      </section>

      <div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-11 items-center gap-2 rounded-md bg-[var(--accent-cobalt)] px-6 text-sm font-medium text-[var(--accent-cobalt-fg)] hover:bg-[var(--accent-cobalt-hover)] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "กำลังบันทึก..." : "บันทึกการตั้งค่าทั้งหมด"}</span>
        </button>
      </div>
    </form>
  );
}
