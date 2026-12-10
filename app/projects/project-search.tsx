"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

type ProjectSearchProps = {
  projects: Project[];
};

export default function ProjectSearch({ projects }: ProjectSearchProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description} ${project.slug}`
      .toLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <div>
      <label htmlFor="project-search" className="sr-only">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search projects..."
        className="mb-6 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      />

      {filteredProjects.length > 0 ? (
        <div className="space-y-4">
          {filteredProjects.map((project) => (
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
      ) : (
        <p role="status" className="rounded-xl border bg-white p-6 text-gray-600">
          No projects found.
        </p>
      )}
    </div>
  );
}
