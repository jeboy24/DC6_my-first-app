import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-4xl font-bold">Page Not Found</h1>
        <p className="mb-6 text-gray-600">
          That page does not exist, or it is not one of my projects.
        </p>
        <Link href="/" className="font-semibold text-blue-700 hover:underline">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
