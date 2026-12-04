import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-4xl font-bold text-blue-700">
          Project Not Found
        </h1>
        <p className="mb-6 text-gray-600">
          This projects page does not match any project in my collection.
        </p>
        <Link href="/" className="font-semibold text-blue-700 hover:underline">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
