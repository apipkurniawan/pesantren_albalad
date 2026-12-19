import type { CSSProperties } from "react";

/*
 * Motion saat berpindah section.
 *
 * Pakai helper `reveal()` untuk menandai elemen, lalu MotionRuntime
 * (dipasang sekali di layout) yang menjalankan animasinya:
 *
 *   <h2 {...reveal("tulis")}>Judul</h2>
 *   {items.map((x, i) => <li key={x.id} {...reveal("naik", i)}>…</li>)}
 *
 * Jenis:
 *  - "tulis"   : judul dituliskan dari kiri ke kanan
 *  - "naik"    : teks/baris muncul pelan dari bawah
 *  - "garis"   : garis horizontal ditarik dari kiri
 *  - "garis-y" : garis waktu ditarik dari atas
 *  - "titik"   : penanda kecil muncul seperti stempel
 *
 * Helper ini tidak butuh "use client", jadi aman di Server Component.
 */

export type RevealKind = "tulis" | "naik" | "garis" | "garis-y" | "titik";

export function reveal(kind: RevealKind, index = 0, style?: CSSProperties) {
  return {
    "data-reveal": kind,
    style: { "--i": index, ...style } as CSSProperties,
    // data-inview bisa dipasang skrip sebelum hidrasi (fallback lambat); itu disengaja.
    suppressHydrationWarning: true,
  };
}

/**
 * Script inline untuk <head>: menandai bahwa JS aktif sebelum paint pertama,
 * sehingga konten tidak berkedip. Bila runtime gagal dimuat dalam 4 detik,
 * semua elemen dimunculkan agar konten tidak pernah tersembunyi.
 */
export const motionBootScript = `(function(){var d=document.documentElement;d.setAttribute("data-motion","");setTimeout(function(){if(!d.hasAttribute("data-motion-ready")){document.querySelectorAll("[data-reveal]").forEach(function(e){e.setAttribute("data-inview","")})}},4000)})();`;
