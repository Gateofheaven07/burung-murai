import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Murai Elite - Pusat Burung Murai Batu Berkualitas",
  description: "Koleksi eksklusif Murai Batu dengan silsilah juara. Kesehatan terjamin, kualitas kontes, dan sertifikasi resmi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col bg-[#f9f9f9]">{children}</body>
    </html>
  );
}

