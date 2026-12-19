"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { reveal } from "./motion";

/* ------------------------------------------------------------------ */
/* Kurikulum: rincian yang terbuka di bawah baris program              */
/* ------------------------------------------------------------------ */

export type ButirKurikulum = {
  nama: string;
  /** Nama kitab / istilah dalam tulisan Arab (opsional). */
  ar?: string;
  ket?: string;
};

export type KelompokKurikulum = {
  /** Mis. "Fiqih", "Kelas 7–9 (MTs)", "Tahap 1". */
  judul: string;
  butir: ButirKurikulum[];
};

export type Kurikulum = {
  pengantar?: string;
  kelompok: KelompokKurikulum[];
  /** Catatan kecil di bawah, mis. metode atau evaluasi. */
  catatan?: string;
};

export type Program = {
  ar: string;
  nama: string;
  deskripsi: string;
  /** Tautan bila tidak ada rincian kurikulum. */
  href?: string;
  kurikulum?: Kurikulum;
};

function PanelKurikulum({ k }: { k: Kurikulum }) {
  return (
    <div className="rounded-panel bg-surface-raised px-5 py-6 outline outline-1 -outline-offset-1 outline-line sm:px-8 sm:py-8">
      {k.pengantar && <p className="max-w-prose text-body text-ink-muted">{k.pengantar}</p>}
      <div className={cn("grid gap-x-10 gap-y-8 sm:grid-cols-2", k.kelompok.length > 2 && "lg:grid-cols-3", k.pengantar && "mt-6")}>
        {k.kelompok.map((g) => (
          <section key={g.judul}>
            <h4 className="font-display text-small font-bold italic text-annotation">{g.judul}</h4>
            <ul className="mt-2 divide-y divide-line/70">
              {g.butir.map((b) => (
                <li key={b.nama} className="flex items-baseline justify-between gap-4 py-2.5">
                  <span>
                    <span className="block text-body font-bold leading-snug text-ink">{b.nama}</span>
                    {b.ket && <span className="mt-0.5 block text-small text-ink-muted">{b.ket}</span>}
                  </span>
                  {b.ar && (
                    <span lang="ar" dir="rtl" className="shrink-0 font-arabic text-lead leading-none text-serambi-600">
                      {b.ar}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {k.catatan && <p className="mt-6 border-t border-line pt-4 text-small text-ink-muted">{k.catatan}</p>}
    </div>
  );
}

export function ProgramItem({ p, urutan }: { p: Program; urutan: number }) {
  const [buka, setBuka] = useState(false);
  const id = useId();
  return (
    <li {...reveal("naik", urutan)} className="py-7">
      <div className="grid gap-2 md:grid-cols-[12rem_1fr_auto] md:items-baseline md:gap-8">
        <span lang="ar" dir="rtl" className="font-arabic text-display-sm text-ink md:text-right">
          {p.ar}
        </span>
        <div>
          <h3 className="font-display text-lead leading-snug font-bold">{p.nama}</h3>
          <p className="mt-1 max-w-prose text-body text-ink-muted">{p.deskripsi}</p>
        </div>
        {p.kurikulum ? (
          <button
            type="button"
            aria-expanded={buka}
            aria-controls={id}
            onClick={() => setBuka((b) => !b)}
            className="group inline-flex items-center gap-1.5 justify-self-start text-small font-bold whitespace-nowrap text-primary underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            {buka ? "Tutup kurikulum" : "Lihat kurikulum"}
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              className={cn("size-3.5 transition-transform duration-300 ease-(--ease-tinta)", buka && "rotate-180")}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 6l4 4 4-4" />
            </svg>
          </button>
        ) : (
          p.href && (
            <Link
              href={p.href}
              className="text-small font-bold text-primary underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              Lihat kurikulum
            </Link>
          )
        )}
      </div>

      {p.kurikulum && (
        <div
          id={id}
          role="region"
          aria-label={`Kurikulum ${p.nama}`}
          inert={!buka}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-500 ease-(--ease-tinta)",
            buka ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="pt-6 md:pl-[14rem]">
              <PanelKurikulum k={p.kurikulum} />
            </div>
          </div>
        </div>
      )}
    </li>
  );
}
