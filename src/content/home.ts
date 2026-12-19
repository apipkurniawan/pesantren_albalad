import type { Kabar, KataGandul, Kegiatan, Program } from "@/components/ds";

/*
 * Konten contoh untuk home page. Semua angka, tanggal, dan nama kegiatan
 * di sini adalah placeholder: ganti dengan data resmi pesantren.
 */

export const kutipanHero: { kata: KataGandul[]; terjemah: string; sumber: string } = {
  kata: [
    { ar: "طَلَبُ", makna: "mencari" },
    { ar: "الْعِلْمِ", makna: "ilmu" },
    { ar: "فَرِيضَةٌ", makna: "wajib" },
    { ar: "عَلَى", makna: "atas" },
    { ar: "كُلِّ", makna: "setiap" },
    { ar: "مُسْلِمٍ", makna: "muslim" },
  ],
  terjemah: "Menuntut ilmu itu wajib bagi setiap muslim.",
  sumber: "HR. Ibnu Majah",
};

export const program: Program[] = [
  {
    ar: "الكتب التراثية",
    nama: "Kajian kitab kuning",
    deskripsi:
      "Santri mengaji fiqih, nahwu, sharaf, dan akhlak dengan metode bandongan dan sorogan, langsung di hadapan ustadz.",
    href: "#program",
  },
  {
    ar: "تحفيظ القرآن",
    nama: "Tahfidz Al-Qur'an",
    deskripsi:
      "Setoran hafalan harian dengan target yang disesuaikan kemampuan tiap santri, disertai murajaah bersama.",
    href: "#program",
  },
  {
    ar: "اللغة العربية",
    nama: "Bahasa Arab",
    deskripsi: "Percakapan, membaca, dan menulis Arab sebagai bekal memahami kitab tanpa harakat.",
    href: "#program",
  },
  {
    ar: "المدرسة",
    nama: "Madrasah formal",
    deskripsi: "Jenjang MTs dan MA dengan kurikulum nasional, ijazah resmi, dan bimbingan masuk perguruan tinggi.",
    href: "#program",
  },
];

export const jadwal: Kegiatan[] = [
  { waktu: "03.30", nama: "Qiyamul lail", keterangan: "Shalat malam dan munajat" },
  { waktu: "04.30", nama: "Shalat Subuh berjamaah", keterangan: "Dilanjutkan setoran hafalan" },
  { waktu: "07.00", nama: "Madrasah formal", keterangan: "Kelas MTs dan MA" },
  { waktu: "13.30", nama: "Istirahat siang" },
  { waktu: "15.30", nama: "Ngaji sorogan", keterangan: "Membaca kitab satu per satu di hadapan ustadz" },
  { waktu: "18.15", nama: "Maghrib dan ngaji bandongan" },
  { waktu: "20.00", nama: "Belajar malam", keterangan: "Musyawarah dan mengulang pelajaran" },
  { waktu: "22.00", nama: "Istirahat" },
];

export const kabar: Kabar[] = [
  {
    tanggal: "12 Desember 2026",
    tanggalISO: "2026-12-12",
    judul: "Pendaftaran santri baru 2027/2028 dibuka",
    ringkasan: "Formulir, syarat berkas, dan jadwal tes masuk untuk jenjang MTs dan MA.",
    href: "#kabar-1",
  },
  {
    tanggal: "28 November 2026",
    tanggalISO: "2026-11-28",
    judul: "Khataman kitab Alfiyah santri kelas akhir",
    ringkasan: "Santri menyelesaikan hafalan seribu bait nadzam nahwu.",
    href: "#kabar-2",
  },
  {
    tanggal: "9 November 2026",
    tanggalISO: "2026-11-09",
    judul: "Jadwal kunjungan wali santri semester genap",
    ringkasan: "Kunjungan dibagi per asrama agar tidak bertabrakan dengan jam mengaji.",
    href: "#kabar-3",
  },
];
