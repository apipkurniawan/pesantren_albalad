// Rekam bagian unggulan situs Al Balad untuk iklan, animasi reveal dibekukan di keadaan akhir.
//   node capture.mjs [url]   → iklan/assets/cap/{desk,hp}_*.png
import fs from 'node:fs';
import { chromium } from 'playwright';

const SITE = process.argv[2] || 'http://localhost:3000';
const OUT = process.cwd() + '/iklan/assets/cap/';
fs.mkdirSync(OUT, { recursive: true });

const FREEZE = `*,*::before,*::after{transition:none!important;animation-duration:0.001s!important;animation-delay:0s!important;animation-iteration-count:1!important;caret-color:transparent!important}html{scroll-behavior:auto!important}nextjs-portal{display:none!important}`;

async function prep(page) {
  await page.goto(SITE, { waitUntil: 'networkidle', timeout: 90000 });
  await page.addStyleTag({ content: FREEZE });
  // gulir sekali agar gambar lazy termuat, lalu tandai semua reveal sudah tampil
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.7) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); }
    document.querySelectorAll('[data-reveal]').forEach((el) => el.setAttribute('data-inview', ''));
    scrollTo(0, 0);
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
}

async function at(page, sel, offset = 0) {
  await page.evaluate(([s, o]) => {
    const el = document.querySelector(s);
    scrollTo(0, el.getBoundingClientRect().top + scrollY + o);
  }, [sel, offset]);
  await page.waitForTimeout(500);
}

const shot = (page, name) => page.screenshot({ path: OUT + name + '.png' });
const el = (page, sel, name) => page.locator(sel).first().screenshot({ path: OUT + name + '.png' });

async function run(tag, ctxOpts, headerH) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  await prep(page);

  await shot(page, `${tag}_hero`);
  await page.screenshot({ path: OUT + `${tag}_full.png`, fullPage: true });
  for (const id of ['visi-misi', 'program', 'kegiatan', 'galeri', 'kabar', 'pendaftaran', 'lokasi']) {
    await el(page, '#' + id, `${tag}_el_${id}`);
    await at(page, '#' + id, -headerH + 1);
    await shot(page, `${tag}_vp_${id}`);
  }

  // panel "Lihat kurikulum" terbuka
  const btn = page.locator('#program button[aria-expanded]').first();
  await btn.scrollIntoViewIfNeeded();
  await btn.click();
  await page.waitForTimeout(700);
  await page.evaluate((h) => {
    const b = document.querySelector('#program button[aria-expanded]');
    const card = b.closest('article, li, div');
    scrollTo(0, card.getBoundingClientRect().top + scrollY - h - 24);
  }, headerH);
  await page.waitForTimeout(500);
  await shot(page, `${tag}_kurikulum`);
  await el(page, '#program', `${tag}_el_program_buka`);

  // lightbox galeri
  await page.locator('#galeri button[aria-label^="Perbesar foto"]').first().click();
  await page.waitForTimeout(1200);
  await shot(page, `${tag}_lightbox`);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);

  // formulir terisi contoh (tidak dikirim)
  const f = page.locator('#pendaftaran form');
  await f.locator('[name="namaWali"]').fill('Ahmad Fauzi');
  await f.locator('[name="whatsapp"]').fill('0812 3456 7890');
  await f.locator('[name="namaSantri"]').fill('Muhammad Rizki');
  for (const n of ['jenjang', 'kategori']) {
    const s = f.locator(`select[name="${n}"]`);
    const v = await s.evaluate((e) => [...e.options].find((o) => o.value)?.value);
    if (v) await s.selectOption(v);
  }
  await page.locator('body').click({ position: { x: 2, y: 2 } }).catch(() => {});
  await at(page, '#pendaftaran', -headerH + 1);
  await shot(page, `${tag}_vp_form`);
  await el(page, '#pendaftaran', `${tag}_el_form`);
  await browser.close();
}

await run('desk', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }, 72);
await run('hp', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }, 64);
console.log(fs.readdirSync(OUT).join('\n'));
