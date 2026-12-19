# SEO: agar website muncul di Google

Kode website sudah siap dibaca Google. Agar benar-benar muncul di hasil
pencarian, ada beberapa langkah yang hanya bisa dilakukan pemilik website.

## Yang sudah terpasang di kode

| Bagian | File | Gunanya |
| --- | --- | --- |
| Judul & deskripsi halaman | `src/lib/site.ts`, `src/app/layout.tsx` | Teks yang tampil di hasil pencarian Google |
| URL kanonis | `src/app/layout.tsx` | Mencegah Google menganggap ada halaman ganda |
| `sitemap.xml` | `src/app/sitemap.ts` | Daftar halaman untuk Google |
| `robots.txt` | `src/app/robots.ts` | Mengizinkan Google membaca situs, kecuali `/design-system` |
| Gambar pratinjau | `src/app/opengraph-image.png` | Gambar yang muncul saat link dibagikan di WhatsApp, Facebook, X |
| Data terstruktur (JSON-LD) | `src/components/seo/json-ld.tsx` | Memberi tahu Google nama, alamat, titik peta, dan kontak pesantren |
| Ikon | `src/app/icon.svg`, `favicon.ico`, `apple-icon.png` | Ikon di tab browser dan hasil pencarian |

Judul, deskripsi, dan kata kunci bisa diubah di `src/lib/site.ts`.

## Langkah pemilik website

### 1. Pasang website di domain sendiri

Google hanya bisa mengindeks website yang sudah online. Setelah punya domain
(misalnya `nurulimanalbalad.sch.id` atau `.com`), isi di pengaturan hosting:

```
NEXT_PUBLIC_SITE_URL=https://domain-anda
```

Lalu deploy ulang. Tanpa ini, sitemap dan tag kanonis akan menunjuk ke alamat
yang salah. Di Vercel, domain produksi dipakai otomatis jika variabel ini kosong,
tetapi tetap lebih aman diisi.

### 2. Daftarkan ke Google Search Console

1. Buka https://search.google.com/search-console dengan akun Google pesantren.
2. Pilih **URL prefix**, masukkan `https://domain-anda`.
3. Pilih metode verifikasi **HTML tag**. Google memberi tag seperti
   `<meta name="google-site-verification" content="AbC123..." />`.
4. Salin isi `content` saja (`AbC123...`) ke variabel hosting:
   `GOOGLE_SITE_VERIFICATION=AbC123...`, deploy ulang, lalu klik **Verify**.
   (Jika domain dibeli dengan akses DNS, metode **Domain** lewat DNS juga boleh.)
5. Di menu **Sitemaps**, kirim `sitemap.xml`.
6. Di **URL Inspection**, masukkan alamat beranda lalu klik **Request indexing**.

Biasanya website mulai muncul dalam beberapa hari sampai dua minggu.

### 3. Buat atau klaim Google Business Profile (paling berpengaruh untuk lokal)

Orang yang mencari "pesantren di Kuningan" atau "pesantren Ciawigebang" paling
sering melihat hasil Google Maps. Pesantren sudah ada di Google Maps, jadi:

1. Buka pin pesantren di Google Maps, klik **Claim this business / Kelola profil ini**.
2. Verifikasi (biasanya lewat telepon, video, atau kartu pos).
3. Lengkapi: kategori "Pesantren" atau "Sekolah Islam", jam buka, nomor WhatsApp,
   foto asli, dan **isi kolom Website dengan domain pesantren**.

Nama dan alamat di Business Profile sebaiknya sama persis dengan yang ada di website.

### 4. Cek hasil

- Data terstruktur: https://search.google.com/test/rich-results
- Pratinjau link: kirim link ke WhatsApp sendiri, atau pakai
  https://developers.facebook.com/tools/debug/
- Kecepatan & mobile: https://pagespeed.web.dev

## Agar peringkat naik dari waktu ke waktu

- **Ganti foto dummy Unsplash dengan foto asli** kegiatan pesantren, dengan
  teks `alt` yang menjelaskan isinya.
- Perbarui bagian **Kabar** secara rutin. Konten baru membuat Google lebih sering
  berkunjung. Jika kabar makin banyak, pertimbangkan halaman tersendiri per kabar
  agar tiap kabar bisa muncul di Google.
- Bagikan link website di Instagram, Facebook, grup WhatsApp alumni, dan minta
  dicantumkan di website Kemenag/dinas setempat atau media lokal Kuningan.
