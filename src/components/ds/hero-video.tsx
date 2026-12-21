"use client";

import { useEffect, useRef, useState } from "react";

export type VideoHero = {
  /** Berkas di public/, mis. "/video/hero.mp4" (H.264, tanpa suara) */
  mp4: string;
  /** Opsional, lebih kecil untuk Chrome/Firefox */
  webm?: string;
};

/*
 * Video latar hero: diputar tanpa suara, berulang, di atas foto poster.
 * Tidak dimuat sama sekali bila pengunjung memilih "kurangi gerakan" atau mode hemat data,
 * sehingga yang tampil tetap foto poster.
 */
export function HeroVideo({ video, fokus }: { video: VideoHero; fokus?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [boleh, setBoleh] = useState(false);
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    const gerak = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hemat = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const cek = () => setBoleh(!gerak.matches && !hemat);
    cek();
    gerak.addEventListener("change", cek);
    return () => gerak.removeEventListener("change", cek);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !boleh) return;
    // Autoplay bisa ditolak (mis. mode daya rendah iOS): poster tetap tampil.
    v.play().catch(() => {});
  }, [boleh]);

  if (!boleh) return null;

  return (
    <video
      ref={ref}
      aria-hidden="true"
      muted
      loop
      playsInline
      preload="auto"
      onCanPlay={() => setSiap(true)}
      style={{ objectPosition: fokus ?? "50% 50%" }}
      className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-700 ease-(--ease-tinta) ${siap ? "opacity-100" : "opacity-0"}`}
    >
      {video.webm && <source src={video.webm} type="video/webm" />}
      <source src={video.mp4} type="video/mp4" />
    </video>
  );
}
