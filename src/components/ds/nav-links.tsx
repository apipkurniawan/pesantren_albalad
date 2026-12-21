"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type NavItem = { label: string; href: string };

/**
 * Navigasi desktop dengan scroll-spy: tautan section yang sedang dibaca
 * ditandai, dan garis penanda bergeser ke tautan itu saat pindah section.
 */
export function NavLinks({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    const sections = items
      .map((i) => (i.href.startsWith("#") ? document.getElementById(i.href.slice(1)) : null))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    // Section dianggap aktif saat melewati pita tipis di sekitar 40% tinggi layar.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const link = active ? list?.querySelector<HTMLElement>(`a[href="${active}"]`) : null;
    if (!list || !link) {
      setBar(null);
      return;
    }
    const l = list.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    setBar({ left: r.left - l.left, width: r.width });
  }, [active]);

  return (
    <ul ref={listRef} className="relative flex gap-7 text-small font-medium">
      {items.map((i) => (
        <li key={i.href}>
          <Link
            href={i.href}
            aria-current={active === i.href ? "location" : undefined}
            className={cn(
              "inline-block py-1 transition-colors duration-200 hover:text-primary",
              active === i.href && "text-primary",
            )}
          >
            {i.label}
          </Link>
        </li>
      ))}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-0.5 h-0.5 rounded-full bg-annotation transition-[left,width,opacity] duration-500 ease-(--ease-tinta)"
        style={{ left: bar?.left ?? 0, width: bar?.width ?? 0, opacity: bar ? 1 : 0 }}
      />
    </ul>
  );
}

/**
 * Menu mobile: <details> agar tetap berfungsi tanpa JS.
 * Dengan JS: panel terbuka dengan animasi dari pojok tombol, butirnya menyusul satu per satu,
 * dan saat ditutup (tombol, tautan, ketuk di luar, atau Esc) panel memudar dulu sebelum hilang.
 */
const DURASI_TUTUP = 160;

export function MobileMenu({ items, cta }: { items: NavItem[]; cta?: NavItem }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const close = () => {
    const d = ref.current;
    if (!d?.open || d.hasAttribute("data-tutup")) return;
    const cepat = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    d.setAttribute("data-tutup", "");
    timer.current = window.setTimeout(() => {
      d.removeAttribute("open");
      d.removeAttribute("data-tutup");
    }, cepat ? 0 : DURASI_TUTUP);
  };

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && ref.current?.open) {
        close();
        ref.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(timer.current);
    };
  }, []);

  // Menutup lewat tombol juga memakai animasi: cegah <details> menutup seketika.
  const onSummary = (e: React.MouseEvent) => {
    if (ref.current?.open) {
      e.preventDefault();
      close();
    }
  };

  const semua = cta ? [...items, cta] : items;

  return (
    <details ref={ref} className="group relative lg:hidden">
      <summary
        onClick={onSummary}
        className="cursor-pointer list-none rounded-control border border-tinta-300 px-3 py-2 text-small font-bold transition-colors duration-200 group-open:bg-tinta-900 group-open:text-kapur-50 group-data-tutup:bg-transparent group-data-tutup:text-ink [&::-webkit-details-marker]:hidden"
      >
        <span className="group-open:hidden">Menu</span>
        <span className="hidden group-open:inline group-data-tutup:hidden">Tutup</span>
        <span className="hidden group-data-tutup:inline">Menu</span>
      </summary>
      <nav
        aria-label="Navigasi utama"
        className="absolute right-0 z-20 mt-2 w-56 origin-top-right animate-menu-buka rounded-control border border-line bg-surface-raised p-2 shadow-[0_8px_24px_-12px_rgb(22_35_59/0.35)] group-data-tutup:animate-menu-tutup"
      >
        <ul className="grid text-body">
          {semua.map((i, n) => {
            const isCta = cta !== undefined && n === items.length;
            return (
              <li
                key={i.href + (isCta ? "-cta" : "")}
                className={cn("animate-menu-butir", isCta && "sm:hidden")}
                style={{ animationDelay: `${60 + n * 30}ms` }}
              >
                <Link
                  href={i.href}
                  onClick={close}
                  className={cn(
                    "block rounded-tag px-3 py-2 transition-colors duration-150 hover:bg-kapur-200",
                    isCta && "font-bold text-primary",
                  )}
                >
                  {i.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </details>
  );
}
