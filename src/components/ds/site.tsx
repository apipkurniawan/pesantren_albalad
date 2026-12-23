import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "./button";
import { Container } from "./layout";
import { LatarArab } from "./latar-arab";
import { MobileMenu, NavLinks, type NavItem } from "./nav-links";

export const navUtama: NavItem[] = [
  { label: "Profil", href: "#profil" },
  { label: "Visi misi", href: "#visi-misi" },
  { label: "Program", href: "#program" },
  { label: "Kegiatan santri", href: "#kegiatan" },
  { label: "Galeri", href: "#galeri" },
  { label: "Kabar", href: "#kabar" },
  { label: "Lokasi", href: "#lokasi" },
];

function Logo() {
  return (
    <Link href="/" aria-label="Pondok Pesantren Nurul Iman Al Balad, beranda" className="flex shrink-0 items-center gap-3 whitespace-nowrap">
      <Image src="/logo/logo-al-balad.png" alt="" width={484} height={640} sizes="48px" loading="eager" className="h-12 w-auto sm:h-14" />
      <span className="grid leading-none" aria-hidden="true">
        <span className="text-caption text-ink-muted">Pondok Pesantren</span>
        <span className="mt-0.5 font-display text-body font-bold sm:text-lead">Nurul Iman Al Balad</span>
      </span>
    </Link>
  );
}

/** Header sticky. Navigasi desktop memakai scroll-spy; menu mobile memakai <details>. */
export function SiteHeader({ items = navUtama }: { items?: NavItem[] }) {
  return (
    <header className="site-header sticky top-0 z-30 border-b border-line bg-surface">
      <Container className="flex items-center justify-between gap-6 py-3">
        <Logo />
        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <NavLinks items={items} />
        </nav>
        <div className="flex items-center gap-3">
          <ButtonLink href="#pendaftaran" className="hidden! sm:inline-flex!">
            Daftar santri baru
          </ButtonLink>
          <MobileMenu items={items} cta={{ label: "Daftar santri baru", href: "#pendaftaran" }} />
        </div>
      </Container>
    </header>
  );
}

export function SiteFooter({ alamat = "[Alamat resmi pesantren]" }: { alamat?: string }) {
  return (
    <footer className="relative isolate overflow-hidden bg-tinta-950 py-12 text-tinta-300">
      <LatarArab tone="gelap" seed={4} baris={10} className="opacity-[0.045]" />
      <Container className="grid gap-8 text-small md:grid-cols-[1fr_auto]">
        <div className="flex items-start gap-5">
          <Image src="/logo/logo-al-balad.png" alt="" width={484} height={640} sizes="80px" className="h-24 w-auto shrink-0" />
          <div>
            <p className="font-display text-lead font-bold text-kapur-100">Pondok Pesantren Nurul Iman Al Balad</p>
            <address className="mt-2 max-w-prose not-italic">{alamat}</address>
          </div>
        </div>
        <ul className="grid gap-1.5">
          {navUtama.map((i) => (
            <li key={i.href}>
              <Link href={i.href} className="hover:text-kapur-100">
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
