import type { Metadata } from "next";
import "./globals.css";
import { ProgressProvider } from "@/context/ProgressContext";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "BongoLab — Matematikk 2P-Y & Naturfag B for Lenard",
  description:
    "Personlig læringsplattform og eksamensveikart for Lenard Ivar Bongon Amundsen mot våren 2027 i Matematikk 2P-Y (MAT1151) og Naturfag B / Påbygging (NAT1018).",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nb" suppressHydrationWarning>
      <body className="min-h-screen antialiased selection:bg-blue-200 selection:text-slate-900 dark:selection:bg-blue-900 dark:selection:text-white">
        <ProgressProvider>
          <AppShell>{children}</AppShell>
        </ProgressProvider>
      </body>
    </html>
  );
}
