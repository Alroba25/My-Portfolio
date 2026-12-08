"use client";

import Link from "next/link";
import { Magnetic } from "./MotionPrimitives";

interface ButtonProps {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  target?: string;
  rel?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  target,
  rel,
}: ButtonProps) {
  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-display font-semibold text-sm sm:text-base tracking-tight overflow-hidden transition-all duration-300";

  const variants = {
    primary:
      "bg-accent text-obsidian hover:shadow-[0_0_32px_var(--glow-accent)] active:scale-95",
    outline:
      "border border-border-subtle bg-surface/70 backdrop-blur-md text-ink hover:border-accent/60 hover:text-accent active:scale-95",
    ghost:
      "text-ink hover:text-accent hover:bg-surface-elevated/60 active:scale-95",
  };

  return (
    <Magnetic strength={0.2}>
      <Link
        href={href}
        target={target}
        rel={rel}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {variant === "primary" && (
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        )}
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </Link>
    </Magnetic>
  );
}
