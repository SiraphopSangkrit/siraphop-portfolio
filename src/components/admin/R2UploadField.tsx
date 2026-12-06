"use client";

import { useRef, useState } from "react";
import { FileText, Trash2, UploadCloud } from "lucide-react";

interface R2UploadFieldProps {
  label: string;
  folder: "projects" | "avatar" | "resume";
  accept: string;
  value: string;
  onChange: (url: string) => void;
  helperText?: string;
}

export function R2UploadField({
  label,
  folder,
  accept,
  value,
  onChange,
  helperText,
}: R2UploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadFile = async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const result = (await res.json()) as {
        success?: boolean;
        data?: { url: string };
        error?: string;
      };

      if (!res.ok || !result.success || !result.data?.url) {
        setError(result.error || "อัปโหลดไม่สำเร็จ");
        return;
      }

      onChange(result.data.url);
    } catch {
      setError("เกิดข้อผิดพลาดระหว่างอัปโหลดไฟล์");
    } finally {
      setUploading(false);
    }
  };

  const isPdf = value.toLowerCase().endsWith(".pdf") || folder === "resume";

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-[var(--fg-secondary)]">
        {label}
      </label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files?.[0];
          if (file) void uploadFile(file);
        }}
        className={`rounded-md border border-dashed p-4 transition-colors ${
          dragOver
            ? "border-[var(--accent-cobalt)] bg-[var(--accent-cobalt-soft)]"
            : "border-[var(--border-strong)] bg-[var(--bg-canvas)]"
        }`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <UploadCloud className="h-5 w-5 shrink-0 text-[var(--fg-muted)]" />
            <div className="text-xs text-[var(--fg-secondary)]">
              <p className="font-medium text-[var(--fg-primary)]">
                {uploading
                  ? "กำลังอัปโหลดขึ้น Cloudflare R2..."
                  : "ลากไฟล์มาวางที่นี่ หรือคลิกเพื่อเลือกไฟล์"}
              </p>
              {helperText && (
                <p className="mt-0.5 text-[var(--fg-muted)]">{helperText}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void uploadFile(file);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="h-8 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--fg-primary)] transition-colors hover:bg-[var(--bg-subtle)] disabled:opacity-50"
            >
              เลือกไฟล์
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--fg-muted)] hover:text-[var(--status-danger)]"
                title="ล้างไฟล์"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {value && (
          <div className="mt-3 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-3">
            {isPdf ? (
              <div className="flex items-center gap-2 text-xs text-[var(--fg-primary)]">
                <FileText className="h-4 w-4 text-[var(--accent-cobalt)]" />
                <a
                  href={value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono underline"
                >
                  {value}
                </a>
              </div>
            ) : (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={value}
                  alt={label}
                  className="h-14 w-20 rounded border border-[var(--border-subtle)] object-cover"
                />
                <span className="truncate font-mono text-xs text-[var(--fg-muted)]">
                  {value}
                </span>
              </>
            )}
          </div>
        )}
      </div>

      {error && <p className="text-xs text-[var(--status-danger)]">{error}</p>}
    </div>
  );
}
