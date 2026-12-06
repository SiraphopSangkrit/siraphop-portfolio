import { getAllExperiencesAdmin } from "@/lib/data/portfolio";
import { ExperienceWorkspace } from "@/components/admin/ExperienceWorkspace";

export const dynamic = "force-dynamic";

export default async function AdminExperiencePage() {
  const experiences = await getAllExperiencesAdmin();
  return <ExperienceWorkspace initialExperiences={experiences} />;
}
