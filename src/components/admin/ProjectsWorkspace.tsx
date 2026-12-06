"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import type { ProjectRecord } from "@/lib/db/schema";
import { R2UploadField } from "./R2UploadField";
import { MarkdownRenderer } from "@/components/portfolio/MarkdownRenderer";

interface ProjectsWorkspaceProps {
  initialProjects: ProjectRecord[];
}

interface ProjectDraft {
  id?: string;
  slug: string;
  titleTh: string;
  titleEn: string;
  summaryTh: string;
  summaryEn: string;
  contentTh: string;
  contentEn: string;
  roleTh: string;
  roleEn: string;
  year: string;
  coverImageUrl: string;
  galleryUrls: string[];
  demoUrl: string;
  repoUrl: string;
  technologiesText: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

function emptyDraft(): ProjectDraft {
  return {
    slug: "",
    titleTh: "",
    titleEn: "",
    summaryTh: "",
    summaryEn: "",
    contentTh: "",
    contentEn: "",
    roleTh: "Software Developer",
    roleEn: "Software Developer",
    year: String(new Date().getFullYear()),
    coverImageUrl: "",
    galleryUrls: [],
    demoUrl: "",
    repoUrl: "",
    technologiesText: "Next.js, TypeScript, PostgreSQL",
    featured: true,
    published: true,
    sortOrder: 0,
  };
}

function toDraft(project: ProjectRecord): ProjectDraft {
  return {
    id: project.id,
    slug: project.slug,
    titleTh: project.titleTh,
    titleEn: project.titleEn,
    summaryTh: project.summaryTh,
    summaryEn: project.summaryEn,
    contentTh: project.contentTh,
    contentEn: project.contentEn,
    roleTh: project.roleTh,
    roleEn: project.roleEn,
    year: project.year,
    coverImageUrl: project.coverImageUrl,
    galleryUrls: project.galleryUrls ?? [],
    demoUrl: project.demoUrl,
    repoUrl: project.repoUrl,
    technologiesText: (project.technologies ?? []).join(", "),
    featured: project.featured,
    published: project.published,
    sortOrder: project.sortOrder,
  };
}

export function ProjectsWorkspace({ initialProjects }: ProjectsWorkspaceProps) {
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectRecord[]>(initialProjects);
  const [editing, setEditing] = useState<ProjectDraft | null>(null);
  const [langTab, setLangTab] = useState<"th" | "en">("th");
  const [mdMode, setMdMode] = useState<"edit" | "preview">("edit");
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const reload = async () => {
    const res = await fetch("/api/projects?scope=admin");
    const json = (await res.json()) as { success?: boolean; data?: ProjectRecord[] };
    if (json.success && json.data) {
      setProjects(json.data);
    }
    router.refresh();
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing) return;
    setSaving(true);
    setNotice(null);

    const payload = {
      slug: editing.slug
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, "-")
        .replace(/^-+|-+$/g, ""),
      titleTh: editing.titleTh,
      titleEn: editing.titleEn,
      summaryTh: editing.summaryTh,
      summaryEn: editing.summaryEn,
      contentTh: editing.contentTh,
      contentEn: editing.contentEn,
      roleTh: editing.roleTh,
      roleEn: editing.roleEn,
      year: editing.year,
      coverImageUrl: editing.coverImageUrl,
      galleryUrls: editing.galleryUrls,
      demoUrl: editing.demoUrl,
      repoUrl: editing.repoUrl,
      technologies: editing.technologiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      featured: editing.featured,
      published: editing.published,
      sortOrder: Number(editing.sortOrder) || 0,
    };

    try {
      const url = editing.id ? `/api/projects/${editing.id}` : "/api/projects";
      const method = editing.id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { success?: boolean; error?: string };

      if (!res.ok || !json.success) {
        setNotice({ type: "err", text: json.error || "บันทึกผลงานไม่สำเร็จ" });
        return;
      }

      setNotice({ type: "ok", text: "บันทึกผลงานเรียบร้อยแล้ว" });
      setEditing(null);
      await reload();
    } catch {
      setNotice({ type: "err", text: "เกิดข้อผิดพลาดระหว่างเชื่อมต่อ API" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !json.success) {
        setNotice({ type: "err", text: json.error || "ลบผลงานไม่สำเร็จ" });
        return;
      }
      setConfirmDeleteId(null);
      setNotice({ type: "ok", text: "ลบผลงานเรียบร้อยแล้ว" });
      await reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--fg-primary)]">
            จัดการผลงานและ Case Study
          </h1>
          <p className="mt-1 text-sm text-[var(--fg-secondary)]">
            รองรับเนื้อหา 2 ภาษา (TH / EN), เขียน Markdown พร้อม Preview และอัปโหลดรูปขึ้น R2
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(emptyDraft());
            setLangTab("th");
            setMdMode("edit");
          }}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent-cobalt)] px-4 text-sm font-medium text-[var(--accent-cobalt-fg)] hover:bg-[var(--accent-cobalt-hover)]"
        >
          <Plus className="h-4 w-4" />
          <span>เพิ่มผลงานใหม่</span>
        </button>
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

      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-6 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6"
        >
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
            <h2 className="text-base font-semibold text-[var(--fg-primary)]">
              {editing.id ? "แก้ไขผลงาน" : "สร้างผลงานใหม่"}
            </h2>
            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setLangTab("th")}
                  className={`rounded px-2.5 py-1 font-medium ${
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
                  className={`rounded px-2.5 py-1 font-medium ${
                    langTab === "en"
                      ? "bg-[var(--bg-subtle)] text-[var(--fg-primary)]"
                      : "text-[var(--fg-muted)]"
                  }`}
                >
                  English
                </button>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                Slug (URL)
              </label>
              <input
                type="text"
                required
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                placeholder="my-saas-platform"
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-mono text-xs text-[var(--fg-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                ปีที่พัฒนา
              </label>
              <input
                type="text"
                value={editing.year}
                onChange={(e) => setEditing({ ...editing, year: e.target.value })}
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-mono text-xs text-[var(--fg-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                ลำดับการแสดงผล (Sort Order)
              </label>
              <input
                type="number"
                value={editing.sortOrder}
                onChange={(e) =>
                  setEditing({ ...editing, sortOrder: Number(e.target.value) })
                }
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-mono text-xs text-[var(--fg-primary)]"
              />
            </div>
          </div>

          {langTab === "th" ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                    ชื่อผลงาน (ภาษาไทย) *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.titleTh}
                    onChange={(e) =>
                      setEditing({ ...editing, titleTh: e.target.value })
                    }
                    className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--fg-primary)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                    บทบาทในโปรเจกต์ (TH)
                  </label>
                  <input
                    type="text"
                    value={editing.roleTh}
                    onChange={(e) =>
                      setEditing({ ...editing, roleTh: e.target.value })
                    }
                    className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--fg-primary)]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  คำอธิบายสรุป (ภาษาไทย) *
                </label>
                <textarea
                  rows={2}
                  required
                  value={editing.summaryTh}
                  onChange={(e) =>
                    setEditing({ ...editing, summaryTh: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--fg-primary)]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                    เนื้อหา Case Study (Markdown — ภาษาไทย)
                  </label>
                  <div className="inline-flex rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setMdMode("edit")}
                      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 ${
                        mdMode === "edit"
                          ? "bg-[var(--bg-subtle)] text-[var(--fg-primary)]"
                          : "text-[var(--fg-muted)]"
                      }`}
                    >
                      <Pencil className="h-3 w-3" />
                      <span>แก้ไข</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMdMode("preview")}
                      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 ${
                        mdMode === "preview"
                          ? "bg-[var(--bg-subtle)] text-[var(--fg-primary)]"
                          : "text-[var(--fg-muted)]"
                      }`}
                    >
                      <Eye className="h-3 w-3" />
                      <span>ตัวอย่าง</span>
                    </button>
                  </div>
                </div>
                {mdMode === "edit" ? (
                  <textarea
                    rows={8}
                    value={editing.contentTh}
                    onChange={(e) =>
                      setEditing({ ...editing, contentTh: e.target.value })
                    }
                    placeholder="## โจทย์ของระบบ&#10;- จุดที่ปรับปรุง..."
                    className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono text-xs text-[var(--fg-primary)]"
                  />
                ) : (
                  <div className="mt-1.5 min-h-[180px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                    <MarkdownRenderer content={editing.contentTh} />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                    Project Title (English)
                  </label>
                  <input
                    type="text"
                    value={editing.titleEn}
                    onChange={(e) =>
                      setEditing({ ...editing, titleEn: e.target.value })
                    }
                    className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--fg-primary)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                    Role (EN)
                  </label>
                  <input
                    type="text"
                    value={editing.roleEn}
                    onChange={(e) =>
                      setEditing({ ...editing, roleEn: e.target.value })
                    }
                    className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--fg-primary)]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  Summary (English)
                </label>
                <textarea
                  rows={2}
                  value={editing.summaryEn}
                  onChange={(e) =>
                    setEditing({ ...editing, summaryEn: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--fg-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  Case Study Markdown (English)
                </label>
                {mdMode === "edit" ? (
                  <textarea
                    rows={8}
                    value={editing.contentEn}
                    onChange={(e) =>
                      setEditing({ ...editing, contentEn: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono text-xs text-[var(--fg-primary)]"
                  />
                ) : (
                  <div className="mt-1.5 min-h-[180px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                    <MarkdownRenderer content={editing.contentEn} />
                  </div>
                )}
              </div>
            </div>
          )}

          <R2UploadField
            label="ภาพปกผลงาน (Cover Image — Cloudflare R2)"
            folder="projects"
            accept="image/jpeg,image/png,image/webp,image/avif"
            value={editing.coverImageUrl}
            onChange={(url) => setEditing({ ...editing, coverImageUrl: url })}
            helperText="รองรับ JPG, PNG, WebP, AVIF ขนาดไม่เกิน 10MB"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                Live Demo URL
              </label>
              <input
                type="url"
                value={editing.demoUrl}
                onChange={(e) =>
                  setEditing({ ...editing, demoUrl: e.target.value })
                }
                placeholder="https://..."
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--fg-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                Source Code URL
              </label>
              <input
                type="url"
                value={editing.repoUrl}
                onChange={(e) =>
                  setEditing({ ...editing, repoUrl: e.target.value })
                }
                placeholder="https://github.com/..."
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--fg-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                เทคโนโลยี (คั่นด้วยลูกน้ำ)
              </label>
              <input
                type="text"
                value={editing.technologiesText}
                onChange={(e) =>
                  setEditing({ ...editing, technologiesText: e.target.value })
                }
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--fg-primary)]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-[var(--border-subtle)] pt-4 text-sm">
            <label className="inline-flex items-center gap-2 text-[var(--fg-secondary)]">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) =>
                  setEditing({ ...editing, published: e.target.checked })
                }
              />
              <span>เผยแพร่บนหน้าเว็บ (Published)</span>
            </label>
            <label className="inline-flex items-center gap-2 text-[var(--fg-secondary)]">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) =>
                  setEditing({ ...editing, featured: e.target.checked })
                }
              />
              <span>ปักหมุดเป็นผลงานเด่น (Featured)</span>
            </label>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent-cobalt)] px-5 text-sm font-medium text-[var(--accent-cobalt-fg)] hover:bg-[var(--accent-cobalt-hover)] disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? "กำลังบันทึก..." : "บันทึกผลงาน"}</span>
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="h-10 rounded-md border border-[var(--border-subtle)] px-4 text-sm text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
            >
              ยกเลิก
            </button>
          </div>
        </form>
      )}

      {/* List */}
      <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        {projects.length === 0 ? (
          <p className="px-5 py-12 text-center text-sm text-[var(--fg-muted)]">
            ยังไม่มีผลงานในฐานข้อมูล กดปุ่ม &quot;เพิ่มผลงานใหม่&quot; ด้านบนเพื่อเริ่มต้น
          </p>
        ) : (
          projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-[var(--fg-primary)]">
                    {project.titleTh}
                  </h3>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[11px] ${
                      project.published
                        ? "bg-[var(--status-emerald-soft)] text-[var(--fg-primary)]"
                        : "bg-[var(--bg-subtle)] text-[var(--fg-muted)]"
                    }`}
                  >
                    {project.published ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-[var(--fg-muted)]">
                  /projects/{project.slug} · {project.year}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(toDraft(project))}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>แก้ไข</span>
                </button>
                {confirmDeleteId === project.id ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleDelete(project.id)}
                      className="h-8 rounded-md bg-[var(--status-danger)] px-2.5 text-xs font-medium text-white"
                    >
                      ยืนยันลบ
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="h-8 rounded-md border border-[var(--border-subtle)] px-2 text-xs text-[var(--fg-muted)]"
                    >
                      ยกเลิก
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(project.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--fg-muted)] hover:text-[var(--status-danger)]"
                    title="ลบผลงาน"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
