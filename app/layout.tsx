import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Kinasihku.com — Business Tools",
  description: "Invoice, Nota Pembayaran, dan Project Planner untuk Kinasihku.com",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="h-full">
      <body className="min-h-full flex flex-col bg-gray-50 antialiased">
        <Navbar />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
          {children}
        </main>
        <footer className="text-center text-xs text-gray-400 py-4 border-t border-gray-200">
          &copy; {new Date().getFullYear()} Kinasihku.com — Kinasih Media Store
        </footer>
      </body>
    </html>
  );
}
