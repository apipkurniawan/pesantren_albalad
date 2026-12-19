/**
 * Penerima formulir pendaftaran santri baru — Pondok Pesantren Nurul Iman Al Balad
 *
 * Skrip ini ditempel di Google Sheets (Extensions → Apps Script), lalu di-deploy
 * sebagai Web App. Website mengirim data ke sini dari server, dan setiap
 * pendaftaran ditambahkan sebagai satu baris di sheet "Pendaftaran".
 *
 * Panduan lengkap: docs/google-sheets-pendaftaran.md
 *
 * Token rahasia TIDAK ditulis di sini. Simpan di:
 *   Project Settings → Script Properties → tambah properti
 *   Nama: TOKEN   Nilai: (sama dengan GOOGLE_SHEETS_TOKEN di website)
 */

var NAMA_SHEET = "Pendaftaran";
var KOLOM = [
  "Waktu daftar",
  "Nama wali",
  "WhatsApp",
  "Nama calon santri",
  "Jenjang",
  "Santri",
  "Status",
];

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    var token = PropertiesService.getScriptProperties().getProperty("TOKEN");
    if (!token || data.token !== token) {
      return balas({ ok: false, error: "unauthorized" });
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      ambilSheet().appendRow([
        new Date(),
        aman(data.namaWali),
        aman(data.whatsapp),
        aman(data.namaSantri),
        aman(data.jenjang),
        aman(data.kategori),
        "Baru",
      ]);
    } finally {
      lock.releaseLock();
    }

    return balas({ ok: true });
  } catch (err) {
    return balas({ ok: false, error: String(err) });
  }
}

/** Untuk mengecek di browser bahwa Web App sudah aktif. */
function doGet() {
  return balas({ ok: true, info: "Penerima pendaftaran aktif" });
}

function ambilSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(NAMA_SHEET);
  if (!sheet) {
    sheet = ss.insertSheet(NAMA_SHEET);
    sheet.appendRow(KOLOM);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, KOLOM.length).setFontWeight("bold");
    // Kolom WhatsApp sebagai teks agar angka 0 di depan tidak hilang
    sheet.getRange("C:C").setNumberFormat("@");
  }
  return sheet;
}

/**
 * Simpan sebagai teks biasa. Nilai yang diawali = + - @ diberi tanda kutip
 * agar tidak dijalankan sebagai rumus spreadsheet.
 */
function aman(nilai) {
  var s = String(nilai == null ? "" : nilai).trim().slice(0, 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function balas(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
