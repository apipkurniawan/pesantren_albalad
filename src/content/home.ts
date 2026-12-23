import type { FotoBanner, FotoHero, FotoKegiatan, Kabar, KataGandul, Kegiatan, KontakWhatsApp, Lokasi, Misi, Program } from "@/components/ds";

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
  deskripsi: "Mengaji kitab kuning, menghafal Al-Qur'an, dan bersekolah formal MTs dan MA dalam satu lingkungan pesantren.",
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

/*
 * Latar bagian profil (paling atas): video berulang tanpa suara, dengan foto poster.
 * SEMENTARA: video stok dari Pexels (Pexels License, bebas dipakai) yang menampilkan
 * orang lain, BUKAN santri Nurul Iman Al Balad. Ganti dengan rekaman asli pesantren
 * sebelum situs tayang: taruh video di public/video/, buat posternya (frame pertama),
 * ubah `src`, `width`, `height`, `alt`, `video`, lalu hapus `kredit`.
 * Pengunjung dengan "kurangi gerakan" atau mode hemat data hanya melihat poster.
 */
export const fotoProfil: FotoHero = {
  src: "/video/hero-mengaji-poster.jpg",
  width: 1280,
  height: 720,
  alt: "Seorang berpeci putih membaca mushaf Al-Qur'an di atas karpet masjid berwarna merah",
  // Di HP (potongan tegak) geser ke kanan: tepi mushaf & karpet, bukan halaman penuh tulisan di balik teks.
  fokus: "88% 50%",
  video: { mp4: "/video/hero-mengaji.mp4", webm: "/video/hero-mengaji.webm" },
  kredit: {
    teks: "Video sementara: Ammad Rasool (Pexels)",
    url: "https://www.pexels.com/video/a-man-reading-the-quran-in-a-mosque-20358431/",
  },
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
        "Kitab dipelajari bertahap dari yang paling dasar. Santri MTs memulai dari tingkat awal, santri MA melanjutkan ke tingkat lanjutan.",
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
            { nama: "Target pribadi", ket: "Ditetapkan bersama ustadz sesuai kemampuan" },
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
    nama: "Madrasah formal",
    deskripsi: "Jenjang MTs dan MA dengan kurikulum nasional, ijazah resmi, dan bimbingan masuk perguruan tinggi.",
    kurikulum: {
      pengantar: "Madrasah berjalan setiap pagi mengikuti kurikulum Kementerian Agama, sehingga ijazahnya setara SMP dan SMA.",
      kelompok: [
        {
          judul: "MTs, kelas 7 sampai 9",
          butir: [
            { nama: "Mapel agama", ket: "Al-Qur'an Hadits, Akidah Akhlak, Fikih, SKI, Bahasa Arab" },
            { nama: "Mapel umum", ket: "Matematika, IPA, IPS, Bahasa Indonesia, Bahasa Inggris, PPKn" },
            { nama: "Ujian akhir madrasah", ket: "Ijazah resmi MTs" },
          ],
        },
        {
          judul: "MA, kelas 10 sampai 12",
          butir: [
            { nama: "Mapel agama", ket: "Tafsir, Hadits, Ushul Fikih, Ilmu Kalam, Bahasa Arab" },
            { nama: "Mapel umum & peminatan", ket: "Sesuai Kurikulum Merdeka" },
            { nama: "Bimbingan kuliah", ket: "Persiapan seleksi PTN dan PTKIN" },
          ],
        },
      ],
    },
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
