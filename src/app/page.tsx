import {
  ButtonLink,
  Catatan,
  Container,
  GaleriKegiatan,
  HeroFoto,
  LatarArab,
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
  VisiMisi,
  alamatSingkat,
  reveal,
} from "@/components/ds";
import { FormPendaftaran } from "@/components/pendaftaran/form-pendaftaran";
import { JsonLdPesantren } from "@/components/seo/json-ld";
import { fotoKegiatan, fotoProfil, jadwal, kabar, kontakWhatsApp, kutipanHero, lokasi, misi, program, visi } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {/* Profil: teks di atas foto pesantren selebar layar */}
        <HeroFoto id="profil" foto={fotoProfil}>
          <Container>
            <MatanHasyiyah
              hasyiyah={
                <>
                  <Catatan judul="Pendaftaran" urutan={4}>Santri baru 2027/2028 dibuka sampai 30 April 2027.</Catatan>
                  <Catatan judul="Jenjang" urutan={5}>MTs dan MA, putra dan putri dengan asrama terpisah.</Catatan>
                  <Catatan judul="Kunjungan" urutan={6}>Wali santri dapat berkunjung setiap Ahad kedua dan keempat.</Catatan>
                </>
              }
            >
              <Heading as="h1" size="xl" reveal className="max-w-[18ch] text-kapur-50">
                Tempat santri mengaji, menghafal, dan belajar hidup bersama
              </Heading>
              <Text variant="lead" reveal={2} className="mt-5 max-w-[46ch] text-kapur-200">
                Pondok Pesantren Nurul Iman Al Balad membimbing santri usia MTs dan MA dalam kitab kuning, tahfidz Al-Qur&apos;an,
                dan pendidikan formal.
              </Text>
              <MaknaGandul {...kutipanHero} animate className="mt-10" />
              <div {...reveal("naik", 9)} className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#pendaftaran" size="lg" variant="inverse">
                  Daftar santri baru
                </ButtonLink>
                <ButtonLink href="#program" size="lg" className="border border-kapur-100/60 text-kapur-50 hover:bg-kapur-50/10">
                  Lihat program
                </ButtonLink>
              </div>
            </MatanHasyiyah>
          </Container>
        </HeroFoto>

        <Section tone="raised" id="visi-misi">
          <Container>
            <div className="max-w-prose">
              <Heading reveal stabilo>Visi dan misi</Heading>
              <Text reveal={2} className="mt-3">
                Arah yang dijaga pesantren dalam mendidik setiap santri.
              </Text>
            </div>
            <VisiMisi visi={visi} misi={misi} className="mt-12" />
          </Container>
        </Section>

        <Section id="program">
          <Container>
            <div className="max-w-prose">
              <Heading reveal stabilo>Yang dipelajari santri</Heading>
              <Text muted reveal={2} className="mt-3">
                Kitab kuning menjadi inti pendidikan, didampingi hafalan Al-Qur&apos;an dan madrasah formal.
              </Text>
            </div>
            <ProgramList items={program} className="mt-12" />
          </Container>
        </Section>

        <Section tone="tinta" id="kegiatan" className="relative isolate overflow-hidden">
          <LatarArab tone="gelap" fade="kanan" seed={2} baris={60} />
          <Container className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
            <div>
              <Heading reveal stabilo>Sehari di pesantren</Heading>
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
              <Heading reveal stabilo>Foto kegiatan santri</Heading>
              <Text muted reveal={2} className="mt-3">
                Suasana belajar, beribadah, dan hidup bersama di pondok. Pilih foto untuk melihatnya lebih besar.
              </Text>
            </div>
            <GaleriKegiatan items={fotoKegiatan} className="mt-12" />
          </Container>
        </Section>

        <Section tone="raised" id="kabar">
          <Container>
            <Heading reveal stabilo>Kabar pesantren</Heading>
            <div className="mt-10">
              <KabarList items={kabar} />
            </div>
          </Container>
        </Section>

        <Section tone="kertas" id="pendaftaran" className="relative isolate overflow-hidden">
          <LatarArab fade="kanan" seed={3} baris={40} />
          <Container className="grid gap-10 md:grid-cols-2 md:items-start">
            <div>
              <Heading reveal stabilo>Pendaftaran santri baru 2027/2028</Heading>
              <Text reveal={2} className="mt-3 text-tinta-700">
                Isi data singkat berikut. Panitia akan menghubungi Anda lewat WhatsApp untuk mengirim syarat berkas dan jadwal tes masuk.
              </Text>
            </div>
            <div {...reveal("naik", 3)}>
              <FormPendaftaran />
            </div>
          </Container>
        </Section>

        <Section id="lokasi">
          <Container>
            <div className="max-w-prose">
              <Heading reveal stabilo>Lokasi pesantren</Heading>
              <Text muted reveal={2} className="mt-3">
                Pondok berada di Desa Cihaur, Kecamatan Ciawigebang, Kabupaten Kuningan.
              </Text>
            </div>
            <PetaLokasi lokasi={lokasi} className="mt-12" />
          </Container>
        </Section>
      </main>
      <SiteFooter alamat={alamatSingkat(lokasi)} />
      <JsonLdPesantren lokasi={lokasi} kontak={kontakWhatsApp} />
      <TombolWhatsApp kontak={kontakWhatsApp} />
    </>
  );
}
