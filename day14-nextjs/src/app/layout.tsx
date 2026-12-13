
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Explore Destinations",
  description: "Discover beautiful travel destinations around the world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="bg-blue-900 px-8 py-5 text-white">
          <nav className="mx-auto flex max-w-6xl items-center justify-between">
            <Link href="/" className="text-2xl font-bold">
              Travel Explorer
            </Link>

            <Link href="/destinations" className="font-medium hover:text-blue-200">
              Destinations
            </Link>
          </nav>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="bg-gray-900 px-6 py-5 text-center text-white">
          <p>© 2026 Travel Explorer. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
