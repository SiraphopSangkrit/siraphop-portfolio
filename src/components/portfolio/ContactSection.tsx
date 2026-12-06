"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, FileText, Mail, Send } from "lucide-react";
import type { InquiryType, SiteSettingsRecord } from "@/lib/db/schema";
import { UI_COPY, pickLocalized } from "@/lib/i18n";
import { useLocaleTheme } from "@/components/providers/LocaleThemeProvider";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";

interface ContactSectionProps {
  settings: SiteSettingsRecord;
  turnstileSiteKey?: string;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          theme?: "light" | "dark" | "auto";
        }
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export function ContactSection({
  settings,
  turnstileSiteKey,
}: ContactSectionProps) {
  const { locale, theme } = useLocaleTheme();
  const t = UI_COPY[locale].contact;

  const [copied, setCopied] = useState(false);
  const [inquiryType, setInquiryType] = useState<InquiryType>("employment");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyOrBudget, setCompanyOrBudget] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileRef.current) return;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileRef.current || widgetIdRef.current) return;
      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: turnstileSiteKey,
        theme,
        callback: (token: string) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = renderWidget;
    document.head.appendChild(script);
  }, [turnstileSiteKey, theme]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          name,
          email,
          companyOrBudget,
          subject,
          message,
          turnstileToken: turnstileToken || undefined,
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !result.success) {
        setFeedback({
          type: "error",
          text:
            result.error ||
            (locale === "th"
              ? "ไม่สามารถส่งข้อความได้ กรุณาตรวจสอบข้อมูลอีกครั้ง"
              : "Could not send message. Please check your details and try again."),
        });
        return;
      }

      setFeedback({ type: "success", text: t.form.success });
      setName("");
      setEmail("");
      setCompanyOrBudget("");
      setSubject("");
      setMessage("");
      setTurnstileToken("");
      if (window.turnstile && widgetIdRef.current) {
        window.turnstile.reset(widgetIdRef.current);
      }
    } catch {
      setFeedback({
        type: "error",
        text:
          locale === "th"
            ? "เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่อีกครั้ง"
            : "Network error. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const availability = pickLocalized(
    settings.availabilityLabelTh,
    settings.availabilityLabelEn,
    locale
  );

  const inquiryOptions: { value: InquiryType; label: string }[] = [
    { value: "employment", label: t.form.types.employment },
    { value: "freelance", label: t.form.types.freelance },
    { value: "general", label: t.form.types.general },
  ];

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-[1160px] border-x border-[var(--border-subtle)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left column: Direct Channels & Resume */}
          <div className="flex flex-col justify-between px-5 py-14 sm:px-8 sm:py-16 lg:col-span-5 lg:border-r lg:border-[var(--border-subtle)]">
            <div>
              <h2 className="text-balance text-2xl font-medium text-[var(--fg-primary)] sm:text-3xl">
                {t.heading}
              </h2>
              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--fg-secondary)]">
                {t.description}
              </p>

              {settings.availableForWork && (
                <div className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--fg-secondary)]">
                  <span
                    className="h-2 w-2 rounded-full bg-[var(--status-emerald)]"
                    aria-hidden="true"
                  />
                  <span>{availability}</span>
                </div>
              )}
            </div>

            <div className="mt-10 space-y-3 border-t border-[var(--border-subtle)] pt-8">
              <p className="font-mono text-xs text-[var(--fg-muted)]">
                {t.directChannels}
              </p>

              <div className="flex items-center justify-between gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex min-w-0 items-center gap-3 text-sm text-[var(--fg-primary)] hover:text-[var(--accent-cobalt)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                  <span className="truncate font-mono text-xs">{settings.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--status-emerald)]" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>{t.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {settings.githubUrl && (
                  <a
                    href={settings.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                )}

                {settings.linkedinUrl && (
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>

              {settings.resumeUrl && (
                <a
                  href={settings.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--fg-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <FileText className="h-4 w-4 text-[var(--fg-secondary)]" />
                  <span>{UI_COPY[locale].hero.downloadResume}</span>
                </a>
              )}
            </div>
          </div>

          {/* Right column: Contact Form -> PostgreSQL Inbox */}
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-14 sm:px-8 sm:py-16 lg:col-span-7 lg:border-t-0">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <span className="block text-xs font-medium text-[var(--fg-secondary)]">
                  {t.form.inquiryType}
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {inquiryOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setInquiryType(option.value)}
                      className={`rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        inquiryType === option.value
                          ? "border-[var(--accent-cobalt)] bg-[var(--accent-cobalt-soft)] text-[var(--fg-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[var(--fg-secondary)]"
                  >
                    {t.form.name}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.form.namePlaceholder}
                    className="mt-2 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[var(--fg-secondary)]"
                  >
                    {t.form.email}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.form.emailPlaceholder}
                    className="mt-2 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[var(--fg-secondary)]"
                  >
                    {t.form.subject}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    minLength={2}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.form.subjectPlaceholder}
                    className="mt-2 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-medium text-[var(--fg-secondary)]"
                  >
                    {t.form.companyOrBudget}
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={companyOrBudget}
                    onChange={(e) => setCompanyOrBudget(e.target.value)}
                    placeholder={t.form.companyOrBudgetPlaceholder}
                    className="mt-2 h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[var(--fg-secondary)]"
                >
                  {t.form.message}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  minLength={10}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.form.messagePlaceholder}
                  className="mt-2 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                />
              </div>

              {turnstileSiteKey && <div ref={turnstileRef} className="pt-1" />}

              {feedback && (
                <div
                  role="status"
                  className={`rounded-md border px-4 py-3 text-sm ${
                    feedback.type === "success"
                      ? "border-[var(--status-emerald)]/40 bg-[var(--status-emerald-soft)] text-[var(--fg-primary)]"
                      : "border-[var(--status-danger)]/40 bg-[var(--status-danger-soft)] text-[var(--fg-primary)]"
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[var(--accent-cobalt)] px-6 text-sm font-medium text-[var(--accent-cobalt-fg)] transition-colors hover:bg-[var(--accent-cobalt-hover)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? t.form.submitting : t.form.submit}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
