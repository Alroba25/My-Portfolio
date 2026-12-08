"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";

/**
 * Mouse-tracking spotlight card with crisp hairline border and subtle glow.
 */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group/spotlight relative rounded-3xl border border-border-subtle bg-surface/80 backdrop-blur-xl overflow-hidden transition-colors duration-300 hover:border-accent/40 ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              420px circle at ${mouseX}px ${mouseY}px,
              var(--glow-accent),
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Magnetic wrapper that subtly pulls interactive elements toward the cursor.
 */
export function Magnetic({
  children,
  strength = 0.25,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial section header with mono index tag and kinetic reveal.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  highlight,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
    >
      <div>
        <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4">
          <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span>
            {index} // {eyebrow}
          </span>
        </div>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink leading-[1.05]">
          {title}{" "}
          <span className="text-gradient-accent">{highlight}</span>
        </h2>
      </div>
      {description && (
        <p className="text-muted text-base md:text-lg max-w-md leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}

/**
 * Razor-thin spring scroll progress indicator fixed at top of viewport.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-0.75 bg-linear-to-r from-accent via-accent-2 to-accent origin-left z-60 pointer-events-none"
    />
  );
}

/**
 * Fixed ambient studio background: architectural grid, slow aurora orbs, noise, and subtle pointer glow.
 */
export function AmbientBackground() {
  const [isDesktop, setIsDesktop] = useState(false);
  const pointerX = useMotionValue(-500);
  const pointerY = useMotionValue(-500);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24 });

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);

    const onMove = (e: MouseEvent) => {
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("resize", checkDesktop);
      window.removeEventListener("mousemove", onMove);
    };
  }, [pointerX, pointerY]);

  const cursorGlow = useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, var(--glow-accent), transparent 75%)`;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Architectural subtle grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />

      {/* Drifting Aurora Orbs */}
      <div
        className="animate-aurora absolute -top-[20%] -left-[10%] w-[55vw] h-[55vw] max-w-155 max-h-155 rounded-full blur-[130px]"
        style={{ background: "var(--glow-accent)" }}
      />
      <div
        className="animate-aurora-delayed absolute top-[35%] -right-[15%] w-[50vw] h-[50vw] max-w-155 max-h-155 rounded-full blur-[140px]"
        style={{ background: "var(--glow-accent-2)" }}
      />

      {/* Interactive desktop cursor spotlight */}
      {isDesktop && (
        <motion.div
          className="absolute inset-0 opacity-70"
          style={{ background: cursorGlow }}
        />
      )}

      {/* Film grain noise overlay */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
