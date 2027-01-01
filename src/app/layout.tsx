import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/providers/app-provider";
import { AppShell } from "@/components/layout/app-shell";

export const metadata: Metadata = {
  title: "DSA Mastery – Personal C++ DSA Learning Academy",
  description:
    "Learn DSA. Understand Patterns. Master Problem Solving. Private C++ learning platform with English & Telugu explanations, Monaco compiler, AI tutor, and real progress tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="antialiased">
        <AppProvider>
          <AppShell>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}
