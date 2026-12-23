# Menghubungkan formulir pendaftaran ke Google Sheets

Formulir "Pendaftaran santri baru" di home page mengirim data ke server website,
lalu server meneruskannya ke Google Apps Script yang menulis satu baris baru di
Google Sheets. Alamat skrip dan token rahasia hanya disimpan di server, tidak
terlihat oleh pengunjung.

```
Pengunjung → formulir → Server Action (src/app/actions/pendaftaran.ts)
           → Google Apps Script Web App (google-apps-script/pendaftaran.gs)
           → Google Sheets, sheet "Pendaftaran"
```

Kolom yang tercatat: Waktu daftar, Nama wali, WhatsApp (format 62…), Nama calon
santri, Jenjang (selalu "SMP IT"), Santri (Putra/Putri), Status (otomatis "Baru").

## 1. Buat spreadsheet

1. Masuk ke Google dengan akun milik pesantren, lalu buat Google Sheets baru,
   misalnya "Pendaftaran Santri Baru 2027/2028".
2. Sheet "Pendaftaran" dan baris judul kolom dibuat otomatis saat pendaftaran
   pertama masuk. Tidak perlu membuatnya manual.

## 2. Pasang skrip

1. Di spreadsheet itu, buka **Extensions → Apps Script**.
2. Hapus isi `Code.gs`, lalu tempel seluruh isi file
   `google-apps-script/pendaftaran.gs` dari proyek ini. Simpan.

## 3. Buat token rahasia

1. Buat teks acak yang panjang. Di Terminal Mac:

   ```bash
   openssl rand -hex 24
   ```

2. Di Apps Script, buka **Project Settings** (ikon roda gigi) → **Script
   Properties** → **Add script property**:
   - Property: `TOKEN`
   - Value: teks acak tadi
3. Simpan. Token yang sama nanti diisi di website.

## 4. Deploy sebagai Web App

1. Klik **Deploy → New deployment**.
2. Pada "Select type", pilih **Web app**.
3. Isi:
   - Description: `Penerima pendaftaran`
   - Execute as: **Me**
   - Who has access: **Anyone**
     (dibutuhkan agar server website bisa mengirim data; data tetap dilindungi
     token, permintaan tanpa token yang benar ditolak)
4. Klik **Deploy**, lalu izinkan akses saat diminta.
5. Salin **Web app URL** (berakhiran `/exec`).
6. Cek: buka URL itu di browser. Harus muncul
   `{"ok":true,"info":"Penerima pendaftaran aktif"}`.

## 5. Isi variabel lingkungan website

Salin `.env.example` menjadi `.env.local` (untuk komputer sendiri), lalu isi:

```
GOOGLE_SHEETS_WEBAPP_URL=https://script.google.com/macros/s/…/exec
GOOGLE_SHEETS_TOKEN=teks-acak-yang-sama-dengan-Script-Property-TOKEN
```

Saat website di-hosting (misalnya Vercel), isi dua variabel yang sama di
pengaturan Environment Variables hosting, lalu deploy ulang.

`.env.local` tidak ikut ke Git. Jangan menaruh token di file lain yang di-commit.

## 6. Uji

Kirim satu pendaftaran percobaan dari website. Baris baru harus muncul di sheet
"Pendaftaran". Hapus baris percobaan itu setelahnya.

## Jika ada masalah

| Yang terlihat di website | Penyebab yang mungkin |
| --- | --- |
| "Formulir sedang tidak bisa menerima pendaftaran" | `GOOGLE_SHEETS_WEBAPP_URL` atau `GOOGLE_SHEETS_TOKEN` belum diisi |
| "Pendaftaran belum terkirim…" | Token di website dan Script Property `TOKEN` berbeda, URL salah, atau deployment belum diizinkan |

Rincian galat tercatat di log server dengan awalan `[pendaftaran]`.

## Mengubah skrip

Setelah mengedit skrip, buka **Deploy → Manage deployments → Edit (ikon
pensil) → Version: New version → Deploy**. URL Web App tetap sama, jadi website
tidak perlu diubah.
