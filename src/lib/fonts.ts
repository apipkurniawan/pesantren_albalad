import { Alegreya, Alegreya_Sans, Amiri } from "next/font/google";

/** Judul & teks display — serif kaligrafis yang serasi dengan huruf Arab. */
export const alegreya = Alegreya({
  subsets: ["latin"],
  weight: ["500", "700"],
  style: ["normal", "italic"],
  variable: "--font-alegreya",
  display: "swap",
});

/** Teks isi & UI — pasangan sans dari keluarga yang sama. */
export const alegreyaSans = Alegreya_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-alegreya-sans",
  display: "swap",
});

/** Teks Arab — naskh klasik bergaya cetakan kitab. */
export const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

export const fontVariables = [alegreya.variable, alegreyaSans.variable, amiri.variable].join(" ");
