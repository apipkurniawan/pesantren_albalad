import { cn } from "@/lib/cn";
import { reveal } from "./motion";

/*
 * VisiMisi — visi sebagai satu pernyataan besar, misi sebagai daftar.
 * Tiap misi diberi kata kunci Arab (seperti nama program), bukan nomor,
 * karena butir misi tidak berurutan.
 */

export type Misi = { ar: string; judul: string; isi: string };

export function VisiMisi({ visi, misi, className }: { visi: string; misi: Misi[]; className?: string }) {
  return (
    <div className={cn("grid gap-12 md:grid-cols-[5fr_7fr] md:gap-16", className)}>
      <div className="md:sticky md:top-28 md:self-start">
        <h3 {...reveal("naik", 1)} className="font-display text-lead italic text-annotation">
          Visi
        </h3>
        <p {...reveal("naik", 2)} className="mt-3 font-display text-display-sm leading-snug font-medium text-balance md:text-display-md">
          {visi}
        </p>
      </div>
      <div>
        <h3 {...reveal("naik", 1)} className="font-display text-lead italic text-annotation">
          Misi
        </h3>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {misi.map((m, i) => (
            <li key={m.judul} {...reveal("naik", i + 2)} className="grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:gap-x-6">
              <div>
                <p className="font-display text-lead leading-snug font-bold">{m.judul}</p>
                <p className="mt-1 max-w-prose text-body text-ink-muted">{m.isi}</p>
              </div>
              <span lang="ar" dir="rtl" className="order-first font-arabic text-display-sm text-serambi-600 sm:order-none sm:pt-0.5">
                {m.ar}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
