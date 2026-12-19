import type { CSSProperties, ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { reveal } from "./motion";

/* ------------------------------------------------------------------ */
/* MaknaGandul — elemen khas design system                              */
/* ------------------------------------------------------------------ */
/*
 * Meniru cara santri memaknai kitab: arti tiap kata ditulis kecil,
 * miring, menggantung di bawah kata Arabnya. Dipakai untuk satu kutipan
 * per halaman (biasanya di hero) agar tetap terasa istimewa.
 */

export type KataGandul = { ar: string; makna: string };

type MaknaGandulProps = {
  kata: KataGandul[];
  /** Terjemahan utuh, tampil di bawah dan dibaca pembaca layar. */
  terjemah?: string;
  sumber?: string;
  /** Animasi menggantung saat dimuat. Matikan selain di hero. */
  animate?: boolean;
  size?: "md" | "lg";
  className?: string;
};

export function MaknaGandul({
  kata,
  terjemah,
  sumber,
  animate = false,
  size = "lg",
  className,
}: MaknaGandulProps) {
  return (
    <figure className={cn("w-full", className)}>
      <blockquote
        lang="ar"
        dir="rtl"
        className="flex flex-wrap items-start gap-x-5 gap-y-3 sm:gap-x-7"
        aria-label={terjemah}
      >
        {kata.map((k, i) => (
          <span key={i} className="inline-flex flex-col items-center pb-8">
            <span
              className={cn(
                "font-arabic text-ink [[data-tone=tinta]_&]:text-kapur-50",
                size === "lg" ? "text-arabic sm:text-[2.5rem]" : "text-display-sm",
              )}
            >
              {k.ar}
            </span>
            <span
              lang="id"
              dir="ltr"
              aria-hidden="true"
              style={{ "--gandul-angle": "14deg", animationDelay: `${300 + i * 90}ms` } as CSSProperties}
              className={cn(
                "-mt-1 origin-top-left rotate-(--gandul-angle) whitespace-nowrap",
                "font-display text-caption italic text-annotation [[data-tone=tinta]_&]:text-kertas-200",
                animate && "animate-gantung",
              )}
            >
              {k.makna}
            </span>
          </span>
        ))}
      </blockquote>
      {(terjemah || sumber) && (
        <figcaption className="mt-2 text-small text-ink-muted [[data-tone=tinta]_&]:text-kapur-200">
          {terjemah && <span>“{terjemah}”</span>}
          {sumber && <span className="block text-caption">{sumber}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* HalamanKitab — bingkai garis ganda untuk permukaan utama             */
/* ------------------------------------------------------------------ */

export function HalamanKitab({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("bingkai-kitab rounded-panel", className)} {...props} />;
}

/* ------------------------------------------------------------------ */
/* MatanHasyiyah — tata letak teks utama + catatan pinggir             */
/* ------------------------------------------------------------------ */
/*
 * Di kitab syarah, teks utama (matan) dikelilingi catatan (hasyiyah).
 * Di web: kolom utama lebar + kolom catatan sempit di kiri pada desktop,
 * turun ke bawah pada mobile. Catatan berisi info pendukung, bukan hiasan.
 */

type MatanHasyiyahProps = {
  hasyiyah: ReactNode;
  children: ReactNode;
  className?: string;
};

export function MatanHasyiyah({ hasyiyah, children, className }: MatanHasyiyahProps) {
  return (
    <div className={cn("grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-0", className)}>
      <div className="order-1 lg:order-2 lg:pl-12">{children}</div>
      <aside className="order-2 border-t border-line-kitab pt-6 lg:order-1 lg:border-t-0 lg:border-r lg:pt-0 lg:pr-8 [[data-tone=tinta]_&]:border-kapur-100/25">
        {hasyiyah}
      </aside>
    </div>
  );
}

type CatatanProps = { judul: string; children: ReactNode; /** Urutan jeda animasi. */ urutan?: number };

/** Satu catatan pinggir: judul kecil + isi singkat. */
export function Catatan({ judul, children, urutan = 0 }: CatatanProps) {
  return (
    <div {...reveal("naik", urutan)} className="border-b border-line-kitab/40 py-4 first:pt-0 last:border-b-0 [[data-tone=tinta]_&]:border-kapur-100/20">
      <p className="font-display text-small font-bold italic text-annotation [[data-tone=tinta]_&]:text-kertas-200">{judul}</p>
      <div className="mt-1 text-small text-tinta-700 [[data-tone=tinta]_&]:text-kapur-200">{children}</div>
    </div>
  );
}
