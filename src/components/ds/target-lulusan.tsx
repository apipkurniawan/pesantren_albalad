import { cn } from "@/lib/cn";
import { IkonTarget, type NamaIkonTarget } from "./ikon-target";
import { reveal } from "./motion";

/*
 * TargetLulusan — satu capaian terukur yang ditonjolkan (hafalan), lalu capaian lain
 * dalam kisi dua kolom berikon. Dipakai di dalam HalamanKitab; tanpa nomor karena bukan urutan.
 */

export type TargetLulusanData = {
  utama: { ikon: NamaIkonTarget; besar: string; isi: string };
  lain: { ikon: NamaIkonTarget; judul: string; isi: string }[];
};

export function TargetLulusan({ utama, lain, className }: TargetLulusanData & { className?: string }) {
  return (
    <ul className={cn("grid gap-x-12 lg:grid-cols-[2fr_3fr]", className)}>
      <li {...reveal("naik", 1)} className="border-b border-line-kitab/50 pb-8 lg:border-r lg:border-b-0 lg:pr-12 lg:pb-0">
        <IkonTarget nama={utama.ikon} className="mb-4 size-20 lg:size-24" />
        <p className="font-display text-[clamp(4rem,10vw,6.5rem)] leading-[0.95] font-extrabold text-serambi-700">{utama.besar}</p>
        <p className="mt-4 max-w-[24ch] font-display text-lead leading-snug font-medium">{utama.isi}</p>
      </li>
      <li className="pt-8 lg:pt-0">
        <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:gap-y-10">
          {lain.map((t, i) => (
            <li key={t.judul} {...reveal("naik", i + 2)} className="flex items-start gap-4 lg:block">
              <IkonTarget nama={t.ikon} className="size-14 lg:mb-3 lg:size-16" />
              <div>
              <p className="font-display text-lead leading-snug font-bold">{t.judul}</p>
              <p className="mt-1 text-body text-tinta-700">{t.isi}</p>
              </div>
            </li>
          ))}
        </ul>
      </li>
    </ul>
  );
}
