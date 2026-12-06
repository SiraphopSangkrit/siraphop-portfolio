"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import type { SkillCategory, SkillRecord } from "@/lib/db/schema";

interface SkillsWorkspaceProps {
  initialSkills: SkillRecord[];
}

const CATEGORIES: { value: SkillCategory; label: string }[] = [
  { value: "frontend", label: "Frontend & Product UI" },
  { value: "backend", label: "Backend & PostgreSQL" },
  { value: "cloud_devops", label: "Cloudflare & DevOps" },
  { value: "tools", label: "Workflow & Tooling" },
];

export function SkillsWorkspace({ initialSkills }: SkillsWorkspaceProps) {
  const router = useRouter();
  const [skills, setSkills] = useState<SkillRecord[]>(initialSkills);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<SkillCategory>("frontend");
  const [featured, setFeatured] = useState(true);
  const [saving, setSaving] = useState(false);

  const reload = async () => {
    const res = await fetch("/api/skills");
    const json = (await res.json()) as { success?: boolean; data?: SkillRecord[] };
    if (json.success && json.data) {
      setSkills(json.data);
    }
    router.refresh();
  };

  const handleAdd = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          category,
          featured,
          sortOrder: skills.filter((s) => s.category === category).length,
        }),
      });
      if (res.ok) {
        setName("");
        await reload();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/skills/${id}`, { method: "DELETE" });
    if (res.ok) {
      await reload();
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="border-b border-[var(--border-subtle)] pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--fg-primary)]">
          จัดการความเชี่ยวชาญและสแต็ก
        </h1>
        <p className="mt-1 text-sm text-[var(--fg-secondary)]">
          จัดหมวดหมู่เทคโนโลยีที่ใช้จริง แสดงผลเป็นเมทริกซ์บนหน้าพอร์ตโฟลิโอ
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="flex flex-col gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label className="block text-xs font-medium text-[var(--fg-secondary)]">
            ชื่อเทคโนโลยี
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="เช่น Drizzle ORM, Cloudflare Workers"
            className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
          />
        </div>
        <div className="sm:w-52">
          <label className="block text-xs font-medium text-[var(--fg-secondary)]">
            หมวดหมู่
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as SkillCategory)}
            className="mt-1.5 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <label className="inline-flex h-10 items-center gap-2 px-2 text-xs text-[var(--fg-secondary)]">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
          />
          <span>สแต็กหลัก</span>
        </label>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md bg-[var(--accent-cobalt)] px-4 text-sm font-medium text-[var(--accent-cobalt-fg)]"
        >
          <Plus className="h-4 w-4" />
          <span>เพิ่ม</span>
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {CATEGORIES.map((cat) => {
          const items = skills.filter((s) => s.category === cat.value);
          return (
            <div
              key={cat.value}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
                {cat.label}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {items.length === 0 ? (
                  <span className="text-xs text-[var(--fg-muted)]">ยังไม่มีรายการ</span>
                ) : (
                  items.map((skill) => (
                    <span
                      key={skill.id}
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs text-[var(--fg-primary)]"
                    >
                      <span>{skill.name}</span>
                      <button
                        type="button"
                        onClick={() => void handleDelete(skill.id)}
                        className="text-[var(--fg-muted)] hover:text-[var(--status-danger)]"
                        aria-label={`Delete ${skill.name}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
