
export const metadata = {
  title: "Projects | My Personal Site",
};

const projects = [
  {
    id: 1,
    name: "My First Website",
    description: "A simple website built using HTML and CSS.",
  },
  {
    id: 2,
    name: "Personal Portfolio",
    description: "A website introducing myself and my skills.",
  },
  {
    id: 3,
    name: "Student Dashboard",
    description: "A dashboard concept for organizing school tasks.",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-4xl font-bold text-blue-700">
          My Projects
        </h1>

        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl border bg-white p-6 shadow-sm"
            >
              <h2 className="mb-2 text-xl font-semibold">
                {project.name}
              </h2>

              <p className="text-gray-600">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
