# Design system Pondok Pesantren Nurul Iman Al Balad

Referensi visual hidup ada di `/design-system` (jalankan `npm run dev`).

## Arah visual

Bahan visual diambil dari kitab kuning, bukan dari ornamen "islami" generik
(pola bintang geometris, gradasi emas). Tiga perangkat khas:

1. **Makna gandul**: arti tiap kata ditulis kecil, miring, menggantung di bawah
   kata Arab, seperti santri memaknai kitab. Satu kutipan per halaman.
2. **Halaman kitab**: bingkai garis ganda di atas warna kertas kuning. Satu
   permukaan per halaman (hero).
3. **Matan & hasyiyah**: teks utama dengan catatan pinggir berisi info praktis
   (pendaftaran, jenjang, jadwal kunjungan).

Selain tiga itu, semuanya tenang: rata kiri, garis tipis, tanpa bayangan dekoratif.

## Token (`src/app/globals.css`)

| Warna | Token | Hex | Peran |
| --- | --- | --- | --- |
| Tinta | `tinta-900` | `#16233B` | Teks utama, permukaan gelap |
| Kapur | `kapur-100` | `#F4F5F0` | Latar halaman |
| Kertas | `kertas-200` | `#F1E3A6` | Halaman kitab, pita pendaftaran |
| Serambi | `serambi-600` | `#1E5B4F` | Aksi utama, tautan |
| Mangsi | `mangsi-500` | `#A8322D` | Makna gandul, catatan, galat |

Di komponen, pakai token semantik: `bg-surface`, `bg-surface-kitab`,
`bg-surface-inverse`, `text-ink`, `text-ink-muted`, `border-line`, `bg-primary`,
`text-annotation`. Palet bawaan Tailwind dimatikan (`--color-*: initial`).

**Tipografi** (`src/lib/fonts.ts`): Alegreya (`font-display`) untuk judul,
Alegreya Sans (`font-sans`) untuk isi dan UI, Amiri (`font-arabic`, otomatis
untuk `[lang="ar"]`). Skala 1.25 dari 17px: `text-caption`, `text-small`,
`text-body`, `text-lead`, `text-display-sm|md|lg|xl`, `text-arabic`.

**Radius** berjenjang: `rounded-tag` 4px, `rounded-control` 6px (tombol,
input), `rounded-panel` 2px (permukaan besar).

**Motion** (`src/components/ds/motion.tsx`): elemen ditandai dengan
`{...reveal("jenis", urutan)}` dan dijalankan oleh `MotionRuntime` di layout.

| Jenis | Dipakai untuk |
| --- | --- |
| `tulis` | Judul section "dituliskan" dari kiri (prop `reveal` pada `Heading`) |
| `naik` | Paragraf & baris konten (prop `reveal={urutan}` pada `Text`) |
| `garis` | Garis atas kabar ditarik dari kiri |
| `garis-y` | Garis waktu jadwal ditarik dari atas |
| `titik` | Titik jadwal muncul seperti stempel |

Lainnya: makna gandul menggantung dan bingkai kitab "terbuka" saat hero dimuat,
header sticky yang memadat saat digulir, garis penanda navigasi yang bergeser
ke section aktif (scroll-spy), smooth scroll antar-section, menu mobile turun,
dan tombol yang sedikit mengecil saat ditekan. Konten tidak pernah tersembunyi
bila JS mati atau `prefers-reduced-motion` aktif.

## Komponen (`src/components/ds`)

| Komponen | File | Catatan |
| --- | --- | --- |
| `Container`, `Section`, `Heading`, `Text` | `layout.tsx` | `Section tone`: kapur, raised, kertas, tinta. `Heading stabilo` memberi sapuan stabilo di belakang judul section (warna menyesuaikan tone, disapukan setelah animasi `tulis`) |
| `Button`, `ButtonLink` | `button.tsx` | primary, secondary, inverse, link |
| `MaknaGandul`, `HalamanKitab`, `MatanHasyiyah`, `Catatan` | `kitab.tsx` | Elemen khas |
| `ProgramList`, `JadwalHarian`, `KabarList`, `Tag`, `Field`, `SelectField` | `content.tsx` | |
| `SiteHeader`, `SiteFooter` | `site.tsx` | Header sticky |
| `GaleriKegiatan` | `galeri.tsx` | Bento grid (`ukuran`: besar, lebar, kecil) + lightbox `<dialog>` |
| `PetaLokasi`, `alamatSingkat` | `lokasi.tsx` | Alamat rinci + peta Google Maps (lazy), tombol petunjuk arah |
| `TombolWhatsApp`, `waUrl` | `whatsapp.tsx` | Tombol WhatsApp melayang (data di `kontakWhatsApp`) |
| `LatarArab` | `latar-arab.tsx` | Tulisan Arab samar bergaya halaman kitab di balik section (`tone` terang/gelap, `fade` tengah/kiri/kanan). Induk wajib `relative isolate`. Isinya istilah ilmu, bukan ayat. Pakai hemat: hero, kegiatan, pendaftaran, footer |
| `Banner` | `banner.tsx` | Pembuka berbingkai mihrab. Saat ini tidak dipakai di home page (data di `banner`, content/home.ts) |
| `VisiMisi` | `visi-misi.tsx` | Visi sebagai pernyataan besar, misi berlabel kata kunci Arab (bukan nomor) |
| `TargetLulusan` | `target-lulusan.tsx` | Satu capaian terukur ditonjolkan, sisanya kisi dua kolom; tiap target punya `IkonTarget` (`ikon-target.tsx`) yang tergambar saat muncul; dipakai di dalam `HalamanKitab` |
| `HeroFoto` | `hero-foto.tsx` | Section selebar layar dengan foto latar + gradasi gelap; memasang `data-tone="tinta"` sehingga Text, MaknaGandul, Catatan otomatis berwarna terang. Foto pinjaman wajib `kredit` |
| `ProgramList` + kurikulum | `content.tsx`, `program-kurikulum.tsx` | Isi `kurikulum` pada program agar "Lihat kurikulum" membuka rincian (kelompok, butir dengan nama Arab opsional, catatan) |
| `NavLinks`, `MobileMenu` | `nav-links.tsx` | Scroll-spy, menu mobile `<details>` |
| `reveal`, `MotionRuntime` | `motion.tsx`, `motion-runtime.tsx` | Animasi saat pindah section |

Formulir pendaftaran (`src/components/pendaftaran/form-pendaftaran.tsx`) terhubung ke
Google Sheets; panduan pemasangan di `docs/google-sheets-pendaftaran.md`.

## Aturan pakai

- Satu tombol primary per area; label menyebut hasilnya ("Daftar santri baru").
- Label dan tag selalu sentence case, tidak huruf kapital semua.
- Garis waktu bernomor/berjam hanya untuk konten yang memang berurutan.
- Teks Arab selalu diberi `lang="ar"` dan `dir="rtl"`; `MaknaGandul` wajib
  diberi `terjemah` agar terbaca pembaca layar.
- Konten di `src/content/home.ts` adalah contoh; ganti dengan data resmi.
- Foto kegiatan (`fotoKegiatan`) masih foto **dummy dari Unsplash**, bukan santri
  Nurul Iman Al Balad. Ganti dengan foto asli di `public/foto/kegiatan/` sebelum tayang,
  hapus `kredit`, lalu hapus `images.remotePatterns` di `next.config.ts`.
