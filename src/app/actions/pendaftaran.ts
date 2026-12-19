"use server";

/*
 * Server Action formulir pendaftaran santri baru.
 * Data divalidasi di server, lalu dikirim ke Google Apps Script yang menulis
 * satu baris baru di Google Sheets. Alamat Web App & token hanya ada di server
 * (variabel lingkungan), tidak pernah dikirim ke browser.
 *
 * Variabel lingkungan (lihat .env.example):
 *   GOOGLE_SHEETS_WEBAPP_URL  URL Web App Apps Script (…/exec)
 *   GOOGLE_SHEETS_TOKEN       token rahasia, sama dengan Script Property TOKEN
 */

import { JENJANG, KATEGORI, type StatusPendaftaran } from "@/lib/pendaftaran";

function teks(fd: FormData, nama: string) {
  const v = fd.get(nama);
  return typeof v === "string" ? v.trim().replace(/\s+/g, " ") : "";
}

/** Ubah 0812…, +62 812-…, 62812… menjadi 62812… */
function normalisasiWhatsApp(input: string) {
  let angka = input.replace(/[\s\-().]/g, "");
  if (angka.startsWith("+")) angka = angka.slice(1);
  if (angka.startsWith("0")) angka = `62${angka.slice(1)}`;
  if (angka.startsWith("8")) angka = `62${angka}`;
  return /^62\d{8,13}$/.test(angka) ? angka : null;
}

export async function kirimPendaftaran(
  _sebelumnya: StatusPendaftaran,
  formData: FormData,
): Promise<StatusPendaftaran> {
  const nilai = {
    namaWali: teks(formData, "namaWali"),
    whatsapp: teks(formData, "whatsapp"),
    namaSantri: teks(formData, "namaSantri"),
    jenjang: teks(formData, "jenjang"),
    kategori: teks(formData, "kategori"),
  };

  // Honeypot: kolom tersembunyi yang hanya diisi bot. Pura-pura berhasil.
  if (teks(formData, "website")) return { status: "sukses" };

  const galat: StatusPendaftaran["galat"] = {};
  if (nilai.namaWali.length < 2) galat.namaWali = "Tulis nama lengkap wali santri.";
  if (nilai.namaWali.length > 100) galat.namaWali = "Nama terlalu panjang, maksimal 100 huruf.";
  const wa = normalisasiWhatsApp(nilai.whatsapp);
  if (!wa) galat.whatsapp = "Nomor WhatsApp belum benar. Contoh: 0812 3456 7890.";
  if (nilai.namaSantri.length < 2) galat.namaSantri = "Tulis nama lengkap calon santri.";
  if (nilai.namaSantri.length > 100) galat.namaSantri = "Nama terlalu panjang, maksimal 100 huruf.";
  if (!(JENJANG as readonly string[]).includes(nilai.jenjang)) galat.jenjang = "Pilih jenjang MTs atau MA.";
  if (!(KATEGORI as readonly string[]).includes(nilai.kategori)) galat.kategori = "Pilih santri putra atau putri.";

  if (Object.keys(galat).length > 0) {
    return { status: "galat", pesan: "Periksa lagi kolom yang ditandai merah.", galat, nilai, percobaan: Date.now() };
  }

  const url = process.env.GOOGLE_SHEETS_WEBAPP_URL;
  const token = process.env.GOOGLE_SHEETS_TOKEN;
  if (!url || !token) {
    console.error("[pendaftaran] GOOGLE_SHEETS_WEBAPP_URL atau GOOGLE_SHEETS_TOKEN belum diisi.");
    return {
      status: "galat",
      pesan: "Formulir sedang tidak bisa menerima pendaftaran. Silakan hubungi kami lewat WhatsApp.",
      nilai,
      percobaan: Date.now(),
    };
  }

  try {
    // Apps Script membalas dengan redirect 302; fetch mengikutinya otomatis.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token, ...nilai, whatsapp: wa }),
      cache: "no-store",
      redirect: "follow",
      signal: AbortSignal.timeout(15_000),
    });
    const hasil = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !hasil?.ok) {
      console.error("[pendaftaran] Apps Script menolak:", res.status, hasil?.error ?? "(balasan bukan JSON)");
      throw new Error("ditolak");
    }
  } catch (err) {
    if (!(err instanceof Error && err.message === "ditolak")) console.error("[pendaftaran] Gagal mengirim:", err);
    return {
      status: "galat",
      pesan: "Pendaftaran belum terkirim. Coba lagi beberapa saat lagi, atau hubungi kami lewat WhatsApp.",
      nilai,
      percobaan: Date.now(),
    };
  }

  return {
    status: "sukses",
    pesan: `Terima kasih, ${nilai.namaWali}. Pendaftaran ${nilai.namaSantri} sudah kami terima. Panitia akan menghubungi Anda lewat WhatsApp.`,
  };
}
