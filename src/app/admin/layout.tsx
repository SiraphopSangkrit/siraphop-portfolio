import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth-guard";
import { getUnreadMessagesCount } from "@/lib/data/portfolio";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/login?callbackUrl=/admin");
  }

  const unreadCount = await getUnreadMessagesCount();

  return (
    <AdminShell
      userEmail={session.user.email}
      userName={session.user.name}
      unreadCount={unreadCount}
    >
      <QueryProvider>{children}</QueryProvider>
    </AdminShell>
  );
}
