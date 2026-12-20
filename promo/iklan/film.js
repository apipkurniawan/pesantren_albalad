// Iklan jasa website profil sekolah/pesantren. Fungsi murni dari waktu: window.seek(t) melukis frame t.
// Waktu dalam ketukan (u) pada grid beats.json (96 BPM, 64 ketukan = 40 detik). Rencana: docs/shotlist.md.
// Semua layar adalah screenshot asli situs Pondok Pesantren Nurul Iman Al Balad (assets/cap/).
import * as M from './lib/motion.js';

const { W, H, FORMAT, E, prog, lerp, clamp, springU, SPRING, wobble, font, layout, fitSize, text, fill, rrect, mix, noise1, bump } = M;

// ---------------------------------------------------------------- isi kartu penutup (ganti di sini)
const BRAND = 'Studio Web Sekolah';
const KONTAK = 'WA 0812 9352 8605';
const CTA = ['Pesan website profil', 'sekolah Anda'];

// ---------------------------------------------------------------- token situs
const C = {
  tinta: '#16233B', tintaGelap: '#0D1626', kapur: '#F4F5F0', kertas: '#F1E3A6',
  serambi: '#1E5B4F', mangsi: '#A8322D', abu: '#56637A', stabilo: '#EAD47E',
};
const DISPLAY = 'Display', UI = 'UI';
const P = FORMAT.portrait;

// ---------------------------------------------------------------- adegan (ketukan)
// dev: layar di dalam perangkat. hp/desk: kunci gambar; switch: ganti layar setelah ketukan "at" (klik).
const SC = [
  { a: 0, b: 4, dark: true, lines: ['Wali santri', 'mencari pondok', 'lewat HP.'], mark: ['HP.'], hook: true },
  { a: 4, b: 8, dark: true, lines: ['Pesantren', 'Anda sudah', 'ketemu?'], mark: ['ketemu?'], hook: true },
  { a: 8, b: 15, kicker: 'Contoh karya kami', lines: ['Website profil yang', 'rapi & berwibawa'], mark: ['berwibawa'],
    dev: { hp: 'hp_hero', desk: 'desk_hero', z: [1, 1.06] } },
  { a: 15, b: 19, kicker: 'Fitur 01', lines: ['Visi & misi', 'tersaji jelas'], mark: ['misi'],
    dev: { hp: 'hp_visi', desk: 'desk_visi', z: [1, 1.04] } },
  { a: 19, b: 25, kicker: 'Fitur 02', lines: ['Program & kurikulum,', 'sekali klik'], mark: ['sekali', 'klik'],
    dev: { hp: 'hp_program', desk: 'desk_program', tap: [200, 1459], at: 22, hp2: 'hp_kurikulum', desk2: 'desk_kurikulum', z: [1, 1.05] } },
  { a: 25, b: 29, dark: true, kicker: 'Fitur 03', lines: ['Jadwal harian', 'santri'], mark: ['harian'],
    dev: { hp: 'hp_jadwal', desk: 'desk_jadwal', z: [1, 1.05] } },
  { a: 29, b: 35, kicker: 'Fitur 04', lines: ['Galeri kegiatan', 'dengan lightbox'], mark: ['Galeri'],
    dev: { hp: 'hp_galeri', desk: 'desk_galeri', tap: [585, 1313], at: 32, hp2: 'hp_lightbox', desk2: 'desk_lightbox', z: [1, 1.04] } },
  { a: 35, b: 39, kicker: 'Fitur 05', lines: ['Kabar & video', 'kegiatan'], mark: ['video'],
    dev: { hp: 'hp_kabar', desk: 'desk_kabar', z: [1, 1.18], focus: [585 / 1170, 959 / 2532] } },
  { a: 39, b: 45, kicker: 'Fitur 06', lines: ['Pendaftaran online'], mark: ['online'],
    sub: { at: 41, text: 'Data langsung masuk Google Sheets' },
    dev: { hp: 'hp_form', desk: 'desk_form', scroll: [0, 1], tap: [409, 2425], tapAt: 43.5, z: [1, 1] } },
  { a: 45, b: 49, kicker: 'Fitur 07', lines: ['Peta lokasi &', 'tombol WhatsApp'], mark: ['WhatsApp'],
    dev: { hp: 'hp_lokasi', desk: 'desk_lokasi', ping: [1030, 2395], pingDesk: [2610, 1665], pingAt: 46.5, z: [1, 1.04] } },
  { a: 49, b: 54, kicker: 'Responsif', lines: ['Tampil bagus', 'di HP'], mark: ['HP'], phones: true },
  { a: 54, b: 58, kicker: 'SEO', lines: ['Cepat & mudah', 'ditemukan di Google'], mark: ['Google'], seo: true },
  { a: 58, b: 64.5, end: true, bg: C.kertas },
];
const DEV = SC.filter((s) => s.dev);
const bgOf = (s) => s.bg || (s.dark ? C.tinta : C.kapur);

// ---------------------------------------------------------------- bunyi: [ketukan, label, sfx, opsi]
const HITS = [
  [0, 'hook kata 1', 'pop', { pitch: 'D5' }],
  [0.5, 'hook kata 2', 'pop', { pitch: 'F5' }],
  [1, 'hook kata 3', 'pop', { pitch: 'A5' }],
  [2, 'stabilo HP', 'whoosh', { len: 0.3, from: 1800, to: 4000 }],
  [4, 'hook 2', 'click'],
  [5, 'stabilo ketemu', 'whoosh', { len: 0.3, from: 1800, to: 4000 }],
  [8, 'perangkat masuk', 'impact'],
  [15, 'visi', 'whoosh', { len: 0.4 }],
  [19, 'program', 'whoosh', { len: 0.4, from: 2400, to: 600 }],
  [21.6, 'tap kurikulum', 'tick'],
  [22, 'kurikulum terbuka', 'pop', { pitch: 'A5' }],
  [25, 'jadwal', 'whoosh', { len: 0.4 }],
  [29, 'galeri', 'whoosh', { len: 0.4, from: 2400, to: 600 }],
  [31.6, 'tap foto', 'tick'],
  [32, 'lightbox', 'pop', { pitch: 'D6' }],
  [35, 'kabar', 'whoosh', { len: 0.4 }],
  [39, 'formulir', 'whoosh', { len: 0.4, from: 2400, to: 600 }],
  [41, 'google sheets', 'blip', { pitch: 'A5' }],
  [43.5, 'kirim', 'tick'],
  [43.8, 'terkirim', 'bell', { pitch: 'A5' }],
  [45, 'lokasi', 'whoosh', { len: 0.4 }],
  [46.5, 'tombol wa', 'boing', { pitch: 'D5', to: 'A5' }],
  [49, 'tiga hp', 'thud'],
  [49.5, 'hp 2', 'pop', { pitch: 'F5' }],
  [50, 'hp 3', 'pop', { pitch: 'A5' }],
  [54, 'seo', 'whoosh', { len: 0.4 }],
  [55, 'kartu og', 'click'],
  [58, 'kartu penutup', 'impact'],
  [59, 'cta', 'bell', { pitch: 'D6' }],
];

// ---------------------------------------------------------------- latar tulisan Arab (Amiri, samar)
const ARAB = ['طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ', 'نور الإيمان', 'الكتب التراثية', 'تحفيظ القرآن', 'اللغة العربية', 'العلم', 'الأدب'];
function latarArab(ctx, u, dark, alpha = 1) {
  const size = P ? 64 : 58, gap = size * 2.1;
  ctx.save();
  ctx.globalAlpha = (dark ? 0.085 : 0.07) * alpha;
  ctx.fillStyle = dark ? C.kertas : C.tinta;
  ctx.font = `400 ${size}px Arab`;
  ctx.direction = 'rtl'; ctx.textAlign = 'right';
  for (let r = 0, y = size; y < H + size; r++, y += gap) {
    const line = Array.from({ length: 6 }, (_, k) => ARAB[(r * 3 + k) % ARAB.length]).join('   ·   ');
    const x = W + 200 + ((u * 9 + r * 173) % 400) * (r % 2 ? 1 : -1);
    ctx.fillText(line, x, y);
  }
  ctx.restore();
}

// kaligrafi besar di pembuka: potongan matan hero situs, bergeser pelan
function hookArab(ctx, u) {
  const size = P ? 150 : 210;
  ctx.save();
  ctx.globalAlpha = 0.16 * clamp(springU(u, -0.5, SPRING.gentle)) * (1 - prog(u, 7.6, 8.1));
  ctx.fillStyle = C.kertas; ctx.font = `400 ${size}px Arab`;
  ctx.direction = 'rtl'; ctx.textAlign = 'right';
  const y = P ? H * 0.74 : H * 0.86;
  ctx.fillText('طَلَبُ الْعِلْمِ فَرِيضَةٌ', (P ? W - 30 : W + 120) - u * (P ? 14 : 40), y);
  ctx.restore();
}

// ---------------------------------------------------------------- tipografi judul
function headLayout(ctx, s) {
  if (s.hook) {
    const max = P ? FORMAT.safe.w : W * 0.78;
    const size = Math.min(P ? 160 : 150, ...s.lines.map((l) => fitSize(ctx, l, 700, DISPLAY, max)));
    const lh = size * 1.06;
    const x = P ? FORMAT.safe.x : 140;
    const y0 = H * (P ? 0.44 : 0.5) - (s.lines.length * lh) / 2 + size * 0.78;
    return { size, lh, x, y0 };
  }
  const max = P ? FORMAT.safe.w : 690;
  const size = Math.min(P ? 96 : 84, ...s.lines.map((l) => fitSize(ctx, l, 700, DISPLAY, max)));
  const lh = size * 1.08;
  const x = P ? FORMAT.safe.x : 110;
  const y0 = P ? 330 + size * 0.8 : H * 0.5 - (s.lines.length * lh) / 2 + size * 0.75;
  return { size, lh, x, y0 };
}

function headline(ctx, u, s) {
  if (!s.lines) return;
  const dark = s.dark, ink = dark ? C.kapur : C.tinta;
  const { size, lh, x, y0 } = headLayout(ctx, s);
  const f = font(size, 700, DISPLAY);
  const out = E.inBack(prog(u, s.b - 0.4, s.b - 0.02), 1.6);
  let wi = 0;
  // kicker
  if (s.kicker) {
    const k = springU(u, s.a - 0.1, SPRING.snappy);
    const kf = font(P ? 34 : 30, 700, UI);
    ctx.save();
    ctx.globalAlpha = clamp(k) * (1 - out);
    const ky = y0 - size * 1.05;
    ctx.fillStyle = dark ? C.kertas : C.mangsi;
    ctx.fillRect(x + (1 - k) * -60, ky - (P ? 12 : 10), 44 * k, 4);
    text(ctx, s.kicker.toUpperCase(), x + 60 + (1 - k) * -60, ky, kf, dark ? C.kertas : C.serambi, 'left', 3);
    ctx.restore();
  }
  s.lines.forEach((line, li) => {
    const L = layout(ctx, line, f);
    const words = line.split(' ');
    let cursor = 0;
    const by = y0 + li * lh;
    words.forEach((w) => {
      const wx = layout(ctx, line.slice(0, cursor), f).width + (cursor ? ctx.measureText(' ').width * 0 : 0);
      const ww = layout(ctx, w, f).width;
      cursor += w.length + 1;
      const t0 = s.a - (s.hook && s.a === 0 ? 0.3 : 0.05) + wi * 0.14;
      const k = springU(u, t0, SPRING.bouncy);
      wi++;
      if (k <= 0.001) return;
      // stabilo di belakang kata kunci
      if (s.mark && s.mark.includes(w)) {
        const mi = s.mark.indexOf(w);
        const mp = E.outCubic(prog(u, s.a + 1 + mi * 0.2, s.a + 1.6 + mi * 0.2));
        if (mp > 0) {
          ctx.save();
          ctx.globalAlpha = 1 - out;
          ctx.fillStyle = dark ? C.serambi : C.stabilo;
          const pad = size * 0.08;
          ctx.fillRect(x + wx - pad, by - size * 0.34 - out * size, (ww + pad * 2) * mp, size * 0.42);
          ctx.restore();
        }
      }
      ctx.save();
      ctx.globalAlpha = clamp(k * 1.4) * (1 - out);
      ctx.translate(x + wx, by + (1 - k) * size * 0.7 - out * size * 1.2);
      ctx.font = f; ctx.fillStyle = ink; ctx.textAlign = 'left';
      ctx.fillText(w, 0, 0);
      ctx.restore();
    });
    void L;
  });
  // sub baris
  if (s.sub) {
    const k = springU(u, s.sub.at, SPRING.snappy);
    if (k > 0) {
      const sf = font(P ? 44 : 38, 500, UI);
      const sy = y0 + s.lines.length * lh + (P ? 10 : 20);
      ctx.save();
      ctx.globalAlpha = clamp(k) * (1 - out);
      const tw = layout(ctx, s.sub.text, sf).width;
      rrect(ctx, x - 4, sy - (P ? 46 : 40), (tw + 44) * clamp(k), P ? 66 : 58, 12);
      ctx.fillStyle = C.serambi; ctx.fill();
      ctx.beginPath(); ctx.rect(x - 4, sy - 60, (tw + 44) * clamp(k), 90); ctx.clip();
      text(ctx, s.sub.text, x + 18, sy, sf, C.kapur);
      ctx.restore();
    }
  }
}

// ---------------------------------------------------------------- perangkat
const HP_W = 1170, HP_H = 2532;
function phoneGeom() {
  if (P) { const w = 680; return { x: (W - w) / 2, y: 660, w, h: (w * HP_H) / HP_W }; }
  const w = 280; return { x: 1650, y: 420, w, h: (w * HP_H) / HP_W };
}
function browserGeom() { return { x: 790, y: 150, w: 1060, h: 662, bar: 44 }; }

// gambar layar (cover lebar, fy memilih posisi gulir) + peta titik gambar → layar
function screenMap(img, x, y, w, h, fy, zoom, focus) {
  const s0 = w / img.width, s = s0 * zoom;
  const dw = img.width * s, dh = img.height * s;
  const [fx, ffy] = focus || [0.5, null];
  const ox = x + (w - dw) * (zoom > 1 ? fx : 0.5);
  const baseY = (h - img.height * s0) * fy;
  const oy = y + (focus ? (h - dh) * clamp(ffy) : baseY - (dh - img.height * s0) * 0.5 * 0);
  return { s, ox, oy, dw, dh, pt: (px, py) => [ox + px * s, oy + py * s] };
}
function drawScreen(ctx, img, x, y, w, h, fy, zoom, focus) {
  if (!img) return null;
  const m = screenMap(img, x, y, w, h, fy, zoom, focus);
  ctx.drawImage(img, m.ox, m.oy, m.dw, m.dh);
  return m;
}

// isi layar untuk adegan perangkat d pada ketukan u
function screenState(d, u, kind) {
  const dv = d.dev, span = prog(u, d.a, d.b);
  let key = kind === 'hp' ? dv.hp : dv.desk;
  if (dv.at && u >= dv.at) key = kind === 'hp' ? dv.hp2 : dv.desk2;
  const sub = dv.at && u >= dv.at ? prog(u, dv.at, d.b) : span;
  const zoom = Math.exp(lerp(Math.log(dv.z[0]), Math.log(dv.z[1]), E.inOutSine(sub)));
  const fy = dv.scroll && kind === 'hp' ? E.inOutCubic(prog(u, d.a + 1.5, d.b - 2)) : 0;
  return { key, zoom, fy, focus: dv.focus && kind === 'hp' ? dv.focus : null };
}

// pendorong layar: adegan lama naik keluar, adegan baru naik masuk (keduanya tampak)
function deviceContent(ctx, u, IMG, kind, x, y, w, h) {
  let i = DEV.findIndex((d) => u < d.b);
  if (i < 0) i = DEV.length - 1;
  const cur = DEV[i], prev = DEV[i - 1];
  const p = prev ? springU(u, cur.a - 0.3, SPRING.snappy) : 1;
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = C.kapur; ctx.fillRect(x, y, w, h);
  if (prev && p < 0.999) {
    const st = screenState(prev, u, kind);
    drawScreen(ctx, IMG[st.key], x, y - p * h, w, h, st.fy, st.zoom, st.focus);
  }
  const st = screenState(cur, u, kind);
  // klik: layar berkedip mengecil sedikit saat berganti
  const pulse = cur.dev.at ? 0.025 * wobble(u - cur.dev.at, 2, 6) * (u >= cur.dev.at ? 1 : 0) : 0;
  ctx.save();
  if (pulse) { ctx.translate(x + w / 2, y + h / 2); ctx.scale(1 - pulse, 1 - pulse); ctx.translate(-x - w / 2, -y - h / 2); }
  const m = drawScreen(ctx, IMG[st.key], x, y + (1 - p) * h, w, h, st.fy, st.zoom, st.focus);
  ctx.restore();
  // jari mengetuk
  if (kind === 'hp' && m) {
    const dv = cur.dev;
    const tapAt = dv.tapAt || (dv.at ? dv.at - 0.4 : null);
    if (dv.tap && tapAt != null) {
      const [tx, ty] = screenMap(IMG[dv.hp], x, y, w, h, dv.scroll ? E.inOutCubic(prog(tapAt, cur.a + 1.5, cur.b - 2)) : 0, 1).pt(...dv.tap);
      tapMark(ctx, u, tapAt, tx, ty, w);
    }
    if (dv.ping) {
      const [px, py] = screenMap(IMG[dv.hp], x, y, w, h, 0, 1).pt(...dv.ping);
      ping(ctx, u, dv.pingAt, px, py, w * 0.11);
    }
  }
  if (kind === 'desk' && cur.dev.pingDesk && m) {
    const [px, py] = screenMap(IMG[cur.dev.desk], x, y, w, h, 0, 1).pt(...cur.dev.pingDesk);
    ping(ctx, u, cur.dev.pingAt, px, py, w * 0.07);
  }
  ctx.restore();
}

function tapMark(ctx, u, t0, x, y, w) {
  const a = prog(u, t0 - 0.6, t0), b = prog(u, t0, t0 + 0.9);
  if (a <= 0 || b >= 1) return;
  const r = w * 0.055;
  ctx.save();
  // jari mendekat lalu tekan
  ctx.globalAlpha = (1 - b) * E.outCubic(a);
  ctx.fillStyle = 'rgba(22,35,59,0.35)';
  ctx.beginPath(); ctx.arc(x, y, r * (1.4 - 0.4 * E.outCubic(a)) * (1 - 0.15 * bump(u, t0, 0.2)), 0, M.TAU); ctx.fill();
  if (b > 0) {
    ctx.globalAlpha = 1 - b;
    ctx.strokeStyle = C.serambi; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x, y, r * (1 + 2.2 * E.outCubic(b)), 0, M.TAU); ctx.stroke();
  }
  ctx.restore();
}

function ping(ctx, u, t0, x, y, r) {
  for (let k = 0; k < 3; k++) {
    const b = prog(u, t0 + k * 0.5, t0 + k * 0.5 + 1.2);
    if (b <= 0 || b >= 1) continue;
    ctx.save();
    ctx.globalAlpha = (1 - b) * 0.9;
    ctx.strokeStyle = '#25D366'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(x, y, r * (0.9 + 1.6 * E.outCubic(b)), 0, M.TAU); ctx.stroke();
    ctx.restore();
  }
}

function phoneBody(ctx, x, y, w, h, content) {
  const bz = w * 0.032, r = w * 0.13;
  ctx.save();
  ctx.shadowColor = 'rgba(13,22,38,0.35)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24;
  rrect(ctx, x - bz, y - bz, w + bz * 2, h + bz * 2, r + bz);
  ctx.fillStyle = C.tintaGelap; ctx.fill();
  ctx.restore();
  ctx.save();
  rrect(ctx, x, y, w, h, r); ctx.clip();
  content(x, y, w, h);
  ctx.restore();
  // pulau kamera
  ctx.fillStyle = C.tintaGelap;
  rrect(ctx, x + w / 2 - w * 0.14, y + w * 0.03, w * 0.28, w * 0.075, w * 0.04); ctx.fill();
}

function browserBody(ctx, g, content) {
  const { x, y, w, h, bar } = g;
  ctx.save();
  ctx.shadowColor = 'rgba(13,22,38,0.3)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 26;
  rrect(ctx, x, y - bar, w, h + bar, 18); ctx.fillStyle = '#E7E9E1'; ctx.fill();
  ctx.restore();
  ['#C9CDC2', '#C9CDC2', '#C9CDC2'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 26 + i * 22, y - bar / 2, 6.5, 0, M.TAU); ctx.fill(); });
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, [0, 0, 18, 18]); ctx.clip();
  content(x, y, w, h);
  ctx.restore();
}

function devices(ctx, u, IMG) {
  if (u < 7.4 || u > 50.5) return;
  const enter = springU(u, 7.6, SPRING.gentle);
  const exit = E.inBack(prog(u, 48.6, 49.4), 1.3);
  const dy = (1 - enter) * H * 0.9 + exit * H;
  ctx.save();
  ctx.translate(0, dy);
  const land = 0.03 * wobble(u - 8.3, 2.2, 5) * (u > 8.3 ? 1 : 0);
  if (!P) {
    const g = browserGeom();
    ctx.save();
    ctx.translate(g.x + g.w / 2, g.y + g.h); ctx.scale(1 + land, 1 - land); ctx.translate(-g.x - g.w / 2, -g.y - g.h);
    browserBody(ctx, g, (x, y, w, h) => deviceContent(ctx, u, IMG, 'desk', x, y, w, h));
    ctx.restore();
    // HP menyusul sedikit lebih lambat
    const k2 = springU(u, 8.3, SPRING.bouncy);
    ctx.translate(0, (1 - k2) * 500);
  }
  const g = phoneGeom();
  ctx.save();
  ctx.translate(g.x + g.w / 2, g.y + g.h); ctx.scale(1 + land, 1 - land); ctx.translate(-g.x - g.w / 2, -g.y - g.h);
  phoneBody(ctx, g.x, g.y, g.w, g.h, (x, y, w, h) => deviceContent(ctx, u, IMG, 'hp', x, y, w, h));
  ctx.restore();
  ctx.restore();
}

// ---------------------------------------------------------------- tiga HP (u 49..54)
function threePhones(ctx, u, IMG) {
  if (u < 48.6 || u > 54.6) return;
  const out = E.inBack(prog(u, 53.6, 54.2), 1.4);
  const keys = ['hp_hero', 'hp_kurikulum', 'hp_form_top'];
  const order = [0, 2, 1]; // tengah digambar terakhir
  const conf = P
    ? [{ cx: W / 2 - 255, w: 380, rot: -0.08, y: 800 }, { cx: W / 2, w: 520, rot: 0, y: 660 }, { cx: W / 2 + 255, w: 380, rot: 0.08, y: 800 }]
    : [{ cx: 1000, w: 310, rot: -0.06, y: 250 }, { cx: 1350, w: 350, rot: 0, y: 170 }, { cx: 1700, w: 310, rot: 0.06, y: 250 }];
  order.forEach((i) => {
    const c = conf[i];
    const k = springU(u, 49 + i * 0.5 - 0.15, SPRING.bouncy);
    if (k <= 0) return;
    const h = (c.w * HP_H) / HP_W;
    const drift = noise1(u * 0.6, i + 4) * 10;
    ctx.save();
    ctx.translate(c.cx, c.y + h / 2 + (1 - k) * H * 0.7 + out * H + drift);
    ctx.rotate(c.rot * k + (1 - k) * 0.25 * (i - 1));
    phoneBody(ctx, -c.w / 2, -h / 2, c.w, h, (x, y, w, hh) => {
      ctx.fillStyle = C.kapur; ctx.fillRect(x, y, w, hh);
      const img = IMG[keys[i]];
      // layar ikut menggulir pelan
      if (img) drawScreen(ctx, img, x, y, w, hh, E.inOutSine(prog(u, 49.5, 54)) * (img.height > HP_H ? 0.25 : 0), 1);
    });
    ctx.restore();
  });
}

// ---------------------------------------------------------------- SEO (u 54..58)
const META = {
  title: 'Pondok Pesantren Nurul Iman Al Balad, Ciawigebang Kuningan',
  desc: 'Kajian kitab kuning, tahfidz Al-Qur\'an, serta MTs dan MA untuk santri putra dan putri.',
};
function wrap(ctx, str, f, maxW) {
  ctx.font = f;
  const out = []; let line = '';
  str.split(' ').forEach((w) => {
    const t = line ? line + ' ' + w : w;
    if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
  });
  if (line) out.push(line);
  return out;
}
function seo(ctx, u, IMG) {
  if (u < 53.6 || u > 58.6) return;
  const out = E.inBack(prog(u, 57.6, 58.2), 1.4);
  // kartu bagikan (gambar OG asli)
  const og = IMG.og;
  const k1 = springU(u, 55 - 0.15, SPRING.bouncy);
  const ow = P ? 860 : 820, oh = ow * (630 / 1200);
  const ox = P ? (W - ow) / 2 : 960, oy = P ? 720 : 110;
  if (og && k1 > 0) {
    ctx.save();
    ctx.translate(ox + ow / 2, oy + oh / 2 + (1 - k1) * 300 + out * H);
    ctx.rotate(-0.035 * k1 + (1 - k1) * -0.2);
    ctx.globalAlpha = clamp(k1 * 2);
    ctx.shadowColor = 'rgba(13,22,38,0.3)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 22;
    rrect(ctx, -ow / 2, -oh / 2, ow, oh, 16); ctx.fillStyle = C.kertas; ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.save(); rrect(ctx, -ow / 2, -oh / 2, ow, oh, 16); ctx.clip(); ctx.drawImage(og, -ow / 2, -oh / 2, ow, oh); ctx.restore();
    ctx.restore();
  }
  // kartu metadata: judul + deskripsi halaman yang asli
  const k2 = springU(u, 55.75, SPRING.snappy);
  if (k2 > 0) {
    const cw = P ? 860 : 820, cx = P ? (W - cw) / 2 + 30 : 990, cy = P ? oy + oh + 60 : oy + oh + 44;
    const tf = font(P ? 40 : 36, 700, UI), df = font(P ? 32 : 28, 500, UI), lf = font(P ? 24 : 22, 700, UI);
    const tl = wrap(ctx, META.title, tf, cw - 80), dl = wrap(ctx, META.desc, df, cw - 80);
    const ch = 60 + 40 + tl.length * (P ? 50 : 44) + 30 + dl.length * (P ? 42 : 38) + 30;
    ctx.save();
    ctx.translate(0, (1 - k2) * 200 + out * H);
    ctx.globalAlpha = clamp(k2 * 1.5);
    ctx.shadowColor = 'rgba(13,22,38,0.22)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    rrect(ctx, cx, cy, cw, ch, 16); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.shadowColor = 'transparent';
    let y = cy + 56;
    text(ctx, 'JUDUL & DESKRIPSI HALAMAN', cx + 40, y, lf, C.mangsi, 'left', 2.5);
    y += 56;
    tl.forEach((l) => { text(ctx, l, cx + 40, y, tf, C.tinta); y += P ? 50 : 44; });
    y += 14;
    dl.forEach((l) => { text(ctx, l, cx + 40, y, df, C.abu); y += P ? 42 : 38; });
    ctx.restore();
    // chip fitur SEO yang memang ada di situs
    const chips = ['Metadata', 'Sitemap', 'Data terstruktur'];
    const cf = font(P ? 30 : 26, 700, UI);
    let chx = cx, chy = cy + ch + (P ? 70 : 56);
    chips.forEach((c, i) => {
      const kk = springU(u, 56.5 + i * 0.25, SPRING.bouncy);
      if (kk <= 0) return;
      const tw = layout(ctx, c, cf).width + 48;
      ctx.save();
      ctx.globalAlpha = clamp(kk * 1.5) * (1 - out);
      ctx.translate(chx + tw / 2, chy + out * H); ctx.scale(kk, kk);
      rrect(ctx, -tw / 2, -30, tw, 60, 30); ctx.fillStyle = C.serambi; ctx.fill();
      text(ctx, c, 0, 10, cf, C.kapur, 'center');
      ctx.restore();
      chx += tw + 16;
    });
  }
}

// ---------------------------------------------------------------- kartu penutup (u 58..64)
function endCard(ctx, u, IMG) {
  if (u < 57.6) return;
  // HP berisi situs contoh, mengintip dari bawah/kanan
  const pk = springU(u, 58.4, SPRING.gentle);
  if (pk > 0 && IMG.hp_hero) {
    const pw = P ? 540 : 400, phh = (pw * HP_H) / HP_W;
    const pcx = P ? W * 0.7 : 1480, pty = P ? 1220 : 170;
    ctx.save();
    ctx.translate(pcx, pty + phh / 2 + (1 - pk) * H * 0.8 + noise1(u * 0.5, 7) * 8);
    ctx.rotate(P ? 0.12 : 0.06);
    phoneBody(ctx, -pw / 2, -phh / 2, pw, phh, (x, y, w, hh) => drawScreen(ctx, IMG.hp_hero, x, y, w, hh, 0, Math.exp(Math.log(1.08) * prog(u, 58.4, 64))));
    ctx.restore();
  }
  const s = FORMAT.safe;
  const x = P ? s.x : 140;
  // nama jasa
  const bsz = P ? 120 : 130;
  const bf = font(bsz, 700, DISPLAY);
  const by = P ? 520 : 300;
  const k0 = springU(u, 58 - 0.1, SPRING.bouncy);
  ctx.save();
  ctx.beginPath(); ctx.rect(0, by - bsz * 1.1, W, bsz * 1.4); ctx.clip();
  text(ctx, BRAND, x, by + (1 - k0) * bsz * 1.2, bf, C.tinta);
  ctx.restore();
  // garis mangsi
  const lp = E.outCubic(prog(u, 58.4, 59));
  ctx.fillStyle = C.mangsi; ctx.fillRect(x, by + 40, 180 * lp, 7);
  // CTA dengan stabilo
  const cs = P ? 84 : 78, cf = font(cs, 700, DISPLAY);
  CTA.forEach((line, i) => {
    const ly = by + (P ? 190 : 170) + i * cs * 1.15;
    const k = springU(u, 58.7 + i * 0.2, SPRING.bouncy);
    if (k <= 0) return;
    const lw = layout(ctx, line, cf).width;
    if (i === 1) {
      const mp = E.outCubic(prog(u, 59.4, 60));
      ctx.fillStyle = '#FBF6DC'; ctx.fillRect(x - 10, ly - cs * 0.34, (lw + 20) * mp, cs * 0.44);
    }
    ctx.save(); ctx.globalAlpha = clamp(k * 1.4);
    text(ctx, line, x, ly + (1 - k) * cs * 0.7, cf, C.tinta);
    ctx.restore();
  });
  // kontak di pil tinta
  const kk = springU(u, 60, SPRING.bouncy);
  if (kk > 0) {
    const kf = font(P ? 60 : 50, 700, UI);
    const tw = layout(ctx, KONTAK, kf).width + 96, ph = P ? 112 : 96;
    const py = by + (P ? 190 : 170) + CTA.length * cs * 1.15 + (P ? 40 : 30);
    ctx.save();
    ctx.translate(x + tw / 2, py + ph / 2); ctx.scale(kk, kk);
    rrect(ctx, -tw / 2, -ph / 2, tw, ph, ph / 2); ctx.fillStyle = C.tinta; ctx.fill();
    text(ctx, KONTAK, 0, ph * 0.17, kf, C.kertas, 'center');
    ctx.restore();
  }
  // catatan portofolio
  const np = E.outCubic(prog(u, 60.6, 61.4));
  if (np > 0) {
    ctx.save(); ctx.globalAlpha = np;
    const nf = font(P ? 32 : 28, 500, UI);
    const ny = P ? 1100 : H - 120;
    text(ctx, 'Contoh karya: website Pondok Pesantren Nurul Iman Al Balad', x, ny, nf, C.abu);
    ctx.restore();
  }
}

// ---------------------------------------------------------------- latar + pergantian warna
function background(ctx, u) {
  let i = SC.findIndex((s) => u < s.b);
  if (i < 0) i = SC.length - 1;
  const cur = SC[i], prev = SC[i - 1];
  const cb = bgOf(cur), pb = prev ? bgOf(prev) : cb;
  fill(ctx, pb);
  latarArab(ctx, u, pb === C.tinta);
  if (u < 8.2) hookArab(ctx, u);
  if (cb !== pb) {
    // sapuan dari bawah, selesai tepat di ketukan
    const p = E.inOutCubic(prog(u, cur.a - 0.5, cur.a));
    const top = H * (1 - p);
    ctx.save();
    ctx.beginPath(); ctx.rect(0, top, W, H - top); ctx.clip();
    fill(ctx, cb); latarArab(ctx, u, cb === C.tinta);
    ctx.restore();
  }
}

// ---------------------------------------------------------------- film
const CAP = 'assets/cap/';
M.film({
  fonts: [font(100, 700, DISPLAY), font(40, 500, UI), font(40, 700, UI), '400 60px Arab'],
  images: {
    hp_hero: CAP + 'hp_hero.png', desk_hero: CAP + 'desk_hero.png',
    hp_visi: CAP + 'hp_vp_visi-misi.png', desk_visi: CAP + 'desk_vp_visi-misi.png',
    hp_program: CAP + 'hp_vp_program.png', desk_program: CAP + 'desk_vp_program.png',
    hp_kurikulum: CAP + 'hp_kurikulum.png', desk_kurikulum: CAP + 'desk_kurikulum.png',
    hp_jadwal: CAP + 'hp_vp_kegiatan.png', desk_jadwal: CAP + 'desk_vp_kegiatan.png',
    hp_galeri: CAP + 'hp_vp_galeri.png', desk_galeri: CAP + 'desk_vp_galeri.png',
    hp_lightbox: CAP + 'hp_lightbox.png', desk_lightbox: CAP + 'desk_lightbox.png',
    hp_kabar: CAP + 'hp_vp_kabar.png', desk_kabar: CAP + 'desk_vp_kabar.png',
    hp_form: CAP + 'hp_el_form.png', hp_form_top: CAP + 'hp_vp_form.png', desk_form: CAP + 'desk_vp_form.png',
    hp_lokasi: CAP + 'hp_vp_lokasi.png', desk_lokasi: CAP + 'desk_vp_lokasi.png',
    og: CAP + 'og.png',
  },
  hits: HITS,
  samples: (t) => 8,
  draw(ctx, u, t, IMG) {
    background(ctx, u);
    // judul: adegan sekarang + adegan sebelumnya (sedang keluar)
    SC.forEach((s) => { if (u > s.a - 0.6 && u < s.b + 0.1) headline(ctx, u, s); });
    devices(ctx, u, IMG);
    threePhones(ctx, u, IMG);
    seo(ctx, u, IMG);
    endCard(ctx, u, IMG);
  },
});
