import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pondok Pesantren Al-Balad",
  description: "Pondok Pesantren Al-Balad: kitab kuning, tahfidz Al-Qur'an, dan pendidikan formal untuk santri putra dan putri.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-surface text-ink">{children}</body>
    </html>
  );
}
