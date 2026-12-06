import { getSiteSettings } from "@/lib/data/portfolio";
import { SettingsWorkspace } from "@/components/admin/SettingsWorkspace";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settingsRes = await getSiteSettings();
  return <SettingsWorkspace initialSettings={settingsRes.data} />;
}
