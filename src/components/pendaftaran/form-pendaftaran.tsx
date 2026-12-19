"use client";

import { useActionState, useEffect, useRef } from "react";
import { kirimPendaftaran } from "@/app/actions/pendaftaran";
import { Button, Field, SelectField } from "@/components/ds";
import { JENJANG, KATEGORI, type StatusPendaftaran } from "@/lib/pendaftaran";

const awal: StatusPendaftaran = { status: "awal" };

/**
 * Formulir pendaftaran santri baru → Server Action → Google Sheets.
 * Menampilkan status mengirim, galat per kolom, dan pesan sukses.
 */
export function FormPendaftaran({ className }: { className?: string }) {
  const [state, formAction, pending] = useActionState(kirimPendaftaran, awal);
  const pesanRef = useRef<HTMLDivElement>(null);
  const g = state.galat ?? {};
  const v = state.nilai ?? {};

  // Pindahkan fokus ke pesan hasil agar pembaca layar & pengguna keyboard tahu.
  useEffect(() => {
    const el = pesanRef.current;
    if (state.status === "awal" || !el) return;
    el.focus({ preventScroll: true });
    // scroll-mt menjaga pesan tidak tertutup header sticky
    el.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [state]);

  if (state.status === "sukses") {
    return (
      <div
        ref={pesanRef}
        tabIndex={-1}
        role="status"
        className="pendaftaran-sukses scroll-mt-28 rounded-panel border border-serambi-600/30 bg-serambi-50 p-6 outline-none"
      >
        <p className="font-display text-lead font-bold text-serambi-700">Pendaftaran terkirim</p>
        <p className="mt-2 text-body text-tinta-700">{state.pesan ?? "Terima kasih, data pendaftaran sudah kami terima."}</p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className={className}>
      <div className="grid items-start gap-4 sm:grid-cols-2">
        <Field
          id="namaWali"
          name="namaWali"
          label="Nama wali santri"
          autoComplete="name"
          required
          defaultValue={v.namaWali}
          error={g.namaWali}
        />
        <Field
          id="whatsapp"
          name="whatsapp"
          label="Nomor WhatsApp wali"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          hint="Contoh: 0812 3456 7890"
          required
          defaultValue={v.whatsapp}
          error={g.whatsapp}
        />
        <Field
          id="namaSantri"
          name="namaSantri"
          label="Nama calon santri"
          required
          defaultValue={v.namaSantri}
          error={g.namaSantri}
          className="sm:col-span-2"
        />
        {/* key: React tidak memulihkan defaultValue <select> saat formulir di-reset */}
        <SelectField
          key={`jenjang-${state.percobaan ?? 0}`}
          id="jenjang"
          name="jenjang"
          label="Jenjang"
          pilihan={JENJANG}
          placeholder="Pilih jenjang"
          keterangan={{ MTs: "Setara SMP, kelas 7 sampai 9", MA: "Setara SMA, kelas 10 sampai 12" }}
          required
          defaultValue={v.jenjang ?? ""}
          error={g.jenjang}
        />
        <SelectField
          key={`kategori-${state.percobaan ?? 0}`}
          id="kategori"
          name="kategori"
          label="Santri"
          pilihan={KATEGORI}
          placeholder="Putra atau putri"
          keterangan={{ Putra: "Asrama santri putra", Putri: "Asrama santri putri" }}
          required
          defaultValue={v.kategori ?? ""}
          error={g.kategori}
        />

        {/* Honeypot anti-bot: disembunyikan dari pengguna & pembaca layar */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {state.status === "galat" && state.pesan && (
        <div
          ref={pesanRef}
          tabIndex={-1}
          role="alert"
          className="mt-5 scroll-mt-28 rounded-control border border-mangsi-500/40 bg-white/60 px-4 py-3 text-small text-mangsi-600 outline-none"
        >
          {state.pesan}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={pending} aria-disabled={pending}>
          {pending ? "Mengirim pendaftaran…" : "Kirim formulir pendaftaran"}
        </Button>
        <p className="text-caption text-ink-muted">Data hanya dipakai panitia untuk menghubungi Anda.</p>
      </div>
    </form>
  );
}
