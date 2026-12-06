import { getAllProjectsAdmin } from "@/lib/data/portfolio";
import { ProjectsWorkspace } from "@/components/admin/ProjectsWorkspace";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const projects = await getAllProjectsAdmin();
  return <ProjectsWorkspace initialProjects={projects} />;
}
