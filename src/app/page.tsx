import {
  ButtonLink,
  Catatan,
  Container,
  GaleriKegiatan,
  HalamanKitab,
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
  TargetLulusan,
  Text,
  TombolWhatsApp,
  VisiMisi,
  alamatSingkat,
  reveal,
} from "@/components/ds";
import { FormPendaftaran } from "@/components/pendaftaran/form-pendaftaran";
import { JsonLdPesantren } from "@/components/seo/json-ld";
import { fotoKegiatan, fotoProfil, jadwal, kabar, kontakWhatsApp, kutipanHero, lokasi, misi, program, targetLulusan, visi } from "@/content/home";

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
                  <Catatan judul="Jenjang" urutan={5}>SMP IT, putra dan putri dengan asrama terpisah.</Catatan>
                  <Catatan judul="Target lulusan" urutan={6}>
                    Hafal minimal 3 juz dan lulus ke SMA/MA favorit.{" "}
                    <br />
                    <a href="#target-lulusan" className="font-bold text-kapur-50 underline decoration-1 underline-offset-4 hover:decoration-2">
                      Lihat selengkapnya
                    </a>
                  </Catatan>
                  {/* <Catatan judul="Kunjungan" urutan={7}>Wali santri dapat berkunjung setiap Ahad kedua dan keempat.</Catatan> */}
                </>
              }
            >
              <Heading as="h1" size="xl" reveal className="max-w-[18ch] text-kapur-50">
                Tempat santri mengaji, menghafal, dan belajar hidup bersama
              </Heading>
              <Text variant="lead" reveal={2} className="mt-5 max-w-[46ch] text-kapur-200">
                Pondok Pesantren Nurul Iman Al Balad membimbing santri usia SMP dalam kitab kuning, tahfidz Al-Qur&apos;an,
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
                Beriman, Berilmu, Beramal - Cahaya Bagi Negeri
              </Text>
            </div>
            <VisiMisi visi={visi} misi={misi} className="mt-12" />
          </Container>
        </Section>

        <Section id="target-lulusan">
          <Container>
            <HalamanKitab className="relative isolate px-6 py-10 sm:px-10 md:px-14 md:py-14">
              <LatarArab fade="tengah" seed={5} />
              <Heading reveal stabilo>Target lulusan</Heading>
              <Text reveal={2} className="mt-3 max-w-prose text-tinta-700">
                Setelah tiga tahun di SMP IT Nurul Iman Al Balad, lulusan diharapkan mencapai hal-hal berikut.
              </Text>
              <TargetLulusan {...targetLulusan} className="mt-10" />
            </HalamanKitab>
          </Container>
        </Section>

        <Section tone="raised" id="program">
          <Container>
            <div className="max-w-prose">
              <Heading reveal stabilo>Yang dipelajari santri</Heading>
              <Text muted reveal={2} className="mt-3">
                Kitab kuning menjadi inti pendidikan, didampingi hafalan Al-Qur&apos;an dan sekolah formal SMP IT.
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
              <Heading reveal stabilo>Foto kegiatan pesantren</Heading>
              <Text muted reveal={2} className="mt-3">
                {/* Suasana belajar, beribadah, dan hidup bersama di pondok. Pilih foto untuk melihatnya lebih besar. */}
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
                Isi data singkat berikut. Panitia akan menghubungi Anda lewat WhatsApp.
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
