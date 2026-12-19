import {
  Button,
  ButtonLink,
  Catatan,
  Container,
  Field,
  GaleriKegiatan,
  HalamanKitab,
  Heading,
  JadwalHarian,
  KabarList,
  MaknaGandul,
  MatanHasyiyah,
  PetaLokasi,
  ProgramList,
  Section,
  SiteFooter,
  SiteHeader,
  Text,
  TombolWhatsApp,
  alamatSingkat,
  reveal,
} from "@/components/ds";
import { fotoKegiatan, jadwal, kabar, kontakWhatsApp, kutipanHero, lokasi, program } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {/* Hero: satu-satunya "halaman kitab" di halaman ini */}
        <Section spacing="sm" id="profil">
          <Container>
            <HalamanKitab className="px-6 py-10 sm:px-10 md:px-14 md:py-14">
              <MatanHasyiyah
                hasyiyah={
                  <>
                    <Catatan judul="Pendaftaran" urutan={4}>Santri baru 2027/2028 dibuka sampai 30 April 2027.</Catatan>
                    <Catatan judul="Jenjang" urutan={5}>MTs dan MA, putra dan putri dengan asrama terpisah.</Catatan>
                    <Catatan judul="Kunjungan" urutan={6}>Wali santri dapat berkunjung setiap Ahad kedua dan keempat.</Catatan>
                  </>
                }
              >
                <Heading as="h1" size="xl" reveal className="max-w-[18ch]">
                  Tempat santri mengaji, menghafal, dan belajar hidup bersama
                </Heading>
                <Text variant="lead" reveal={2} className="mt-5 text-tinta-700">
                  Pondok Pesantren Nurul Iman Al Balad membimbing santri usia MTs dan MA dalam kitab kuning, tahfidz Al-Qur&apos;an,
                  dan pendidikan formal.
                </Text>
                <MaknaGandul {...kutipanHero} animate className="mt-10" />
                <div {...reveal("naik", 9)} className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="#pendaftaran" size="lg">
                    Daftar santri baru
                  </ButtonLink>
                  <ButtonLink href="#program" size="lg" variant="secondary">
                    Lihat program
                  </ButtonLink>
                </div>
              </MatanHasyiyah>
            </HalamanKitab>
          </Container>
        </Section>

        <Section id="program">
          <Container>
            <div className="max-w-prose">
              <Heading reveal>Yang dipelajari santri</Heading>
              <Text muted reveal={2} className="mt-3">
                Kitab kuning menjadi inti pendidikan, didampingi hafalan Al-Qur&apos;an dan madrasah formal.
              </Text>
            </div>
            <ProgramList items={program} className="mt-12" />
          </Container>
        </Section>

        <Section tone="tinta" id="kegiatan">
          <Container className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
            <div>
              <Heading reveal>Sehari di pesantren</Heading>
              <Text muted reveal={2} className="mt-3">
                Jadwal harian santri dari sebelum Subuh sampai istirahat malam.
              </Text>
            </div>
            <JadwalHarian items={jadwal} />
          </Container>
        </Section>

        <Section id="galeri">
          <Container>
            <div className="max-w-prose">
              <Heading reveal>Foto kegiatan santri</Heading>
              <Text muted reveal={2} className="mt-3">
                Suasana belajar, beribadah, dan hidup bersama di pondok. Pilih foto untuk melihatnya lebih besar.
              </Text>
            </div>
            <GaleriKegiatan items={fotoKegiatan} className="mt-12" />
          </Container>
        </Section>

        <Section tone="raised" id="kabar">
          <Container>
            <Heading reveal>Kabar pesantren</Heading>
            <div className="mt-10">
              <KabarList items={kabar} />
            </div>
          </Container>
        </Section>

        <Section tone="kertas" id="pendaftaran">
          <Container className="grid gap-10 md:grid-cols-2 md:items-start">
            <div>
              <Heading reveal>Pendaftaran santri baru 2027/2028</Heading>
              <Text reveal={2} className="mt-3 text-tinta-700">
                Tinggalkan nomor WhatsApp, panitia akan mengirim formulir dan jadwal tes masuk.
              </Text>
            </div>
            <form {...reveal("naik", 3)} className="grid items-start gap-4 sm:grid-cols-2">
              <Field id="nama-wali" label="Nama wali santri" autoComplete="name" required />
              <Field
                id="wa"
                label="Nomor WhatsApp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                hint="Contoh: 0812 3456 7890"
                required
              />
              <div className="sm:col-span-2">
                <Button type="submit" size="lg">
                  Kirim formulir pendaftaran
                </Button>
              </div>
            </form>
          </Container>
        </Section>

        <Section id="lokasi">
          <Container>
            <div className="max-w-prose">
              <Heading reveal>Lokasi pesantren</Heading>
              <Text muted reveal={2} className="mt-3">
                Pondok berada di Desa Cihaur, Kecamatan Ciawigebang, Kabupaten Kuningan.
              </Text>
            </div>
            <PetaLokasi lokasi={lokasi} className="mt-12" />
          </Container>
        </Section>
      </main>
      <SiteFooter alamat={alamatSingkat(lokasi)} />
      <TombolWhatsApp kontak={kontakWhatsApp} />
    </>
  );
}
