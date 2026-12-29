import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Jesus Casasanta",
  description: "Software Engineer and Computer Science graduate student.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistMono.className} ${geistMono.variable} antialiased`}
      >
        {children}

        <footer className="w-full max-w-6xl mx-auto px-6 py-8 border-t border-border text-sm text-subtle font-mono">
          © 2026 Jesus Casasanta
        </footer>
      </body>
    </html>
  );
}
