import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { reveal } from "./motion";

/* ------------------------------------------------------------------ */
/* ProgramList — daftar program pendidikan                             */
/* ------------------------------------------------------------------ */
/*
 * Bukan grid kartu identik: tiap program satu baris dengan nama Arab
 * (istilah yang dipakai santri), nama Indonesia, dan penjelasan.
 */

export type Program = {
  ar: string;
  nama: string;
  deskripsi: string;
  href?: string;
};

export function ProgramList({ items, className }: { items: Program[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((p, i) => (
        <li key={p.nama} {...reveal("naik", i)} className="grid gap-2 py-7 md:grid-cols-[12rem_1fr_auto] md:items-baseline md:gap-8">
          <span lang="ar" dir="rtl" className="font-arabic text-display-sm text-ink md:text-right">
            {p.ar}
          </span>
          <div>
            <h3 className="font-display text-lead leading-snug font-bold">{p.nama}</h3>
            <p className="mt-1 max-w-prose text-body text-ink-muted">{p.deskripsi}</p>
          </div>
          {p.href && (
            <Link
              href={p.href}
              className="text-small font-bold text-primary underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              Lihat kurikulum
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* JadwalHarian — urutan kegiatan santri (memang berurutan)            */
/* ------------------------------------------------------------------ */

export type Kegiatan = { waktu: string; nama: string; keterangan?: string };

export function JadwalHarian({ items, className }: { items: Kegiatan[]; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <span aria-hidden="true" {...reveal("garis-y")} className="absolute inset-y-0 left-0 w-px bg-tinta-500" />
      <ol>
      {items.map((k, i) => (
        <li key={k.waktu + k.nama} {...reveal("naik", i)} className="relative grid grid-cols-[5.5rem_1fr] gap-4 py-3 pl-6">
          <span
            aria-hidden="true"
            {...reveal("titik", i + 2)}
            className="absolute top-[1.15rem] -left-1 size-[9px] rounded-full bg-kertas-200"
          />
          <time className="font-display text-body font-bold tabular-nums text-kertas-200">{k.waktu}</time>
          <div>
            <p className="font-bold">{k.nama}</p>
            {k.keterangan && <p className="text-small text-tinta-300">{k.keterangan}</p>}
          </div>
        </li>
      ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* KabarList — berita & pengumuman                                     */
/* ------------------------------------------------------------------ */

export type Kabar = { tanggal: string; tanggalISO: string; judul: string; ringkasan: string; href: string };

export function KabarList({ items }: { items: Kabar[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-10 md:grid-cols-3">
      {items.map((k, i) => (
        <li key={k.href} className="relative pt-4">
          <span aria-hidden="true" {...reveal("garis", i)} className="absolute inset-x-0 top-0 h-0.5 bg-ink" />
          <div {...reveal("naik", i + 1)}>
            <time dateTime={k.tanggalISO} className="text-caption text-ink-muted">
              {k.tanggal}
            </time>
            <h3 className="mt-2 font-display text-lead leading-snug font-bold">
              <Link
                href={k.href}
                className="bg-[linear-gradient(currentColor,currentColor)] bg-size-[0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 ease-(--ease-tinta) hover:bg-size-[100%_1px]"
              >
                {k.judul}
              </Link>
            </h3>
            <p className="mt-2 text-small text-ink-muted">{k.ringkasan}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Tag — penanda kecil (jenjang, kategori). Sentence case, bukan kapital */
/* ------------------------------------------------------------------ */

const tagTones = {
  netral: "bg-kapur-200 text-tinta-700",
  serambi: "bg-serambi-50 text-serambi-700",
  kertas: "bg-kertas-100 text-kertas-600",
} as const;

export function Tag({ tone = "netral", children }: { tone?: keyof typeof tagTones; children: ReactNode }) {
  return (
    <span className={cn("inline-flex rounded-tag px-2 py-0.5 text-caption font-medium", tagTones[tone])}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Field — input formulir (kontak, minat pendaftaran)                  */
/* ------------------------------------------------------------------ */

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
} & React.ComponentPropsWithoutRef<"input">;

export function Field({ id, label, hint, error, className, ...props }: FieldProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className={cn("grid content-start gap-1.5", className)}>
      <label htmlFor={id} className="text-small font-bold">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "rounded-control border bg-kapur-50 px-3.5 py-2.5 text-body text-ink placeholder:text-tinta-300",
          error ? "border-mangsi-500" : "border-tinta-300 hover:border-tinta-500",
        )}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} className="text-small text-mangsi-600">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-small text-ink-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SelectField — pilihan dari daftar (jenjang, putra/putri)            */
/* ------------------------------------------------------------------ */

type SelectFieldProps = {
  id: string;
  label: string;
  pilihan: readonly string[];
  /** Teks opsi kosong pertama, mis. "Pilih jenjang". */
  placeholder?: string;
  error?: string;
} & React.ComponentPropsWithoutRef<"select">;

export function SelectField({ id, label, pilihan, placeholder, error, className, ...props }: SelectFieldProps) {
  return (
    <div className={cn("grid content-start gap-1.5", className)}>
      <label htmlFor={id} className="text-small font-bold">
        {label}
      </label>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "rounded-control border bg-kapur-50 px-3 py-2.5 text-body text-ink",
          error ? "border-mangsi-500" : "border-tinta-300 hover:border-tinta-500",
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {pilihan.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} className="text-small text-mangsi-600">
          {error}
        </p>
      )}
    </div>
  );
}
