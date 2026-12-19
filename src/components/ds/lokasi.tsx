import { cn } from "@/lib/cn";
import { buttonClass } from "./button";
import { reveal } from "./motion";

export type Lokasi = {
  nama: string;
  /** Baris alamat dari yang paling rinci ke paling umum. */
  baris: { label: string; nilai: string }[];
  /** Teks pencarian Google Maps bila koordinat belum diketahui. */
  petaQuery: string;
  /** "lat,lng" titik pesantren; lebih tepat daripada petaQuery. */
  koordinat?: string;
  /** Link halaman pesantren di Google Maps (ulasan, foto, jam buka). */
  petaLink?: string;
};

function tujuan(l: Lokasi) {
  return encodeURIComponent(l.koordinat ?? l.petaQuery);
}

export function petaEmbedUrl(l: Lokasi) {
  return `https://www.google.com/maps?q=${tujuan(l)}&z=16&hl=id&output=embed`;
}

export function petaBukaUrl(l: Lokasi) {
  return l.petaLink ?? `https://www.google.com/maps/search/?api=1&query=${tujuan(l)}`;
}

export function petaRuteUrl(l: Lokasi) {
  return `https://www.google.com/maps/dir/?api=1&destination=${tujuan(l)}`;
}

/** Alamat satu baris, mis. untuk footer. */
export function alamatSingkat(l: Lokasi) {
  return l.baris.map((b) => (b.label === "Kampung" ? `Kp. ${b.nilai}` : `${b.label} ${b.nilai}`)).join(", ");
}

/**
 * Alamat rinci (gaya catatan pinggir) + peta Google Maps.
 * Peta dimuat lazy, jadi tidak membebani halaman sebelum digulir ke sini.
 */
export function PetaLokasi({ lokasi, className }: { lokasi: Lokasi; className?: string }) {
  return (
    <div className={cn("grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-14", className)}>
      <div>
        <address className="not-italic">
          <p {...reveal("naik", 1)} className="font-display text-lead font-bold">
            {lokasi.nama}
          </p>
          <dl className="mt-4 border-t border-line">
            {lokasi.baris.map((b, i) => (
              <div
                key={b.label}
                {...reveal("naik", i + 2)}
                className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-line py-2.5 text-body"
              >
                <dt className="font-display text-small italic text-annotation">{b.label}</dt>
                <dd>{b.nilai}</dd>
              </div>
            ))}
          </dl>
        </address>
        <div {...reveal("naik", 7)} className="mt-7 flex flex-wrap gap-3">
          {/* <a href={petaRuteUrl(lokasi)} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
            Petunjuk arah
          </a> */}
          <a href={petaBukaUrl(lokasi)} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary")}>
            Buka di Google Maps
          </a>
        </div>
      </div>

      <div {...reveal("naik", 2)} className="relative min-h-80 overflow-hidden rounded-panel border border-line-kitab bg-kertas-100 lg:min-h-0">
        <iframe
          src={petaEmbedUrl(lokasi)}
          title={`Peta lokasi ${lokasi.nama}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      </div>
    </div>
  );
}
