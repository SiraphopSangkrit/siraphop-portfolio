import { getSkills } from "@/lib/data/portfolio";
import { SkillsWorkspace } from "@/components/admin/SkillsWorkspace";

export const dynamic = "force-dynamic";

export default async function AdminSkillsPage() {
  const skillsRes = await getSkills();
  return <SkillsWorkspace initialSkills={skillsRes.data} />;
}
