import { cn } from "@/lib/cn";

/*
 * LatarArab — tulisan Arab samar di balik konten, seperti halaman kitab.
 *
 * Isinya istilah ilmu pesantren, sengaja BUKAN ayat Al-Qur'an (halaman web bisa
 * dicetak atau ditampilkan di mana saja). Murni hiasan: disembunyikan dari pembaca
 * layar (aria-hidden) dan dari cuplikan Google (data-nosnippet).
 *
 * Pakai di dalam elemen ber-`relative isolate`: latar duduk di z-index -1,
 * di atas warna latar elemen induk tetapi di bawah semua kontennya.
 * Daftar istilah yang sama dipakai brosur (scripts/brosur/buat-brosur.mjs).
 */

const ISTILAH = [
  "نُوْرُ الْإِيْمَانِ", "الْعِلْمُ", "الْأَدَبُ", "النَّحْوُ", "الصَّرْفُ", "الْفِقْهُ", "التَّوْحِيْدُ",
  "الْأَخْلَاقُ", "الْبَلَاغَةُ", "الْحَدِيْثُ", "التَّفْسِيْرُ", "التَّجْوِيْدُ", "الْمَنْطِقُ", "التَّصَوُّفُ",
  "الْكِتَابُ", "الْمَعْهَدُ", "الطَّالِبُ", "الْأُسْتَاذُ", "الْحِكْمَةُ", "الْبَرَكَةُ",
];

/** Baris acak yang deterministik (hasil server & browser sama). */
function buatBaris(benih: number, baris: number, kataPerBaris: number) {
  let s = benih;
  const acak = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: baris }, () =>
    Array.from({ length: kataPerBaris }, () => ISTILAH[Math.floor(acak() * ISTILAH.length)]).join(" "),
  );
}

const nada = {
  /** Di atas kertas / kapur: tinta gelap tipis */
  terang: "text-tinta-900 opacity-[0.055]",
  /** Di atas tinta gelap: warna kertas tipis */
  gelap: "text-kertas-200 opacity-[0.07]",
} as const;

const pudar = {
  /** Tanpa pemudaran */
  rata: "",
  /** Kuat di tepi, hampir hilang di tengah (konten utama di tengah) */
  tengah: "latar-arab-pudar-tengah",
  /** Kuat di kanan, memudar ke kiri (konten di kiri) */
  kiri: "latar-arab-pudar-kiri",
  /** Kuat di kiri, memudar ke kanan */
  kanan: "latar-arab-pudar-kanan",
} as const;

type LatarArabProps = {
  tone?: keyof typeof nada;
  fade?: keyof typeof pudar;
  /** Ubah agar pola tiap section berbeda. */
  seed?: number;
  baris?: number;
  className?: string;
};

export function LatarArab({ tone = "terang", fade = "rata", seed = 7, baris = 36, className }: LatarArabProps) {
  return (
    <div
      aria-hidden="true"
      data-nosnippet=""
      lang="ar"
      dir="rtl"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] select-none print:hidden",
        "px-4 py-3 font-arabic text-[1.375rem] leading-[2.25] md:text-[1.625rem]",
        nada[tone],
        pudar[fade],
        className,
      )}
    >
      {buatBaris(seed * 7919, baris, 28).map((b, i) => (
        <p key={i} className="whitespace-nowrap">
          {b}
        </p>
      ))}
    </div>
  );
}
