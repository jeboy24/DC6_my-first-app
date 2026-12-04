"use client";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="min-h-screen bg-red-50 p-8">
      <div className="mx-auto max-w-3xl rounded-xl border border-red-200 bg-white p-8">
        <h1 className="mb-3 text-3xl font-bold text-red-700">
          Projects could not load
        </h1>
        <p className="mb-6 text-red-600">{error.message}</p>
        <button
          type="button"
          onClick={retry}
          className="rounded-lg bg-red-700 px-5 py-3 font-semibold text-white hover:bg-red-800"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
