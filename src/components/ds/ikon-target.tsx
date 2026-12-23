import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/*
 * Ikon garis untuk target lulusan. Garisnya "digambar" saat elemen [data-reveal]
 * induknya masuk layar (lihat .ikon-gambar di globals.css). pathLength=1 menyamakan
 * panjang semua garis agar satu aturan CSS cukup. Hiasan saja: teks di sebelahnya yang dibaca.
 */

export type NamaIkonTarget = "quran" | "bahasa" | "shalat" | "lulus" | "keterampilan";

const garis = (d: string, aksen = false) => <path key={d} d={d} pathLength={1} className={aksen ? "stroke-mangsi-600" : undefined} />;

const ikon: Record<NamaIkonTarget, ReactNode> = {
  // Mushaf terbuka di atas rehal
  quran: [
    garis("M24 12C19 8 12 7 5 8v19c7-1 14 0 19 4 5-4 12-5 19-4V8c-7-1-14 0-19 4Z"),
    garis("M24 12v19"),
    garis("M10 14c3 0 6 .5 9 2M10 20c3 0 6 .5 9 2M38 14c-3 0-6 .5-9 2M38 20c-3 0-6 .5-9 2", true),
    garis("M13 43 31 32M35 43 17 32"),
  ],
  // Dua balon percakapan: ain dan A
  bahasa: [
    garis("M8 5h17a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H15l-6 5v-5H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Z"),
    garis("M34 18h6a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4h-1v6l-7-6h-9a4 4 0 0 1-4-4v-5"),
    garis("M28 33l4-10 4 10M29.5 30h5"),
    garis("M19.5 9.5c-3-1.500-5.500 0-5 2 .4 1.500 2.500 1.500 4.500 1-4 .8-6 2.500-5.500 4.500.5 2 4 2.500 6.500 1", true),
  ],
  // Masjid berkubah dengan menara
  shalat: [
    garis("M5 43h38"),
    garis("M9 43V27h22v16"),
    garis("M10 27c-2-8 6-10 10-15 4 5 12 7 10 15"),
    garis("M36 43V17h5v26M35 17h7M36 17l2.500-6 2.500 6"),
    garis("M16 43v-6c0-3 2-4 4-6 2 2 4 3 4 6v6M20 12V7", true),
  ],
  // Toga
  lulus: [
    garis("M24 9 3 18l21 9 21-9-21-9Z"),
    garis("M12 22v11c0 3 6 6 12 6s12-3 12-6V22"),
    garis("M24 18l17 4v11M41 33l-2 6h4l-2-6", true),
  ],
  // Lampu ide
  keterampilan: [
    garis("M18 34c0-5-6-7-6-15a12 12 0 0 1 24 0c0 8-6 10-6 15Z"),
    garis("M19 39h10M21 43h6"),
    garis("M24 34V24M20 20l4 4 4-4", true),
    garis("M24 2v1M6 8l1.500 1M42 8l-1.500 1M4 21h2M42 21h2", true),
  ],
};

export function IkonTarget({ nama, className }: { nama: NamaIkonTarget; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("ikon-gambar shrink-0 text-serambi-700", className)}
    >
      {ikon[nama]}
    </svg>
  );
}
