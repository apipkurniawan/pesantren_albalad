"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { reveal } from "./motion";

export type FotoKegiatan = {
  src: string;
  width: number;
  height: number;
  /** Jelaskan isi foto untuk pembaca layar. */
  alt: string;
  judul: string;
  keterangan?: string;
  /** Sumber foto bila bukan milik pesantren (mis. foto dummy dari Unsplash). */
  kredit?: { nama: string; url: string };
  /**
   * Ukuran kotak di bento grid:
   *  - "besar": 2×2, untuk foto unggulan
   *  - "lebar": 2×1, untuk foto memanjang (rombongan, saf)
   *  - "kecil": 1×1 (bawaan)
   */
  ukuran?: "besar" | "lebar" | "kecil";
  /** Titik fokus saat foto dipotong, mis. "center 30%" agar wajah tidak terpotong. */
  fokus?: string;
};

const ukuranKotak = {
  besar: "col-span-2 row-span-2",
  lebar: "col-span-2",
  kecil: "",
} as const;

const ukuranGambar = {
  besar: "(min-width: 1024px) 36rem, 100vw",
  lebar: "(min-width: 1024px) 36rem, 100vw",
  kecil: "(min-width: 1024px) 18rem, 50vw",
} as const;

function Kredit({ kredit, className }: { kredit: NonNullable<FotoKegiatan["kredit"]>; className?: string }) {
  return (
    <p className={cn("text-caption", className)}>
      Foto:{" "}
      <a href={kredit.url} target="_blank" rel="noopener noreferrer" className="underline decoration-1 underline-offset-2">
        {kredit.nama}
      </a>{" "}
      di Unsplash
    </p>
  );
}

/**
 * Galeri foto kegiatan santri dalam bento grid.
 *
 * Grid 2 kolom (mobile/tablet) dan 4 kolom (desktop) dengan grid-flow-dense,
 * sehingga kotak besar, lebar, dan kecil saling mengunci tanpa celah.
 * Urutan yang disarankan untuk 8 foto: besar, lebar, kecil, kecil, kecil, kecil, besar, lebar.
 *
 * Judul tampil di atas foto; keterangan tampil di kotak besar dan di lightbox.
 * Lightbox <dialog>: tombol, panah kiri/kanan, Esc untuk menutup.
 */
export function GaleriKegiatan({ items, className }: { items: FotoKegiatan[]; className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [aktif, setAktif] = useState<number | null>(null);

  const buka = (i: number) => {
    setAktif(i);
    dialogRef.current?.showModal();
  };
  const tutup = () => dialogRef.current?.close();
  const geser = useCallback(
    (arah: 1 | -1) => setAktif((i) => (i === null ? i : (i + arah + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") geser(1);
      if (e.key === "ArrowLeft") geser(-1);
    };
    const onClose = () => setAktif(null);
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [geser]);

  const foto = aktif === null ? null : items[aktif];

  return (
    <>
      <ul
        className={cn(
          "grid grid-flow-dense grid-cols-2 auto-rows-[9.5rem] gap-2.5 sm:auto-rows-[13rem] sm:gap-3 lg:grid-cols-4 lg:auto-rows-[14.5rem]",
          className,
        )}
      >
        {items.map((f, i) => {
          const ukuran = f.ukuran ?? "kecil";
          return (
            <li key={f.src} {...reveal("naik", i % 4)} className={ukuranKotak[ukuran]}>
              <button
                type="button"
                onClick={() => buka(i)}
                aria-label={`Perbesar foto: ${f.judul}`}
                className="group relative block size-full cursor-zoom-in overflow-hidden rounded-panel bg-tinta-900"
              >
                <Image
                  src={f.src}
                  fill
                  alt={f.alt}
                  sizes={ukuranGambar[ukuran]}
                  style={{ objectPosition: f.fokus ?? "center" }}
                  className="object-cover transition-transform duration-700 ease-(--ease-tinta) group-hover:scale-[1.04]"
                />
                {/* Gradasi tinta agar judul selalu terbaca di atas foto */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-tinta-950/85 via-tinta-950/15 to-transparent transition-opacity duration-500 group-hover:opacity-90"
                />
                {ukuran === "besar" && (
                  /* Gema garis ganda halaman kitab, hanya di kotak besar */
                  <span
                    aria-hidden="true"
                    className="absolute inset-2.5 rounded-[1px] border border-kertas-200/45 transition-[inset] duration-500 ease-(--ease-tinta) group-hover:inset-3.5"
                  />
                )}
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 block text-left text-kapur-50",
                    ukuran === "besar" ? "p-5 sm:p-7" : "p-3 sm:p-4",
                  )}
                >
                  <span
                    className={cn(
                      "block font-display font-bold italic leading-tight",
                      ukuran === "besar" ? "text-lead sm:text-display-sm" : "text-small sm:text-body",
                    )}
                  >
                    {f.judul}
                  </span>
                  {ukuran === "besar" && f.keterangan && (
                    <span className="mt-1.5 hidden max-w-[34ch] text-small text-kapur-200 sm:block">{f.keterangan}</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {items.some((f) => f.kredit) && (
        <p className="mt-4 text-caption text-ink-muted">
          Foto sementara dari Unsplash. Nama fotografer tercantum saat foto dibuka.
        </p>
      )}

      <dialog
        ref={dialogRef}
        aria-label="Foto kegiatan santri"
        onClick={(e) => e.target === e.currentTarget && tutup()}
        className="lightbox m-auto max-h-[96vh] w-[min(64rem,94vw)] bg-transparent p-0 text-kapur-100 backdrop:bg-tinta-950/85"
      >
        {foto && aktif !== null && (
          <div className="grid gap-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={tutup}
                className="rounded-control px-3 py-1.5 text-small font-bold hover:bg-white/10"
              >
                Tutup
              </button>
            </div>
            <Image
              key={foto.src}
              src={foto.src}
              width={foto.width}
              height={foto.height}
              alt={foto.alt}
              sizes="94vw"
              className="lightbox-foto mx-auto h-auto max-h-[72vh] w-auto rounded-panel"
            />
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div aria-live="polite">
                <p className="font-display text-lead font-bold">{foto.judul}</p>
                {foto.keterangan && <p className="mt-1 max-w-prose text-small text-tinta-300">{foto.keterangan}</p>}
                <p className="mt-1 text-caption text-tinta-300">
                  Foto {aktif + 1} dari {items.length}
                </p>
                {foto.kredit && <Kredit kredit={foto.kredit} className="mt-0.5 text-tinta-300" />}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => geser(-1)}
                  className="rounded-control border border-tinta-300/50 px-4 py-2 text-small font-bold hover:bg-white/10"
                >
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => geser(1)}
                  className="rounded-control bg-kapur-100 px-4 py-2 text-small font-bold text-tinta-900 hover:bg-kertas-200"
                >
                  Berikutnya
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
