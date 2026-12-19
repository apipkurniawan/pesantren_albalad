"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Dipasang sekali di root layout. Tugasnya:
 *  1. Menambahkan data-inview pada [data-reveal] saat masuk layar (sekali saja).
 *  2. Menandai html[data-scrolled] setelah halaman digulir, untuk header sticky.
 */
export function MotionRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-motion-ready", "");

    // Elemen "tulis" & "garis" memakai clip-path/scale 0 sehingga luas terlihatnya nol
    // dan tak pernah dianggap berpotongan. Untuk itu yang diamati adalah induknya.
    const targets = new Map<Element, Set<Element>>();
    const measureOnParent = new Set(["tulis", "garis", "garis-y"]);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          targets.get(entry.target)?.forEach((el) => el.setAttribute("data-inview", ""));
          targets.delete(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0 },
    );

    const observeAll = () =>
      document.querySelectorAll("[data-reveal]:not([data-inview])").forEach((el) => {
        const kind = el.getAttribute("data-reveal") ?? "";
        const target = (measureOnParent.has(kind) && el.parentElement) || el;
        const group = targets.get(target);
        if (group) {
          group.add(el);
        } else {
          targets.set(target, new Set([el]));
          observer.observe(target);
        }
      });
    observeAll();

    // Konten yang muncul belakangan (streaming, dsb.) ikut diamati.
    const mutations = new MutationObserver(observeAll);
    mutations.observe(document.body, { childList: true, subtree: true });

    const onScroll = () => root.toggleAttribute("data-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
