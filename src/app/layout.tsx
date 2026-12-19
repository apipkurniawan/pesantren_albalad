import type { Metadata } from "next";
import Script from "next/script";
import { MotionRuntime, motionBootScript } from "@/components/ds";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pondok Pesantren Nurul Iman Al Balad",
  description: "Pondok Pesantren Nurul Iman Al Balad: kitab kuning, tahfidz Al-Qur'an, dan pendidikan formal untuk santri putra dan putri.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-motion & data-scrolled dipasang di browser, jadi atribut <html> boleh berbeda dari server.
    <html lang="id" className={`${fontVariables} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-surface text-ink">
        {/* Selalu disuntikkan ke <head> dan berjalan sebelum hidrasi. */}
        <Script id="motion-boot" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: motionBootScript }} />
        {children}
        <MotionRuntime />
      </body>
    </html>
  );
}
