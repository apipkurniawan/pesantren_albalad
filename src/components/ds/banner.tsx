import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { KataGandul } from "./kitab";
import { LatarArab } from "./latar-arab";
import { reveal } from "./motion";

/*
 * Banner — pembuka halaman: nama pesantren besar + bingkai berbentuk mihrab.
 *
 * Bingkai mihrab diisi foto bila `foto` diberikan. Selama foto asli pesantren
 * belum ada, bingkai berisi nama Arab pesantren dengan makna gandul, jadi
 * banner tidak pernah memakai foto orang/pesantren lain.
 */

export type FotoBanner = { src: string; width: number; height: number; alt: string };

type BannerProps = {
  pengantar: string;
  nama: [string, string];
  namaAr: KataGandul[];
  deskripsi: string;
  lokasi: string;
  foto?: FotoBanner;
  aksi: ReactNode;
};

export function Banner({ pengantar, nama, namaAr, deskripsi, lokasi, foto, aksi }: BannerProps) {
  return (
    <section aria-labelledby="banner-judul" className="relative isolate overflow-hidden bg-serambi-700 text-kapur-100">
      <LatarArab tone="gelap" fade="kiri" seed={9} baris={30} className="opacity-[0.06]" />
      <div className="mx-auto grid w-full max-w-page items-center gap-12 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:pt-16 md:pb-20 lg:gap-16">
        <div>
          <p {...reveal("naik", 0)} className="font-display text-lead text-kertas-200">
            {pengantar}
          </p>
          <h1
            id="banner-judul"
            {...reveal("tulis", 1)}
            className="mt-2 font-display text-[clamp(2.9rem,8vw,5.75rem)] leading-[0.95] font-extrabold tracking-[-0.01em] text-kapur-50"
          >
            {nama[0]}
            <br />
            {nama[1]}
          </h1>
          <span aria-hidden="true" {...reveal("garis", 2)} className="mt-7 block h-0.5 w-20 origin-left bg-mangsi-500" />
          <p {...reveal("naik", 3)} className="mt-6 max-w-[36ch] text-lead text-kapur-200">
            {deskripsi}
          </p>
          <p {...reveal("naik", 4)} className="mt-4 flex items-center gap-2 text-small text-kertas-200">
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 shrink-0" fill="currentColor">
              <path d="M10 1.75a6.25 6.25 0 0 0-6.25 6.25c0 4.6 5.42 9.6 5.65 9.8a.9.9 0 0 0 1.2 0c.23-.2 5.65-5.2 5.65-9.8A6.25 6.25 0 0 0 10 1.75Zm0 8.5a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5Z" />
            </svg>
            {lokasi}
          </p>
          <div {...reveal("naik", 5)} className="mt-9 flex flex-wrap gap-3">
            {aksi}
          </div>
        </div>

        <div {...reveal("naik", 3)} className="mx-auto w-full max-w-[17rem] sm:max-w-xs md:max-w-sm">
          {/* Bingkai mihrab: lengkung atas + garis ganda seperti bingkai kitab */}
          <div className="rounded-t-full p-2 outline outline-1 outline-offset-0 outline-kertas-200/50">
            <div className="relative isolate aspect-[4/5] overflow-hidden rounded-t-full border border-kertas-200/70 bg-kertas-200">
              {foto ? (
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  priority
                  sizes="(min-width: 768px) 24rem, 70vw"
                  className="object-cover"
                />
              ) : (
                <KaligrafiNama kata={namaAr} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function KaligrafiNama({ kata }: { kata: KataGandul[] }) {
  return (
    <>
      <LatarArab fade="tengah" seed={10} baris={20} className="opacity-[0.07]" />
      <div lang="ar" dir="rtl" className="absolute inset-0 grid place-content-center gap-9 pt-12 text-center">
        {kata.map((k, i) => (
          <span key={k.ar} className="inline-flex flex-col items-center">
            <span className="font-arabic text-[clamp(3.5rem,11vw,5.25rem)] leading-[1.25] text-serambi-700">{k.ar}</span>
            <span
              lang="id"
              dir="ltr"
              aria-hidden="true"
              style={{ "--gandul-angle": "12deg", animationDelay: `${900 + i * 150}ms` } as CSSProperties}
              className="-mt-2 origin-top-left rotate-(--gandul-angle) font-display text-lead italic text-mangsi-500 animate-gantung"
            >
              {k.makna}
            </span>
          </span>
        ))}
      </div>
    </>
  );
}
