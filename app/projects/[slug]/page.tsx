import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "broken") {
    throw new Error("This project encountered a demo error.");
  }

  // Demo delay so loading.tsx can be seen.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-4xl font-bold text-blue-700">
          {project.name}
        </h1>
        <p className="mb-8 text-lg leading-8 text-gray-600">
          {project.description}
        </p>
        <FavoriteButton />
        <Link
          href="/projects"
          className="font-semibold text-blue-700 hover:underline"
        >
          ← Back to projects
        </Link>
      </div>
    </main>
  );
}
