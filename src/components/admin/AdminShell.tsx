"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  Settings,
  Wrench,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

interface AdminShellProps {
  userEmail: string;
  userName: string;
  unreadCount: number;
  children: React.ReactNode;
}

export function AdminShell({
  userEmail,
  userName,
  unreadCount,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { href: "/admin", label: "ภาพรวม", icon: LayoutDashboard, exact: true },
    { href: "/admin/projects", label: "ผลงาน (Projects)", icon: FolderKanban },
    { href: "/admin/experience", label: "ประสบการณ์", icon: Briefcase },
    { href: "/admin/skills", label: "ความเชี่ยวชาญ", icon: Wrench },
    {
      href: "/admin/messages",
      label: "ข้อความติดต่อ",
      icon: Inbox,
      badge: unreadCount,
    },
    { href: "/admin/settings", label: "โปรไฟล์ & Resume", icon: Settings },
  ];

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--fg-primary)] lg:grid lg:grid-cols-[248px_1fr]">
      {/* Sidebar */}
      <aside className="flex flex-col justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:min-h-screen lg:border-r lg:border-b-0">
        <div>
          <div className="flex h-16 items-center justify-between border-b border-[var(--border-subtle)] px-5">
            <Link href="/admin" className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-[var(--fg-primary)]">
                Portfolio CMS
              </span>
              <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                PostgreSQL · R2
              </span>
            </Link>
            <Link
              href="/"
              target="_blank"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
              title="ดูหน้าเว็บจริง"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>

          <nav aria-label="Admin navigation" className="flex gap-1 overflow-x-auto p-3 lg:flex-col">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex shrink-0 items-center justify-between gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--bg-subtle)] text-[var(--fg-primary)]"
                      : "text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)]/60 hover:text-[var(--fg-primary)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[var(--fg-muted)]" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge ? (
                    <span className="rounded-full bg-[var(--accent-cobalt)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent-cobalt-fg)] tabular-nums">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden border-t border-[var(--border-subtle)] p-4 lg:block">
          <div className="mb-3">
            <p className="truncate text-sm font-medium text-[var(--fg-primary)]">
              {userName}
            </p>
            <p className="truncate font-mono text-[11px] text-[var(--fg-muted)]">
              {userEmail}
            </p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>ออกจากระบบ</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 sm:px-8">
          <p className="font-mono text-xs text-[var(--fg-muted)]">{pathname}</p>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
            >
              <span>เปิดหน้าเว็บจริง</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--fg-secondary)] lg:hidden"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>ออก</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
