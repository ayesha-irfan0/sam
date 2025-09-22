import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "NatureEscape",
  description: "Exploring the beauty of nature and hidden escapes",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-green-50 text-gray-900">
        <header className="bg-white shadow-sm">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
            <h1 className="font-extrabold text-2xl text-green-700">NatureEscape</h1>
            <div className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-green-700">Home</Link>
              <Link href="/about" className="hover:text-green-700">About</Link>
              <Link href="/contact" className="hover:text-green-700">Contact</Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
