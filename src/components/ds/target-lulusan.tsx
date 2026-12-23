import { cn } from "@/lib/cn";
import { reveal } from "./motion";

/*
 * TargetLulusan — satu capaian terukur yang ditonjolkan (hafalan), lalu capaian lain
 * dalam kisi dua kolom. Dipakai di dalam HalamanKitab; tanpa nomor karena bukan urutan.
 */

export type TargetLulusanData = {
  utama: { besar: string; isi: string };
  lain: { judul: string; isi: string }[];
};

export function TargetLulusan({ utama, lain, className }: TargetLulusanData & { className?: string }) {
  return (
    <ul className={cn("grid gap-x-12 lg:grid-cols-[2fr_3fr]", className)}>
      <li {...reveal("naik", 1)} className="border-b border-line-kitab/50 pb-8 lg:border-r lg:border-b-0 lg:pr-12 lg:pb-0">
        <p className="font-display text-[clamp(4rem,10vw,6.5rem)] leading-[0.95] font-extrabold text-serambi-700">{utama.besar}</p>
        <p className="mt-4 max-w-[24ch] font-display text-lead leading-snug font-medium">{utama.isi}</p>
      </li>
      <li className="pt-8 lg:pt-0">
        <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:gap-y-10">
          {lain.map((t, i) => (
            <li key={t.judul} {...reveal("naik", i + 2)}>
              <p className="font-display text-lead leading-snug font-bold">{t.judul}</p>
              <p className="mt-1 text-body text-tinta-700">{t.isi}</p>
            </li>
          ))}
        </ul>
      </li>
    </ul>
  );
}
