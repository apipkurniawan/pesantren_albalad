import type { FotoKegiatan, Kabar, KataGandul, Kegiatan, KontakWhatsApp, Lokasi, Program } from "@/components/ds";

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
  // {
  //   tanggal: "12 Desember 2026",
  //   tanggalISO: "2026-12-12",
  //   judul: "Pendaftaran santri baru 2027/2028 dibuka",
  //   ringkasan: "Formulir, syarat berkas, dan jadwal tes masuk untuk jenjang MTs dan MA.",
  //   href: "#kabar-1",
  // },
  // {
  //   tanggal: "28 November 2026",
  //   tanggalISO: "2026-11-28",
  //   judul: "Khataman kitab Alfiyah santri kelas akhir",
  //   ringkasan: "Santri menyelesaikan hafalan seribu bait nadzam nahwu.",
  //   href: "#kabar-2",
  // },
  // {
  //   tanggal: "9 November 2026",
  //   tanggalISO: "2026-11-09",
  //   judul: "Jadwal kunjungan wali santri semester genap",
  //   ringkasan: "Kunjungan dibagi per asrama agar tidak bertabrakan dengan jam mengaji.",
  //   href: "#kabar-3",
  // },
  {
    tanggal: "19 Oktober 2024",
    tanggalISO: "2024-10-19",
    judul: "Maulid Akbar & santunan yatim piatu Madrasah Nurul Iman",
    ringkasan:
      "Peringatan Maulid Nabi 1446 H di Dusun Kramat, Desa Cihaur, dengan siraman rohani oleh K.H. Olan Maulana HB, S.Pd., penampilan dakwah santri, dan santunan anak yatim piatu.",
    href: "https://www.youtube.com/watch?v=uPFHQtei3Qw",
    gambar: {
      src: "https://i.ytimg.com/vi/uPFHQtei3Qw/maxresdefault.jpg",
      width: 1280,
      height: 720,
      alt: "Poster Maulid Akbar & Santunan Yatim Piatu Madrasah Nurul Iman 1446 H, Sabtu 19 Oktober 2024",
    },
    video: { label: "Tonton siaran ulang di YouTube" },
  },
];

/*
 * Foto kegiatan santri.
 *
 * SEMENTARA: semua foto di bawah adalah foto DUMMY dari Unsplash (Unsplash License),
 * BUKAN foto santri Nurul Iman Al Balad. Ganti dengan foto asli pesantren sebelum situs tayang:
 *  1. Taruh foto di public/foto/kegiatan/ (mis. ngaji-bandongan.jpg).
 *  2. Ubah `src` ke "/foto/kegiatan/ngaji-bandongan.jpg", sesuaikan `width`/`height`,
 *     tulis `alt` & `keterangan` yang sesuai, lalu hapus `kredit`.
 *  3. Setelah semua diganti, hapus images.remotePatterns di next.config.ts.
 *
 * Urutan & `ukuran` membentuk bento grid (besar, lebar, 4× kecil, besar, lebar).
 * Bila jumlah foto berubah, atur ulang `ukuran` agar grid tetap rapat.
 */
export const fotoKegiatan: FotoKegiatan[] = [
  {
    src: "https://images.unsplash.com/photo-1649822574475-b4a49f3d8496?w=2000&q=80&fm=jpg",
    width: 2000,
    height: 1335,
    alt: "Santri berpeci putih duduk bersaf di atas karpet merah, masing-masing membaca kitab di aula terbuka",
    judul: "Ngaji bandongan",
    keterangan: "Ba'da Maghrib, santri menyimak dan memaknai kitab yang dibacakan ustadz.",
    kredit: { nama: "Muhammad Azzam", url: "https://unsplash.com/photos/a-group-of-men-sitting-on-top-of-a-red-rug-xLoEfZxoGh4" },
    ukuran: "besar",
    fokus: "center 40%",
  },
  {
    src: "https://images.unsplash.com/photo-1621841730147-3cb4dbe0c5c6?w=2000&q=80&fm=jpg",
    width: 2000,
    height: 1333,
    alt: "Rombongan santri berbaju putih, bersarung, dan berpeci berjalan bersama di jalan pondok",
    judul: "Menuju masjid",
    keterangan: "Menjelang waktu shalat, santri berjalan bersama dari asrama ke masjid.",
    kredit: { nama: "Mufid Majnun", url: "https://unsplash.com/photos/group-of-men-in-white-dress-shirt-and-black-pants-standing-on-gray-concrete-floor-during-HqYCPzhvXBk" },
    ukuran: "lebar",
    fokus: "center 35%",
  },
  {
    src: "https://images.unsplash.com/photo-1652751206921-b1e98dcac14d?w=2000&q=80&fm=jpg",
    width: 2000,
    height: 1502,
    alt: "Jari santri menunjuk baris ayat pada mushaf Al-Qur'an yang terbuka",
    judul: "Setoran hafalan",
    keterangan: "Setiap pagi selepas Subuh, satu per satu santri menyetorkan hafalannya.",
    kredit: { nama: "Masjid MABA", url: "https://unsplash.com/photos/a-person-sitting-down-reading-a-book-rLOvfbd9r7U" },
  },
  {
    src: "https://images.unsplash.com/photo-1719804320357-ef9d9cfb2108?w=2000&q=80&fm=jpg",
    width: 2000,
    height: 1333,
    alt: "Dua santri bersarung duduk di bangku taman sambil membaca kitab bersama",
    judul: "Musyawarah kitab",
    keterangan: "Belajar malam: santri membahas ulang pelajaran berdua atau dalam kelompok kecil.",
    kredit: { nama: "Muh Makhlad", url: "https://unsplash.com/photos/a-couple-of-men-sitting-on-top-of-a-bench-56oH4XytXko" },
    fokus: "center 30%",
  },
  {
    src: "https://images.unsplash.com/photo-1700716137543-ef7d4d78c5f3?w=2000&q=80&fm=jpg",
    width: 2000,
    height: 1123,
    alt: "Jamaah duduk bersila memenuhi ruang utama masjid yang berpilar",
    judul: "Kajian di masjid",
    keterangan: "Selepas shalat berjamaah, santri menyimak kajian umum di masjid.",
    kredit: { nama: "abu mikayla", url: "https://unsplash.com/photos/a-group-of-people-sitting-on-the-floor-of-a-mosque-oD4BvNSaU0k" },
  },
  {
    src: "https://images.unsplash.com/photo-1619238538198-0a71b158ea7c?w=2000&q=80&fm=jpg",
    width: 2000,
    height: 1333,
    alt: "Santri berpeci putih menengadahkan tangan berdoa bersama kiai",
    judul: "Doa khataman",
    keterangan: "Syukuran santri yang menyelesaikan hafalan dan kitab, ditutup doa bersama.",
    kredit: { nama: "Mufid Majnun", url: "https://unsplash.com/photos/group-of-people-wearing-white-thobe-LMhV-y4R5ng" },
    fokus: "center 30%",
  },
  {
    src: "https://images.unsplash.com/photo-1719804320342-b7ebb6bc0ecb?w=2000&q=80&fm=jpg",
    width: 2000,
    height: 1333,
    alt: "Tiga santriwati berkerudung putih membaca kitab bersama di halaman pondok",
    judul: "Murajaah santriwati",
    keterangan: "Santriwati mengulang pelajaran bersama sebelum masuk kelas.",
    kredit: { nama: "Muh Makhlad", url: "https://unsplash.com/photos/a-group-of-women-standing-next-to-each-other-Is4G8J1gqE8" },
    ukuran: "besar",
    fokus: "center 30%",
  },
  {
    src: "https://images.unsplash.com/photo-1738835934988-ed0d238e8299?w=2000&q=80&fm=jpg",
    width: 2000,
    height: 1123,
    alt: "Pelatih dan santri berseragam putih berlatih jurus pencak silat di halaman",
    judul: "Pencak silat",
    keterangan: "Latihan bela diri di halaman pondok pada sore hari.",
    kredit: { nama: "Syaiful Lil M", url: "https://unsplash.com/photos/a-group-of-men-practicing-karate-in-front-of-a-building-_Y6DIBvwyoI" },
    ukuran: "lebar",
    fokus: "center 40%",
  },
];

/*
 * Lokasi pesantren. `koordinat` menentukan pin peta & rute; `petaLink` membuka
 * halaman pesantren di Google Maps ("Pondok Pesantren Nurul Iman Al Balad").
 */
export const lokasi: Lokasi = {
  nama: "Pondok Pesantren Nurul Iman Al Balad",
  baris: [
    { label: "Kampung", nilai: "Kramat, RT 003 / RW 002" },
    { label: "Desa", nilai: "Cihaur" },
    { label: "Kecamatan", nilai: "Ciawigebang" },
    { label: "Kabupaten", nilai: "Kuningan" },
    { label: "Provinsi", nilai: "Jawa Barat" },
  ],
  petaQuery: "Pondok Pesantren Nurul Iman Al Balad, Cihaur, Ciawigebang, Kuningan",
  koordinat: "-6.9512486,108.5737456",
  petaLink: "https://maps.app.goo.gl/PXzB3ce1KNguLMraA",
};

/* Kontak WhatsApp untuk tombol melayang di pojok kanan bawah. */
export const kontakWhatsApp: KontakWhatsApp = {
  nama: "Ustadz Andi Abdul Aziz",
  nomor: "6281224782684", // +62 812-2478-2684, format internasional tanpa + dan spasi
  pesan: "Assalamu'alaikum Ustadz Andi, saya ingin bertanya tentang Pondok Pesantren Nurul Iman Al Balad.",
};
