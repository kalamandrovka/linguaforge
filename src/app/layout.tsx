import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/ui";

export const metadata: Metadata = {
  title: "LinguaForge",
  description: "Build German step by step.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
