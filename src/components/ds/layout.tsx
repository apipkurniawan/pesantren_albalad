import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* Container                                                           */
/* ------------------------------------------------------------------ */

type ContainerProps = ComponentPropsWithoutRef<"div"> & {
  /** "page" untuk tata letak umum, "prose" untuk blok bacaan panjang. */
  width?: "page" | "prose";
};

export function Container({ width = "page", className, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        width === "page" ? "max-w-page" : "max-w-prose",
        className,
      )}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const tones = {
  kapur: "bg-surface text-ink",
  raised: "bg-surface-raised text-ink",
  kertas: "bg-surface-kitab text-ink",
  tinta: "bg-surface-inverse text-ink-inverse",
} as const;

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  tone?: keyof typeof tones;
  /** Jarak vertikal. "lg" untuk section utama, "sm" untuk pita ringkas. */
  spacing?: "lg" | "sm";
};

export function Section({ tone = "kapur", spacing = "lg", className, ...props }: SectionProps) {
  return (
    <section
      data-tone={tone}
      className={cn(
        tones[tone],
        spacing === "lg" ? "py-section-sm md:py-section" : "py-12 md:py-16",
        className,
      )}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Heading & Text                                                      */
/* ------------------------------------------------------------------ */

const headingSizes = {
  xl: "text-display-lg md:text-display-xl font-medium",
  lg: "text-display-md md:text-display-lg font-medium",
  md: "text-display-sm md:text-display-md font-medium",
  sm: "text-lead font-bold",
} as const;

type HeadingProps<T extends ElementType> = {
  as?: T;
  size?: keyof typeof headingSizes;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/** Ukuran visual (size) terpisah dari level semantik (as). */
export function Heading<T extends ElementType = "h2">({
  as,
  size = "lg",
  className,
  children,
  ...props
}: HeadingProps<T>) {
  const Tag = (as ?? "h2") as ElementType;
  return (
    <Tag className={cn("font-display", headingSizes[size], className)} {...props}>
      {children}
    </Tag>
  );
}

const textVariants = {
  lead: "text-lead",
  body: "text-body",
  small: "text-small",
  caption: "text-caption",
} as const;

type TextProps = ComponentPropsWithoutRef<"p"> & {
  variant?: keyof typeof textVariants;
  muted?: boolean;
};

export function Text({ variant = "body", muted, className, ...props }: TextProps) {
  return (
    <p
      className={cn(
        textVariants[variant],
        muted && "text-ink-muted [[data-tone=tinta]_&]:text-tinta-300",
        "max-w-prose",
        className,
      )}
      {...props}
    />
  );
}
