import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Button,
  ButtonLink,
  Catatan,
  Container,
  Field,
  HalamanKitab,
  Heading,
  JadwalHarian,
  KabarList,
  MaknaGandul,
  MatanHasyiyah,
  ProgramList,
  Section,
  Tag,
  Text,
} from "@/components/ds";
import { jadwal, kabar, kutipanHero, program } from "@/content/home";

export const metadata: Metadata = {
  title: "Design system — Nurul Iman Al Balad",
  robots: { index: false },
};

const warna = [
  { nama: "Tinta", token: "tinta-900", hex: "#16233B", peran: "Teks utama dan permukaan gelap", kelas: "bg-tinta-900" },
  { nama: "Kapur", token: "kapur-100", hex: "#F4F5F0", peran: "Latar halaman", kelas: "bg-kapur-100" },
  { nama: "Kertas", token: "kertas-200", hex: "#F1E3A6", peran: "Halaman kitab, pita pendaftaran", kelas: "bg-kertas-200" },
  { nama: "Serambi", token: "serambi-600", hex: "#1E5B4F", peran: "Aksi utama, tautan", kelas: "bg-serambi-600" },
  { nama: "Mangsi", token: "mangsi-500", hex: "#A8322D", peran: "Makna gandul, catatan, galat", kelas: "bg-mangsi-500" },
];

const skalaTipe = [
  { kelas: "text-display-xl", label: "display-xl, 52px", contoh: "Tempat santri mengaji" },
  { kelas: "text-display-lg", label: "display-lg, 41px", contoh: "Yang dipelajari santri" },
  { kelas: "text-display-md", label: "display-md, 33px", contoh: "Sehari di pesantren" },
  { kelas: "text-display-sm", label: "display-sm, 26px", contoh: "Kabar pesantren" },
  { kelas: "text-lead", label: "lead, 21px", contoh: "Paragraf pembuka di bawah judul." },
  { kelas: "text-body", label: "body, 17px", contoh: "Teks isi untuk paragraf dan deskripsi." },
  { kelas: "text-small", label: "small, 15px", contoh: "Label formulir dan teks pendukung." },
  { kelas: "text-caption", label: "caption, 13px", contoh: "Tanggal, sumber kutipan." },
];

function Blok({ judul, catatan, children }: { judul: string; catatan: string; children: ReactNode }) {
  return (
    <div className="grid gap-6 border-t border-line py-12 lg:grid-cols-[16rem_1fr] lg:gap-12">
      <div>
        <h2 className="font-display text-display-sm font-medium">{judul}</h2>
        <p className="mt-2 text-small text-ink-muted">{catatan}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <main className="flex-1">
      <Section spacing="sm">
        <Container>
          <Heading as="h1" size="xl">
            Design system Nurul Iman Al Balad
          </Heading>
          <Text variant="lead" muted className="mt-4">
            Token, tipografi, dan komponen untuk home page pesantren. Bahan visualnya diambil dari kitab kuning:
            kertas, tinta, dan makna yang menggantung di bawah kata.
          </Text>

          <div className="mt-12">
            <Blok judul="Warna" catatan="Pakai token semantik (bg-surface, text-ink, bg-primary) di komponen. Mangsi hanya untuk penanda kecil.">
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {warna.map((w) => (
                  <li key={w.token} className="flex items-center gap-4">
                    <span className={`size-16 shrink-0 rounded-panel border border-tinta-900/15 ${w.kelas}`} />
                    <div className="text-small">
                      <p className="font-bold">{w.nama}</p>
                      <p className="text-ink-muted">
                        {w.token} ({w.hex})
                      </p>
                      <p className="text-ink-muted">{w.peran}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Blok>

            <Blok judul="Tipografi" catatan="Alegreya untuk judul, Alegreya Sans untuk isi dan UI, Amiri untuk Arab. Skala 1.25 dari 17px.">
              <ul className="grid gap-5">
                {skalaTipe.map((t, i) => (
                  <li key={t.kelas} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline">
                    <span className="text-caption text-ink-muted">{t.label}</span>
                    <span className={`${t.kelas} ${i < 4 ? "font-display font-medium tracking-[-0.015em]" : ""}`}>
                      {t.contoh}
                    </span>
                  </li>
                ))}
                <li className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline">
                  <span className="text-caption text-ink-muted">arabic, 32px</span>
                  <span lang="ar" dir="rtl" className="text-arabic text-right sm:text-left">
                    بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
                  </span>
                </li>
              </ul>
            </Blok>

            <Blok judul="Tombol" catatan="Satu tombol primary per area. Label menyebut hasil aksinya.">
              <div className="flex flex-wrap items-center gap-3">
                <Button>Daftar santri baru</Button>
                <Button variant="secondary">Lihat program</Button>
                <ButtonLink href="#" variant="link">
                  Lihat kurikulum
                </ButtonLink>
                <Button disabled>Pendaftaran ditutup</Button>
              </div>
              <div className="mt-4 flex flex-wrap gap-3 rounded-panel bg-surface-inverse p-5">
                <Button variant="inverse">Unduh brosur</Button>
              </div>
            </Blok>

            <Blok judul="Tag" catatan="Sentence case, tidak pernah huruf kapital semua.">
              <div className="flex flex-wrap gap-2">
                <Tag>Putra</Tag>
                <Tag tone="serambi">MTs</Tag>
                <Tag tone="kertas">Pendaftaran dibuka</Tag>
              </div>
            </Blok>

            <Blok
              judul="Makna gandul"
              catatan="Elemen khas. Satu kutipan per halaman, animasi hanya di hero. Terjemah utuh wajib diisi untuk pembaca layar."
            >
              <MaknaGandul {...kutipanHero} />
            </Blok>

            <Blok
              judul="Halaman kitab + matan & hasyiyah"
              catatan="Bingkai garis ganda untuk satu permukaan utama. Catatan pinggir berisi info praktis, turun ke bawah di mobile."
            >
              <HalamanKitab className="p-8">
                <MatanHasyiyah
                  hasyiyah={
                    <>
                      <Catatan judul="Pendaftaran">Dibuka sampai 30 April 2027.</Catatan>
                      <Catatan judul="Jenjang">MTs dan MA.</Catatan>
                    </>
                  }
                >
                  <Heading size="md">Judul matan</Heading>
                  <Text className="mt-3">Teks utama berada di kolom lebar; catatan pendukung di pinggir.</Text>
                </MatanHasyiyah>
              </HalamanKitab>
            </Blok>

            <Blok judul="Daftar program" catatan="Baris dengan nama Arab, bukan grid kartu identik.">
              <ProgramList items={program.slice(0, 2)} />
            </Blok>

            <Blok judul="Jadwal harian" catatan="Garis waktu dipakai karena kegiatannya memang berurutan. Hanya di permukaan tinta.">
              <div className="rounded-panel bg-surface-inverse p-6 text-ink-inverse">
                <JadwalHarian items={jadwal.slice(0, 4)} />
              </div>
            </Blok>

            <Blok judul="Kabar" catatan="Garis tebal di atas tiap kabar, tanggal dengan elemen time.">
              <KabarList items={kabar} />
            </Blok>

            <Blok judul="Formulir" catatan="Label selalu terlihat. Pesan galat menyebut cara memperbaikinya.">
              <div className="grid max-w-xl gap-4 sm:grid-cols-2">
                <Field id="ds-nama" label="Nama wali santri" />
                <Field
                  id="ds-wa"
                  label="Nomor WhatsApp"
                  defaultValue="0812"
                  error="Nomor terlalu pendek. Tulis minimal 10 angka."
                />
              </div>
            </Blok>
          </div>
        </Container>
      </Section>
    </main>
  );
}
