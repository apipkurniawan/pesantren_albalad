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
 * Lightbox <dialog> layar penuh: foto berbingkai kertas, strip thumbnail,
 * panah kiri/kanan (tombol & keyboard), geser di layar sentuh, Esc / geser ke bawah untuk menutup.
 */
export function GaleriKegiatan({ items, className }: { items: FotoKegiatan[]; className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const sentuh = useRef<{ x: number; y: number } | null>(null);
  const [aktif, setAktif] = useState<number | null>(null);
  const [arah, setArah] = useState<1 | -1>(1);

  const buka = (i: number) => {
    setArah(1);
    setAktif(i);
    dialogRef.current?.showModal();
  };
  const tutup = () => dialogRef.current?.close();
  // Klik di area kosong (bukan foto, teks, tombol, thumbnail) menutup lightbox,
  // asalkan penekanan juga dimulai di area kosong (bukan seret dari tombol).
  const tekanan = useRef<EventTarget | null>(null);
  const kosong = (t: EventTarget | null) =>
    t instanceof Element && !t.closest("button, a, figure, .lightbox-keterangan, .lightbox-thumbs, [aria-live]");
  const tutupBilaKosong = (e: React.MouseEvent) => {
    if (kosong(e.target) && kosong(tekanan.current)) tutup();
  };
  const geser = useCallback(
    (a: 1 | -1) => {
      setArah(a);
      setAktif((i) => (i === null ? i : (i + a + items.length) % items.length));
    },
    [items.length],
  );
  const lompat = (i: number) => {
    if (aktif === null || i === aktif) return;
    setArah(i > aktif ? 1 : -1);
    setAktif(i);
  };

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

  // Kunci scroll halaman selama lightbox terbuka
  useEffect(() => {
    if (aktif === null) return;
    const awal = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = awal;
    };
  }, [aktif === null]); // eslint-disable-line react-hooks/exhaustive-deps

  // Thumbnail aktif selalu terlihat
  useEffect(() => {
    if (aktif === null) return;
    thumbsRef.current
      ?.querySelector<HTMLElement>(`[data-i="${aktif}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [aktif]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    sentuh.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const awal = sentuh.current;
    sentuh.current = null;
    if (!awal) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - awal.x;
    const dy = t.clientY - awal.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) geser(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.4) tutup();
  };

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
        onPointerDown={(e) => {
          tekanan.current = e.target;
        }}
        onClick={tutupBilaKosong}
        className="lightbox m-0 size-full max-h-none max-w-none bg-transparent p-0 text-kapur-100 backdrop:bg-tinta-950/90 backdrop:backdrop-blur-md"
      >
        {foto && aktif !== null && (
          <div
            className="grid h-full grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto_auto] gap-3 px-3 pt-3 pb-4 sm:gap-4 sm:px-6 sm:pt-5 sm:pb-6"
          >
            {/* Baris atas: penghitung + tutup */}
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-small italic text-kertas-200" aria-live="polite">
                <span className="text-lead font-bold not-italic text-kapur-50">{aktif + 1}</span>
                <span className="mx-1.5 text-kapur-200/60">/</span>
                {items.length}
              </p>
              <button
                type="button"
                onClick={tutup}
                aria-label="Tutup pratinjau foto"
                className="lightbox-tombol grid size-11 place-items-center rounded-full"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            {/* Panggung foto */}
            <div
              className="relative flex min-h-0 items-center justify-center"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <figure
                key={foto.src}
                data-arah={arah === 1 ? "maju" : "mundur"}
                className="lightbox-foto relative flex max-h-full max-w-full flex-col"
              >
                {/* Bingkai garis ganda ala halaman kitab */}
                <div className="relative rounded-[0.6rem] bg-kertas-200 p-1.5 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)] sm:p-2.5">
                  <div className="relative overflow-hidden rounded-[0.3rem] outline outline-1 -outline-offset-1 outline-tinta-900/25">
                    <Image
                      src={foto.src}
                      width={foto.width}
                      height={foto.height}
                      alt={foto.alt}
                      loading="eager"
                      sizes="(min-width: 1024px) 80vw, 100vw"
                      className="block h-auto max-h-[calc(100svh-18.5rem)] w-auto max-w-[calc(100vw-2.25rem)] object-contain sm:max-h-[calc(100svh-20.5rem)] lg:max-w-[min(72rem,calc(100vw-12rem))]"
                    />
                  </div>
                </div>
              </figure>

              <button
                type="button"
                onClick={() => geser(-1)}
                aria-label="Foto sebelumnya"
                className="lightbox-tombol absolute left-0 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full md:grid lg:left-2"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => geser(1)}
                aria-label="Foto berikutnya"
                className="lightbox-tombol absolute right-0 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full md:grid lg:right-2"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Keterangan */}
            <div key={`ket-${foto.src}`} className="lightbox-keterangan mx-auto w-full max-w-2xl text-center">
              <p className="font-display text-lead font-bold italic text-kapur-50 sm:text-display-sm">{foto.judul}</p>
              {foto.keterangan && <p className="mx-auto mt-1 max-w-[52ch] text-small text-kapur-200">{foto.keterangan}</p>}
              {foto.kredit && <Kredit kredit={foto.kredit} className="mt-1.5 text-kapur-200/70" />}
            </div>

            {/* Strip thumbnail + panah untuk layar kecil */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => geser(-1)}
                aria-label="Foto sebelumnya"
                className="lightbox-tombol grid size-10 shrink-0 place-items-center rounded-full md:hidden"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <div
                ref={thumbsRef}
                className="lightbox-thumbs mx-auto flex min-w-0 gap-2 overflow-x-auto px-1 py-1.5"
                role="group"
                aria-label="Pilih foto"
              >
                {items.map((f, i) => (
                  <button
                    key={f.src}
                    type="button"
                    data-i={i}
                    onClick={() => lompat(i)}
                    aria-label={`Foto ${i + 1}: ${f.judul}`}
                    aria-current={i === aktif ? "true" : undefined}
                    className={cn(
                      "relative h-12 w-16 shrink-0 overflow-hidden rounded-[0.35rem] transition duration-300 ease-(--ease-tinta) sm:h-14 sm:w-20",
                      i === aktif
                        ? "opacity-100 ring-2 ring-kertas-200 ring-offset-2 ring-offset-tinta-950"
                        : "opacity-45 hover:opacity-80",
                    )}
                  >
                    <Image src={f.src} alt="" fill sizes="80px" style={{ objectPosition: f.fokus ?? "center" }} className="object-cover" />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => geser(1)}
                aria-label="Foto berikutnya"
                className="lightbox-tombol grid size-10 shrink-0 place-items-center rounded-full md:hidden"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
