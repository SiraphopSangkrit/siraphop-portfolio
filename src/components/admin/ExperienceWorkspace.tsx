"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import type { ExperienceRecord } from "@/lib/db/schema";

interface ExperienceWorkspaceProps {
  initialExperiences: ExperienceRecord[];
}

interface ExperienceDraft {
  id?: string;
  companyTh: string;
  companyEn: string;
  positionTh: string;
  positionEn: string;
  locationTh: string;
  locationEn: string;
  descriptionTh: string;
  descriptionEn: string;
  achievementsThText: string;
  achievementsEnText: string;
  technologiesText: string;
  startDate: string;
  endDate: string;
  current: boolean;
  published: boolean;
  sortOrder: number;
}

function emptyDraft(): ExperienceDraft {
  return {
    companyTh: "",
    companyEn: "",
    positionTh: "Software Developer",
    positionEn: "Software Developer",
    locationTh: "ประเทศไทย",
    locationEn: "Thailand",
    descriptionTh: "",
    descriptionEn: "",
    achievementsThText: "",
    achievementsEnText: "",
    technologiesText: "TypeScript, Next.js, PostgreSQL",
    startDate: "2024-01",
    endDate: "",
    current: true,
    published: true,
    sortOrder: 0,
  };
}

function toDraft(exp: ExperienceRecord): ExperienceDraft {
  return {
    id: exp.id,
    companyTh: exp.companyTh,
    companyEn: exp.companyEn,
    positionTh: exp.positionTh,
    positionEn: exp.positionEn,
    locationTh: exp.locationTh,
    locationEn: exp.locationEn,
    descriptionTh: exp.descriptionTh,
    descriptionEn: exp.descriptionEn,
    achievementsThText: (exp.achievementsTh ?? []).join("\n"),
    achievementsEnText: (exp.achievementsEn ?? []).join("\n"),
    technologiesText: (exp.technologies ?? []).join(", "),
    startDate: exp.startDate,
    endDate: exp.endDate ?? "",
    current: exp.current,
    published: exp.published,
    sortOrder: exp.sortOrder,
  };
}

export function ExperienceWorkspace({
  initialExperiences,
}: ExperienceWorkspaceProps) {
  const router = useRouter();
  const [items, setItems] = useState<ExperienceRecord[]>(initialExperiences);
  const [editing, setEditing] = useState<ExperienceDraft | null>(null);
  const [langTab, setLangTab] = useState<"th" | "en">("th");
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const reload = async () => {
    const res = await fetch("/api/experiences?scope=admin");
    const json = (await res.json()) as { success?: boolean; data?: ExperienceRecord[] };
    if (json.success && json.data) {
      setItems(json.data);
    }
    router.refresh();
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing) return;
    setSaving(true);
    setNotice(null);

    const payload = {
      companyTh: editing.companyTh,
      companyEn: editing.companyEn,
      positionTh: editing.positionTh,
      positionEn: editing.positionEn,
      locationTh: editing.locationTh,
      locationEn: editing.locationEn,
      descriptionTh: editing.descriptionTh,
      descriptionEn: editing.descriptionEn,
      achievementsTh: editing.achievementsThText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      achievementsEn: editing.achievementsEnText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      technologies: editing.technologiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      startDate: editing.startDate,
      endDate: editing.current ? null : editing.endDate || null,
      current: editing.current,
      published: editing.published,
      sortOrder: Number(editing.sortOrder) || 0,
    };

    try {
      const url = editing.id
        ? `/api/experiences/${editing.id}`
        : "/api/experiences";
      const method = editing.id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !json.success) {
        setNotice({ type: "err", text: json.error || "บันทึกข้อมูลไม่สำเร็จ" });
        return;
      }
      setNotice({ type: "ok", text: "บันทึกประวัติการทำงานเรียบร้อยแล้ว" });
      setEditing(null);
      await reload();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/experiences/${id}`, { method: "DELETE" });
      if (res.ok) {
        setConfirmDeleteId(null);
        setNotice({ type: "ok", text: "ลบรายการเรียบร้อยแล้ว" });
        await reload();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--fg-primary)]">
            จัดการประสบการณ์ทำงาน
          </h1>
          <p className="mt-1 text-sm text-[var(--fg-secondary)]">
            เพิ่ม แก้ไข และจัดลำดับประวัติการทำงานแบบ 2 ภาษา
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(emptyDraft());
            setLangTab("th");
          }}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent-cobalt)] px-4 text-sm font-medium text-[var(--accent-cobalt-fg)] hover:bg-[var(--accent-cobalt-hover)]"
        >
          <Plus className="h-4 w-4" />
          <span>เพิ่มประสบการณ์</span>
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
          className="space-y-5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6"
        >
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
            <h2 className="text-base font-semibold text-[var(--fg-primary)]">
              {editing.id ? "แก้ไขประสบการณ์" : "เพิ่มประสบการณ์ใหม่"}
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
                  ภาษาไทย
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--fg-muted)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {langTab === "th" ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                    ตำแหน่ง (TH) *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.positionTh}
                    onChange={(e) =>
                      setEditing({ ...editing, positionTh: e.target.value })
                    }
                    className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                    บริษัท / องค์กร (TH) *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.companyTh}
                    onChange={(e) =>
                      setEditing({ ...editing, companyTh: e.target.value })
                    }
                    className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                    สถานที่ (TH)
                  </label>
                  <input
                    type="text"
                    value={editing.locationTh}
                    onChange={(e) =>
                      setEditing({ ...editing, locationTh: e.target.value })
                    }
                    className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  รายละเอียดหน้าที่ (TH)
                </label>
                <textarea
                  rows={3}
                  value={editing.descriptionTh}
                  onChange={(e) =>
                    setEditing({ ...editing, descriptionTh: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  ผลงานเด่น (TH — 1 บรรทัดต่อ 1 ข้อ)
                </label>
                <textarea
                  rows={4}
                  value={editing.achievementsThText}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      achievementsThText: e.target.value,
                    })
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
                    Position (EN)
                  </label>
                  <input
                    type="text"
                    value={editing.positionEn}
                    onChange={(e) =>
                      setEditing({ ...editing, positionEn: e.target.value })
                    }
                    className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                    Company (EN)
                  </label>
                  <input
                    type="text"
                    value={editing.companyEn}
                    onChange={(e) =>
                      setEditing({ ...editing, companyEn: e.target.value })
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
                    value={editing.locationEn}
                    onChange={(e) =>
                      setEditing({ ...editing, locationEn: e.target.value })
                    }
                    className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  Description (EN)
                </label>
                <textarea
                  rows={3}
                  value={editing.descriptionEn}
                  onChange={(e) =>
                    setEditing({ ...editing, descriptionEn: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                  Achievements (EN — one per line)
                </label>
                <textarea
                  rows={4}
                  value={editing.achievementsEnText}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      achievementsEnText: e.target.value,
                    })
                  }
                  className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                เริ่มงาน (YYYY-MM)
              </label>
              <input
                type="month"
                required
                value={editing.startDate}
                onChange={(e) =>
                  setEditing({ ...editing, startDate: e.target.value })
                }
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                สิ้นสุด (YYYY-MM)
              </label>
              <input
                type="month"
                disabled={editing.current}
                value={editing.endDate}
                onChange={(e) =>
                  setEditing({ ...editing, endDate: e.target.value })
                }
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-mono text-xs disabled:opacity-40"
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
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--fg-secondary)]">
                Sort Order
              </label>
              <input
                type="number"
                value={editing.sortOrder}
                onChange={(e) =>
                  setEditing({ ...editing, sortOrder: Number(e.target.value) })
                }
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-mono text-xs"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <label className="inline-flex items-center gap-2 text-[var(--fg-secondary)]">
              <input
                type="checkbox"
                checked={editing.current}
                onChange={(e) =>
                  setEditing({ ...editing, current: e.target.checked })
                }
              />
              <span>กำลังทำงานอยู่ที่นี่ (Present)</span>
            </label>
            <label className="inline-flex items-center gap-2 text-[var(--fg-secondary)]">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) =>
                  setEditing({ ...editing, published: e.target.checked })
                }
              />
              <span>แสดงบนหน้าเว็บ</span>
            </label>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent-cobalt)] px-5 text-sm font-medium text-[var(--accent-cobalt-fg)]"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? "กำลังบันทึก..." : "บันทึกประสบการณ์"}</span>
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="h-10 rounded-md border border-[var(--border-subtle)] px-4 text-sm text-[var(--fg-secondary)]"
            >
              ยกเลิก
            </button>
          </div>
        </form>
      )}

      <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        {items.length === 0 ? (
          <p className="px-5 py-12 text-center text-sm text-[var(--fg-muted)]">
            ยังไม่มีข้อมูลประสบการณ์ทำงาน
          </p>
        ) : (
          items.map((exp) => (
            <div
              key={exp.id}
              className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="text-sm font-semibold text-[var(--fg-primary)]">
                  {exp.positionTh} — {exp.companyTh}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-[var(--fg-muted)] tabular-nums">
                  {exp.startDate} — {exp.current ? "Present" : exp.endDate || ""}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(toDraft(exp))}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>แก้ไข</span>
                </button>
                {confirmDeleteId === exp.id ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleDelete(exp.id)}
                      className="h-8 rounded-md bg-[var(--status-danger)] px-2.5 text-xs font-medium text-white"
                    >
                      ยืนยันลบ
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="h-8 rounded-md border border-[var(--border-subtle)] px-2 text-xs"
                    >
                      ยกเลิก
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(exp.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--fg-muted)] hover:text-[var(--status-danger)]"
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
