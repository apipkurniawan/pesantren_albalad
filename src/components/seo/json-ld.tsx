import { situs } from "@/lib/site";
import type { KontakWhatsApp } from "@/components/ds/whatsapp";
import type { Lokasi } from "@/components/ds/lokasi";

function nilai(lokasi: Lokasi, label: string) {
  return lokasi.baris.find((b) => b.label === label)?.nilai;
}

/**
 * Data terstruktur schema.org agar Google mengenali nama, alamat, titik peta,
 * dan kontak pesantren. Uji di https://search.google.com/test/rich-results
 */
export function JsonLdPesantren({ lokasi, kontak }: { lokasi: Lokasi; kontak: KontakWhatsApp }) {
  const [lat, lng] = lokasi.koordinat?.split(",").map(Number) ?? [];
  const idOrganisasi = `${situs.url}/#pesantren`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": idOrganisasi,
        name: situs.nama,
        alternateName: [situs.namaPendek, "نور الإيمان"],
        description: situs.deskripsi,
        url: `${situs.url}/`,
        logo: `${situs.url}/logo/logo-al-balad.png`,
        image: `${situs.url}/opengraph-image.png`,
        telephone: `+${kontak.nomor}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: `Kampung ${nilai(lokasi, "Kampung")}, Desa ${nilai(lokasi, "Desa")}, Kecamatan ${nilai(lokasi, "Kecamatan")}`,
          addressLocality: `Kabupaten ${nilai(lokasi, "Kabupaten")}`,
          addressRegion: nilai(lokasi, "Provinsi"),
          addressCountry: "ID",
        },
        ...(Number.isFinite(lat) && Number.isFinite(lng)
          ? { geo: { "@type": "GeoCoordinates", latitude: lat, longitude: lng } }
          : {}),
        ...(lokasi.petaLink ? { hasMap: lokasi.petaLink } : {}),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "admissions",
          name: kontak.nama,
          telephone: `+${kontak.nomor}`,
          availableLanguage: ["id"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${situs.url}/#website`,
        url: `${situs.url}/`,
        name: situs.nama,
        inLanguage: "id-ID",
        publisher: { "@id": idOrganisasi },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Ganti "<" agar isi data tidak bisa menutup tag script.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
