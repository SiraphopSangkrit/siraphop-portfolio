import { getContactMessagesAdmin } from "@/lib/data/portfolio";
import { MessagesWorkspace } from "@/components/admin/MessagesWorkspace";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const messages = await getContactMessagesAdmin();
  return <MessagesWorkspace initialMessages={messages} />;
}
