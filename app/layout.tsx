
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "James Aaron Asur | My Personal Site",
  description: "A personal website built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">

        {/* Navigation Bar */}
        <nav className="flex items-center justify-between bg-blue-700 px-8 py-5 text-white shadow-md">
          <h1 className="text-xl font-bold">
            My Portfolio
          </h1>

          <div className="flex gap-6 font-medium">
            <Link href="/" className="hover:text-blue-200">
              Home
            </Link>

            <Link href="/about" className="hover:text-blue-200">
              About
            </Link>

            <Link href="/projects" className="hover:text-blue-200">
              Projects
            </Link>
          </div>
        </nav>

        {/* Page Content */}
        {children}

        {/* Footer */}
        <footer className="bg-gray-900 p-6 text-center text-white">
              <p>© 2026 James Aaron Asur. All rights reserved.</p>
        </footer>

      </body>
    </html>
  );
}
