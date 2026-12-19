import Link from "next/link";
import { ButtonLink } from "./button";
import { Container } from "./layout";
import { MobileMenu, NavLinks, type NavItem } from "./nav-links";

export const navUtama: NavItem[] = [
  { label: "Profil", href: "#profil" },
  { label: "Program", href: "#program" },
  { label: "Kegiatan santri", href: "#kegiatan" },
  { label: "Kabar", href: "#kabar" },
  { label: "Kontak", href: "#kontak" },
];

function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-baseline gap-2.5 whitespace-nowrap">
      <span lang="ar" dir="rtl" className="font-arabic text-display-sm leading-none text-primary">
        البلد
      </span>
      <span className="font-display text-lead font-bold leading-none">Al-Balad</span>
    </Link>
  );
}

/** Header sticky. Navigasi desktop memakai scroll-spy; menu mobile memakai <details>. */
export function SiteHeader({ items = navUtama }: { items?: NavItem[] }) {
  return (
    <header className="site-header sticky top-0 z-30 border-b border-line bg-surface">
      <Container className="flex items-center justify-between gap-6 py-4">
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

export function SiteFooter() {
  return (
    <footer className="bg-tinta-950 py-12 text-tinta-300">
      <Container className="grid gap-8 text-small md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-display text-lead font-bold text-kapur-100">Pondok Pesantren Al-Balad</p>
          <p className="mt-2 max-w-prose">[Alamat resmi pesantren]</p>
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
