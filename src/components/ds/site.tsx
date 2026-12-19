import Link from "next/link";
import { ButtonLink } from "./button";
import { Container } from "./layout";

export type NavItem = { label: string; href: string };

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

/** Header situs. Menu mobile memakai <details>, tanpa JavaScript klien. */
export function SiteHeader({ items = navUtama }: { items?: NavItem[] }) {
  return (
    <header className="border-b border-line bg-surface">
      <Container className="flex items-center justify-between gap-6 py-4">
        <Logo />
        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex gap-7 text-small font-medium">
            {items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="hover:text-primary">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <ButtonLink href="#pendaftaran" className="hidden! sm:inline-flex!">
            Daftar santri baru
          </ButtonLink>
          <details className="group relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-control border border-tinta-300 px-3 py-2 text-small font-bold [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav
              aria-label="Navigasi utama"
              className="absolute right-0 z-20 mt-2 w-56 rounded-control border border-line bg-surface-raised p-2 shadow-[0_8px_24px_-12px_rgb(22_35_59/0.35)]"
            >
              <ul className="grid text-body">
                {items.map((i) => (
                  <li key={i.href}>
                    <Link href={i.href} className="block rounded-tag px-3 py-2 hover:bg-kapur-200">
                      {i.label}
                    </Link>
                  </li>
                ))}
                <li className="sm:hidden">
                  <Link href="#pendaftaran" className="block rounded-tag px-3 py-2 font-bold text-primary hover:bg-kapur-200">
                    Daftar santri baru
                  </Link>
                </li>
              </ul>
            </nav>
          </details>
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
