import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { MotionRuntime, motionBootScript } from "@/components/ds";
import { fontVariables } from "@/lib/fonts";
import { situs } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(situs.url),
  title: { default: situs.judul, template: `%s | ${situs.nama}` },
  description: situs.deskripsi,
  applicationName: situs.nama,
  keywords: [...situs.kataKunci],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: situs.nama,
    title: situs.judul,
    description: situs.deskripsi,
  },
  twitter: { card: "summary_large_image", title: situs.judul, description: situs.deskripsi },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
  // Kode dari Google Search Console (metode "HTML tag"), lihat docs/seo.md
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};

export const viewport: Viewport = { themeColor: "#1E5B4F" };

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
