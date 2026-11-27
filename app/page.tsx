
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 px-8 py-16">
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 font-semibold text-blue-600">
          WELCOME TO MY PERSONAL WEBSITE
        </p>

        <h1 className="mb-6 text-5xl font-bold text-gray-900">
          Hello, I'm James Aaron S. Asur!
        </h1>

        <p className="mb-8 text-lg leading-8 text-gray-600">
          I am a student passionate about technology, and web development.
        </p>

        <Link
          href="/projects"
          className="inline-block rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
        >
          See My Projects →
        </Link>
      </div>
    </main>
  );
}
