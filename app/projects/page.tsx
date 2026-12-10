import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export const metadata = {
  title: "Projects | My Personal Site",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-4xl font-bold text-blue-700">My Projects</h1>

        <ProjectSearch projects={projects} />
      </div>
    </main>
  );
}
