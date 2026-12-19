/**
 * Membuat brosur promosi (PDF siap cetak + gambar pratinjau) ke public/brosur/.
 *
 *   npm run brosur -- https://domain-pesantren.sch.id
 *
 * Alamat website diambil dari argumen, atau dari NEXT_PUBLIC_SITE_URL di
 * .env.local / .env. Bila belum ada, brosur dibuat dengan alamat contoh dan
 * diberi penanda merah "draf" agar tidak tercetak tanpa sengaja.
 *
 * Butuh Google Chrome / Chromium (atur CHROME_PATH bila tidak ditemukan otomatis).
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { qrSvg } from "./qr.mjs";

const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(dir, "../..");
const keluar = path.join(root, "public/brosur");
const ALAMAT_CONTOH = "https://domain-pesantren-anda.sch.id";

function dariEnv() {
  for (const f of [".env.local", ".env"]) {
    const p = path.join(root, f);
    if (!fs.existsSync(p)) continue;
    const m = fs.readFileSync(p, "utf8").match(/^NEXT_PUBLIC_SITE_URL=(.+)$/m);
    if (m) return m[1].trim().replace(/^["']|["']$/g, "");
  }
  return process.env.NEXT_PUBLIC_SITE_URL;
}

let url = (process.argv[2] ?? dariEnv() ?? "").trim().replace(/\/+$/, "");
if (url && !/^https?:\/\/[^\s/]+\.[^\s]+$/.test(url)) {
  console.error(`Alamat tidak valid: ${url}\nContoh: npm run brosur -- https://nurulimanalbalad.sch.id`);
  process.exit(1);
}
if (/localhost|127\.0\.0\.1/.test(url)) url = "";
const draf = !url || url === ALAMAT_CONTOH;
if (!url) url = ALAMAT_CONTOH;

function cariChrome() {
  const kandidat = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ];
  const pw = path.join(os.homedir(), "Library/Caches/ms-playwright");
  if (fs.existsSync(pw))
    for (const d of fs.readdirSync(pw).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse())
      kandidat.push(path.join(pw, d, "chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing"),
        path.join(pw, d, "chrome-mac/Chromium.app/Contents/MacOS/Chromium"));
  const c = kandidat.find((k) => k && fs.existsSync(k));
  if (!c) throw new Error("Chrome/Chromium tidak ditemukan. Atur CHROME_PATH.");
  return c;
}

// Ikon WhatsApp diambil dari komponen website agar sama persis
const waPath = fs.readFileSync(path.join(root, "src/components/ds/whatsapp.tsx"), "utf8").match(/d="(M17\.472[^"]+)"/)[1];

const tampil = url.replace(/^https?:\/\//, "");
const template = fs.readFileSync(path.join(dir, "brosur.html"), "utf8");
const isi = (mode) =>
  template
    .replaceAll("{{MODE}}", mode)
    .replaceAll("{{QR_WEB}}", qrSvg(`${url}/`, { latar: "#FAFBF8" }))
    .replaceAll("{{QR_DAFTAR}}", qrSvg(`${url}/#pendaftaran`, { latar: "#FAFBF8" }))
    .replaceAll("{{URL_TAMPIL}}", tampil)
    .replaceAll("{{WA_PATH}}", waPath)
    .replaceAll("{{DRAF}}", draf ? `<div class="draf">Draf: QR masih memakai alamat contoh, jangan dicetak</div>` : "");

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "brosur-"));
const chrome = cariChrome();
const jalankan = (args) =>
  execFileSync(chrome, ["--headless", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", "--virtual-time-budget=20000", ...args], {
    stdio: "pipe",
  });

fs.mkdirSync(keluar, { recursive: true });

const htmlCetak = path.join(tmp, "cetak.html");
fs.writeFileSync(htmlCetak, isi(""));
const pdf = path.join(keluar, "brosur-nurul-iman-al-balad.pdf");
jalankan([`--print-to-pdf=${pdf}`, "--no-pdf-header-footer", `file://${htmlCetak}`]);

// A4 mendatar 297×210 mm = 1123×794 px CSS; skala 3 ≈ 290 dpi
for (const [mode, nama] of [["hanya-luar", "luar"], ["hanya-dalam", "dalam"]]) {
  const h = path.join(tmp, `${nama}.html`);
  fs.writeFileSync(h, isi(mode));
  const png = path.join(tmp, `${nama}.png`);
  jalankan([`--screenshot=${png}`, "--window-size=1123,794", "--force-device-scale-factor=3", `file://${h}`]);
  await sharp(png).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(keluar, `brosur-${nama}.jpg`));
}
fs.rmSync(tmp, { recursive: true, force: true });

console.log(`Brosur dibuat di public/brosur/ dengan QR ke ${url}/${draf ? "  (DRAF: alamat contoh)" : ""}`);
