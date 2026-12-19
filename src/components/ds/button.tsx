import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control font-sans font-bold " +
  "transition-[background-color,color,transform] duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants = {
  /** Satu aksi utama per area: "Daftar santri baru". */
  primary: "bg-primary text-kapur-50 hover:bg-primary-hover",
  /** Aksi pendamping di latar terang. */
  secondary:
    "border border-tinta-900 text-tinta-900 hover:bg-tinta-900 hover:text-kapur-50",
  /** Aksi di atas permukaan tinta (gelap). */
  inverse: "bg-kapur-100 text-tinta-900 hover:bg-kertas-200",
  /** Tautan teks dengan garis bawah. */
  link: "px-0! py-0! text-primary underline decoration-1 underline-offset-4 hover:decoration-2",
} as const;

const sizes = {
  md: "px-5 py-2.5 text-small",
  lg: "px-6 py-3.5 text-body",
} as const;

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, size, className)} {...props} />;
}

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & { variant?: Variant; size?: Size };

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}
