import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects | My Personal Site",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-4xl font-bold text-blue-700">My Projects</h1>

        <div className="space-y-4">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="block rounded-xl border bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <h2 className="mb-2 text-xl font-semibold">{project.name}</h2>
              <p className="text-gray-600">{project.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
