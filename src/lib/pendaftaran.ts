/** Satu-satunya jenjang; tidak ditanyakan di formulir, tetapi tetap dicatat di kolom Jenjang Google Sheets. */
export const JENJANG = "SMP IT";
/** Pilihan formulir pendaftaran, dipakai bersama oleh formulir & Server Action. */
export const KATEGORI = ["Putra", "Putri"] as const;

export type NamaFieldPendaftaran = "namaWali" | "whatsapp" | "namaSantri" | "kategori";

export type StatusPendaftaran = {
  status: "awal" | "sukses" | "galat";
  pesan?: string;
  galat?: Partial<Record<NamaFieldPendaftaran, string>>;
  /** Nilai yang dikirim, untuk mengisi ulang formulir bila ada galat. */
  nilai?: Partial<Record<NamaFieldPendaftaran, string>>;
  /** Penanda unik tiap percobaan, untuk memasang ulang <select> dengan nilai yang dikirim. */
  percobaan?: number;
};
