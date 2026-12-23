import type { FotoBanner, FotoHero, FotoKegiatan, Kabar, KataGandul, Kegiatan, KontakWhatsApp, Lokasi, Misi, Program, TargetLulusanData } from "@/components/ds";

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

/*
 * Banner pembuka. Isi `foto` dengan foto asli pesantren (mis. gedung atau santri
 * mengaji) untuk mengganti kaligrafi di bingkai mihrab:
 *   foto: { src: "/foto/banner.jpg", width: 1200, height: 1500, alt: "…" }
 * Foto potret (tegak) paling pas; taruh file di public/foto/.
 */
export const banner: {
  pengantar: string;
  nama: [string, string];
  namaAr: KataGandul[];
  deskripsi: string;
  foto?: FotoBanner;
} = {
  pengantar: "Pondok Pesantren",
  nama: ["Nurul Iman", "Al Balad"],
  namaAr: [
    { ar: "نُوْرُ", makna: "cahaya" },
    { ar: "الْإِيْمَانِ", makna: "iman" },
  ],
  deskripsi: "Mengaji kitab kuning, menghafal Al-Qur'an, dan bersekolah formal di SMP IT dalam satu lingkungan pesantren.",
};

/*
 * DRAF visi & misi: ditulis sebagai contoh, BUKAN teks resmi pesantren.
 * Ganti dengan visi & misi resmi dari pengasuh/yayasan sebelum situs tayang.
 */
export const visi =
  "Terwujudnya Generasi Qur'ani yang Beriman, Berilmu, dan Beramal Sholeh untuk Menjadi Cahaya Bagi Negeri";

export const misi: Misi[] = [
  {
    ar: "الإيمان",
    judul: "Misi Iman - Menjaga Cahaya Hati",
    isi: "Menumbuhkan keimanan dan ketakwaan melalui pembiasaan ibadah, tahsin, tahfidz Al-Qur'an, dan pembinaan akhlak mulia dalam kehidupan sehari-hari.",
  },
  {
    ar: "العلم",
    judul: "Misi Ilmu - Menyalakan Cahaya Akal",
    isi: "Menyelenggarakan pembelajaran yang aktif, kreatif, dan menyenangkan, yang memadukan ilmu umum dan ilmu agama, sehingga siswa cerdas secara intelektual, emosional, dan spiritual.",
  },
  {
    ar: "العمل",
    judul: "Misi Amal - Menebarkan Cahaya Kebaikan",
    isi: "Membentuk siswa yang peduli, mandiri, dan bertanggung jawab, yang mampu mengamalkan ilmunya melalui karya, kepemimpinan, dan pelayanan kepada masyarakat.",
  },
  {
    ar: "البيئة",
    judul: "Misi Lingkungan - Menjadi Sekolah Cahaya",
    isi: "Menciptakan lingkungan sekolah yang aman, bersih, islami, dan penuh kasih sayang, dimana guru menjadi teladan dan orang tua menjadi mitra utama pendidikan.",
  }
];

/* Target lulusan SMP IT, dari pihak sekolah. */
export const targetLulusan: TargetLulusanData = {
  utama: { besar: "3 juz", isi: "Hafal Al-Qur'an minimal 3 juz dengan bacaan yang benar." },
  lain: [
    { judul: "Berbahasa Arab dan Inggris", isi: "Mampu memakai kedua bahasa untuk komunikasi dasar." },
    { judul: "Shalat tertib, berakhlak mulia", isi: "Menjaga shalat 5 waktu dan berakhlak mulia kepada orang tua dan guru." },
    { judul: "Lulus ke SMA/MA favorit", isi: "Melanjutkan sekolah dengan nilai akademik yang unggul." },
    { judul: "Punya satu keterampilan hidup", isi: "Kepemimpinan, kewirausahaan, atau teknologi." },
  ],
};

/*
 * Latar bagian profil (paling atas): rekaman drone area pesantren, berulang tanpa suara,
 * dengan frame pertamanya sebagai poster. Untuk mengganti: taruh video di public/video/,
 * buat posternya (frame pertama), lalu ubah `src`, `width`, `height`, `alt`, dan `video`.
 * Pengunjung dengan "kurangi gerakan" atau mode hemat data hanya melihat poster.
 */
export const fotoProfil: FotoHero = {
  src: "/video/hero-pesantren-poster.jpg",
  width: 848,
  height: 478,
  alt: "Pemandangan dari udara: gedung dua lantai yang sedang dibangun di antara sawah dan rumah warga",
  fokus: "38% 50%",
  video: { mp4: "/video/hero-pesantren.mp4" },
};

/*
 * Program & kurikulum.
 * DRAF: daftar kitab, tahapan tahfidz, dan mata pelajaran di bawah ini adalah
 * contoh umum pesantren salaf-modern, BUKAN kurikulum resmi Nurul Iman Al Balad.
 * Sesuaikan dengan kurikulum dari pengasuh / bagian pendidikan sebelum situs tayang.
 */
export const program: Program[] = [
  {
    ar: "الكتب التراثية",
    nama: "Kajian kitab kuning",
    deskripsi:
      "Santri mengaji fiqih, nahwu, sharaf, dan akhlak dengan metode bandongan dan sorogan, langsung di hadapan ustadz.",
    kurikulum: {
      pengantar:
        "Kitab dipelajari bertahap dari yang paling dasar. Santri baru memulai dari tingkat awal, lalu naik tingkat sesuai kemampuannya.",
      kelompok: [
        {
          judul: "Fiqih",
          butir: [
            { nama: "Safinatun Najah", ar: "سفينة النجاة", ket: "Tingkat awal" },
            { nama: "Fathul Qarib", ar: "فتح القريب", ket: "Tingkat awal" },
            { nama: "Fathul Mu'in", ar: "فتح المعين", ket: "Tingkat lanjutan" },
          ],
        },
        {
          judul: "Nahwu & sharaf",
          butir: [
            { nama: "Al-Ajurumiyyah", ar: "الآجرومية", ket: "Tingkat awal" },
            { nama: "Amtsilah Tashrifiyyah", ar: "الأمثلة التصريفية", ket: "Tingkat awal" },
            { nama: "Al-'Imrithi", ar: "العمريطي", ket: "Tingkat menengah" },
            { nama: "Alfiyah Ibnu Malik", ar: "ألفية ابن مالك", ket: "Tingkat lanjutan" },
          ],
        },
        {
          judul: "Akidah, akhlak & hadits",
          butir: [
            { nama: "'Aqidatul 'Awam", ar: "عقيدة العوام", ket: "Tingkat awal" },
            { nama: "Ta'limul Muta'allim", ar: "تعليم المتعلم", ket: "Adab menuntut ilmu" },
            { nama: "Bulughul Maram", ar: "بلوغ المرام", ket: "Tingkat lanjutan" },
            { nama: "Tafsir Jalalain", ar: "تفسير الجلالين", ket: "Tingkat lanjutan" },
          ],
        },
      ],
      catatan:
        "Metode: bandongan setiap ba'da Maghrib, sorogan setiap sore, dan musyawarah kitab pada belajar malam. Kenaikan tingkat lewat ujian lisan membaca kitab.",
    },
  },
  {
    ar: "تحفيظ القرآن",
    nama: "Tahfidz Al-Qur'an",
    deskripsi:
      "Setoran hafalan harian dengan target yang disesuaikan kemampuan tiap santri, disertai murajaah bersama.",
    kurikulum: {
      pengantar: "Hafalan dibangun di atas bacaan yang benar. Santri baru memulai dari tahsin sebelum menambah hafalan.",
      kelompok: [
        {
          judul: "Bacaan",
          butir: [
            { nama: "Tahsin & makharijul huruf", ket: "Memperbaiki bacaan sejak pekan pertama" },
            { nama: "Tuhfatul Athfal", ar: "تحفة الأطفال", ket: "Dasar ilmu tajwid" },
            { nama: "Al-Jazariyyah", ar: "الجزرية", ket: "Tajwid lanjutan" },
          ],
        },
        {
          judul: "Hafalan",
          butir: [
            { nama: "Juz 30", ket: "Hafalan awal untuk semua santri" },
            { nama: "Target pribadi", ket: "Minimal 3 juz saat lulus, tahapannya disesuaikan kemampuan" },
            { nama: "Setoran ziyadah", ket: "Setiap pagi ba'da Subuh" },
          ],
        },
        {
          judul: "Menjaga hafalan",
          butir: [
            { nama: "Murajaah harian", ket: "Mengulang hafalan lama bersama kelompok" },
            { nama: "Tasmi'", ket: "Memperdengarkan hafalan di hadapan penguji" },
            { nama: "Wisuda tahfidz", ket: "Bagi santri yang menuntaskan target" },
          ],
        },
      ],
    },
  },
  {
    ar: "اللغة العربية",
    nama: "Bahasa Arab",
    deskripsi: "Percakapan, membaca, dan menulis Arab sebagai bekal memahami kitab tanpa harakat.",
    kurikulum: {
      kelompok: [
        {
          judul: "Keterampilan",
          butir: [
            { nama: "Muhadatsah", ar: "المحادثة", ket: "Percakapan harian di asrama" },
            { nama: "Qira'ah", ar: "القراءة", ket: "Membaca teks Arab tanpa harakat" },
            { nama: "Insya'", ar: "الإنشاء", ket: "Menulis karangan sederhana" },
          ],
        },
        {
          judul: "Pembiasaan",
          butir: [
            { nama: "Mufradat harian", ket: "Kosakata baru setiap pagi" },
            { nama: "Muhadharah", ar: "المحاضرة", ket: "Latihan pidato tiga bahasa tiap pekan" },
            { nama: "Lomba bahasa", ket: "Pidato, kaligrafi, dan cerdas cermat" },
          ],
        },
      ],
    },
  },
  {
    ar: "المدرسة",
    nama: "Sekolah formal SMP IT",
    deskripsi: "Sekolah menengah pertama Islam terpadu, kelas 7 sampai 9, dengan kurikulum nasional dan ijazah SMP.",
    kurikulum: {
      pengantar: "Sekolah berjalan setiap pagi. Pelajaran umum dipadukan dengan pembiasaan ibadah dan ilmu agama.",
      kelompok: [
        {
          judul: "Pelajaran umum",
          butir: [
            { nama: "Matematika, IPA, dan IPS" },
            { nama: "Bahasa Indonesia dan Bahasa Inggris" },
            { nama: "Pendidikan Pancasila" },
            { nama: "Informatika, PJOK, dan seni" },
          ],
        },
        {
          judul: "Penguatan keislaman",
          butir: [
            { nama: "PAI dan Budi Pekerti", ket: "Akidah, akhlak, fikih, dan sejarah Islam" },
            { nama: "Tahsin dan tahfidz", ket: "Terhubung dengan setoran hafalan di asrama" },
            { nama: "Bahasa Arab", ar: "اللغة العربية" },
          ],
        },
      ],
      catatan: "Lulusan dapat melanjutkan ke SMA, SMK, MA, atau pesantren lanjutan.",
    },
  },
];

export const jadwal: Kegiatan[] = [
  { waktu: "03.30", nama: "Qiyamul lail", keterangan: "Shalat malam dan munajat" },
  { waktu: "04.30", nama: "Shalat Subuh berjamaah", keterangan: "Dilanjutkan setoran hafalan" },
  { waktu: "07.00", nama: "Sekolah formal", keterangan: "Kelas 7 sampai 9 SMP IT" },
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
  //   ringkasan: "Formulir, syarat berkas, dan jadwal tes masuk untuk jenjang SMP IT.",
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
  {
    tanggal: "9 Maret 2024",
    tanggalISO: "2024-03-09",
    judul: "Botram santri Nurul Iman menyambut Ramadhan",
    ringkasan: "Santri berkumpul dan botram, makan bersama khas Sunda, menjelang bulan Ramadhan 1445 H.",
    href: "https://www.youtube.com/watch?v=KwPwvN1ZAbo",
    gambar: {
      // Thumbnail YouTube-nya tegak dengan bidang hitam; ini versi 16:9 dari gambar yang sama.
      src: "/foto/kabar-botram-ramadhan.jpg",
      width: 1280,
      height: 720,
      alt: "Santri putra dan putri duduk di lantai menyimak ustadz yang berbicara dengan mikrofon",
    },
    video: { label: "Tonton videonya di YouTube" },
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
    src: "/foto/penyerahan-bingkisan.jpg",
    width: 1600,
    height: 1062,
    alt: "Tiga anak memegang bingkisan buah dan tas hadiah, didampingi tiga orang dewasa di depan spanduk acara",
    judul: "Penyerahan bingkisan",
    keterangan: "Anak-anak menerima bingkisan dalam acara santunan Nurul Iman.",
    ukuran: "besar",
    fokus: "44% center",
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
    src: "/foto/setoran-hafalan.jpg",
    width: 1600,
    height: 1066,
    alt: "Dua santriwati berkerudung ungu muda memegang mikrofon di panggung acara",
    judul: "Setoran hafalan",
    keterangan: "Santriwati memperdengarkan hafalannya di hadapan hadirin.",
    fokus: "57% center",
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
    src: "/foto/maulid-nabi.jpg",
    width: 1066,
    height: 1600,
    alt: "Seorang pria berpeci dan berbaju koko biru berbicara dengan mikrofon di panggung Maulid Nabi",
    judul: "Maulid Nabi",
    keterangan: "Peringatan Maulid Nabi Muhammad SAW yang dirangkai dengan santunan anak yatim.",
    fokus: "center 63%",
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
    src: "/foto/santunan-anak-yatim.jpg",
    width: 1600,
    height: 1062,
    alt: "Pengasuh, para guru, dan anak-anak berfoto bersama di dalam Musholla Nurul Iman",
    judul: "Santunan anak yatim",
    keterangan: "Pengasuh, guru, dan anak-anak berfoto bersama dalam acara santunan di Musholla Nurul Iman.",
    ukuran: "lebar",
    fokus: "center 75%",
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
