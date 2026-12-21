import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { HeroVideo, type VideoHero } from "./hero-video";

/*
 * HeroFoto — section selebar layar dengan foto sebagai latar dan konten di atasnya.
 *
 * Memasang data-tone="tinta" sehingga komponen di dalamnya (Text, MaknaGandul,
 * Catatan, MatanHasyiyah) otomatis memakai warna terang. Lapisan gradasi gelap
 * menjaga kontras teks, terutama di sisi kiri tempat teks berada.
 */

export type FotoHero = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Wajib untuk foto pinjaman (mis. Unsplash); hapus bila foto milik pesantren. */
  kredit?: { teks: string; url: string };
  /** object-position, mis. "50% 40%" */
  fokus?: string;
  /** Bila diisi, video ini diputar di atas foto (foto menjadi poster & cadangan). */
  video?: VideoHero;
};

export function HeroFoto({ foto, id, children, className }: { foto: FotoHero; id?: string; children: ReactNode; className?: string }) {
  return (
    <section
      id={id}
      data-tone="tinta"
      className={cn("relative isolate flex min-h-[min(92svh,54rem)] items-center overflow-hidden bg-tinta-950 text-kapur-50", className)}
    >
      <Image
        src={foto.src}
        alt={foto.alt}
        fill
        priority
        sizes="100vw"
        style={{ objectPosition: foto.fokus ?? "50% 50%" }}
        className="-z-20 object-cover"
      />
      {foto.video && <HeroVideo video={foto.video} fokus={foto.fokus} />}
      {/* Gradasi: gelap di kiri (teks), lebih terang di kanan (foto tetap terlihat) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(13_22_38/0.92)_0%,rgb(13_22_38/0.8)_42%,rgb(13_22_38/0.35)_100%)] max-lg:bg-[linear-gradient(180deg,rgb(13_22_38/0.5)_0%,rgb(13_22_38/0.78)_38%,rgb(13_22_38/0.9)_100%)]"
      />
      {/* Video lebih ramai daripada foto: redam sedikit agar teks & makna gandul tetap tenang dibaca */}
      {foto.video && <div aria-hidden="true" className="absolute inset-0 -z-10 bg-tinta-950/35" />}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-tinta-950/70 to-transparent" />

      <div className="w-full py-20 md:py-28">{children}</div>

      {foto.kredit && (
        <a
          href={foto.kredit.url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-3 bottom-3 max-w-[calc(100%-1.5rem)] rounded-tag bg-tinta-950/60 px-2 py-1 text-caption text-kapur-200 backdrop-blur-sm hover:text-kapur-50 md:right-5 md:bottom-4"
        >
          {foto.kredit.teks}
        </a>
      )}
    </section>
  );
}
