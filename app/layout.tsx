import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "REDAT — Driving Theory Practice",
  description: "Prepare for your driving theory exam in Amharic or English.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="am"><body><AppShell>{children}</AppShell></body></html>;
}
