import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sri Hari Boya - Full Stack Developer",
  description:
    "Full Stack Developer with 2+ years of experience building scalable SaaS platforms. Specialized in React, Next.js, and modern web technologies.",
  keywords:
    "Full Stack Developer, React, Next.js, TypeScript, JavaScript, Web Development, SaaS",
  authors: [{ name: "Sri Hari Boya" }],
  openGraph: {
    title: "Sri Hari Boya - Full Stack Developer",
    description:
      "Full Stack Developer specializing in modern web technologies and scalable applications.",
    type: "website",
  },
  generator: "AsuraN",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.className} bg-slate-900 text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
