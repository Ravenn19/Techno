import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Expoready - Get Export Ready with Smart Assessment",
  description:
    "Platform penilaian kesiapan ekspor untuk membantu bisnis Indonesia menilai dan meningkatkan kesiapan ekspor mereka secara efisien.",
  keywords: ["export", "assessment", "bisnis", "ekspor", "Indonesia", "UMKM"],
  authors: [{ name: "Expoready Team" }],
  openGraph: {
    title: "Expoready - Get Export Ready",
    description: "Platform penilaian kesiapan ekspor untuk bisnis Indonesia",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
