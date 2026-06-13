import type { Metadata } from "next";
import "./globals.css";
import AppShell from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "KosFinder | Temukan Kos Impianmu",
  description: "Platform pencarian dan pemesanan kos dengan mudah dan transparan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-white text-[#191c1e]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
