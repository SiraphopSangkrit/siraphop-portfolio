"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Archive, CheckCircle2, Mail, Trash2 } from "lucide-react";
import type { ContactMessageRecord, MessageStatus } from "@/lib/db/schema";

interface MessagesWorkspaceProps {
  initialMessages: ContactMessageRecord[];
}

export function MessagesWorkspace({ initialMessages }: MessagesWorkspaceProps) {
  const router = useRouter();
  const [messages, setMessages] = useState<ContactMessageRecord[]>(initialMessages);
  const [filter, setFilter] = useState<"all" | MessageStatus>("all");
  const [selectedId, setSelectedId] = useState<string | null>(
    initialMessages[0]?.id ?? null
  );

  const filtered =
    filter === "all" ? messages : messages.filter((m) => m.status === filter);
  const selected =
    filtered.find((m) => m.id === selectedId) ?? filtered[0] ?? null;

  const updateStatus = async (id: string, status: MessageStatus) => {
    const res = await fetch(`/api/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status } : m))
      );
      router.refresh();
    }
  };

  const deleteMessage = async (id: string) => {
    const res = await fetch(`/api/messages/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
      if (selectedId === id) setSelectedId(null);
      router.refresh();
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--fg-primary)]">
            กล่องข้อความติดต่องาน
          </h1>
          <p className="mt-1 text-sm text-[var(--fg-secondary)]">
            ข้อความจากหน้าพอร์ตโฟลิโอที่ผ่านการกรอง Cloudflare Turnstile และบันทึกใน PostgreSQL
          </p>
        </div>

        <div className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-xs">
          {(["all", "unread", "read", "archived"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded px-3 py-1.5 font-medium capitalize ${
                filter === status
                  ? "bg-[var(--bg-subtle)] text-[var(--fg-primary)]"
                  : "text-[var(--fg-muted)]"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-16 text-center text-sm text-[var(--fg-muted)]">
          ไม่มีข้อความในหมวดหมู่นี้
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:col-span-5">
            {filtered.map((msg) => (
              <button
                key={msg.id}
                type="button"
                onClick={() => {
                  setSelectedId(msg.id);
                  if (msg.status === "unread") {
                    void updateStatus(msg.id, "read");
                  }
                }}
                className={`w-full px-4 py-3.5 text-left transition-colors ${
                  selected?.id === msg.id
                    ? "bg-[var(--bg-subtle)]"
                    : "hover:bg-[var(--bg-subtle)]/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 truncate text-sm font-medium text-[var(--fg-primary)]">
                    {msg.status === "unread" && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-cobalt)]" />
                    )}
                    <span className="truncate">{msg.name}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-[var(--fg-muted)]">
                    {msg.inquiryType}
                  </span>
                </div>
                <p className="mt-1 truncate text-xs text-[var(--fg-secondary)]">
                  {msg.subject}
                </p>
              </button>
            ))}
          </div>

          {selected && (
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-[var(--fg-primary)]">
                    {selected.subject}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--fg-secondary)]">
                    จาก {selected.name} ({selected.email})
                    {selected.companyOrBudget ? ` · ${selected.companyOrBudget}` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[var(--accent-cobalt)] px-3 text-xs font-medium text-[var(--accent-cobalt-fg)]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>ตอบกลับอีเมล</span>
                  </a>
                  {selected.status !== "read" && (
                    <button
                      type="button"
                      onClick={() => void updateStatus(selected.id, "read")}
                      className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 text-xs"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>อ่านแล้ว</span>
                    </button>
                  )}
                  {selected.status !== "archived" && (
                    <button
                      type="button"
                      onClick={() => void updateStatus(selected.id, "archived")}
                      className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 text-xs"
                    >
                      <Archive className="h-3.5 w-3.5" />
                      <span>เก็บถาวร</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void deleteMessage(selected.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--fg-muted)] hover:text-[var(--status-danger)]"
                    title="ลบข้อความ"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-5 whitespace-pre-line text-sm leading-relaxed text-[var(--fg-secondary)]">
                {selected.message}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
