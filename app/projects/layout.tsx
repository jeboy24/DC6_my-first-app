export default function ProjectsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <section>
      <header className="border-b border-blue-100 bg-blue-50 px-8 py-3">
        <p className="mx-auto max-w-3xl font-semibold text-blue-700">
          Project Showcase
        </p>
      </header>
      {children}
    </section>
  );
}
