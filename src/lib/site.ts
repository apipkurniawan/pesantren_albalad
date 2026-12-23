/**
 * Data situs untuk SEO: alamat website, nama, dan deskripsi yang dipakai di
 * metadata, sitemap, robots.txt, dan data terstruktur (JSON-LD).
 *
 * Isi NEXT_PUBLIC_SITE_URL dengan domain resmi (mis. https://nurulimanalbalad.sch.id)
 * di .env.local dan di hosting. Di Vercel, domain produksi dipakai otomatis bila
 * variabel itu kosong.
 */
function alamatSitus(): string {
  const dariEnv =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);
  return (dariEnv ?? "http://localhost:3000").replace(/\/+$/, "");
}

export const situs = {
  url: alamatSitus(),
  nama: "Pondok Pesantren Nurul Iman Al Balad",
  namaPendek: "Nurul Iman Al Balad",
  judul: "Pondok Pesantren Nurul Iman Al Balad, Ciawigebang Kuningan",
  deskripsi:
    "Pondok Pesantren Nurul Iman Al Balad di Desa Cihaur, Ciawigebang, Kuningan, Jawa Barat. Kajian kitab kuning, tahfidz Al-Qur'an, serta sekolah formal SMP IT untuk santri putra dan putri.",
  kataKunci: [
    "pondok pesantren",
    "pesantren Kuningan",
    "pesantren Ciawigebang",
    "pesantren Cihaur",
    "Nurul Iman Al Balad",
    "pesantren salaf",
    "kitab kuning",
    "tahfidz Al-Qur'an",
    "SMP IT Al Balad",
    "SMP IT Kuningan",
    "pendaftaran santri baru",
  ],
} as const;
