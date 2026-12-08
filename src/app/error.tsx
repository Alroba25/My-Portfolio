"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaRedo, FaHome, FaBug } from "react-icons/fa";
import { AmbientBackground, SpotlightCard } from "@/components/UI/MotionPrimitives";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <div className="relative min-h-screen flex items-center justify-center px-5 py-16 overflow-hidden">
      <AmbientBackground />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-xl"
      >
        <SpotlightCard className="p-8 sm:p-10 text-center border-accent/30">
          {/* Pixel Character + Speech Tag */}
          <div className="flex flex-col items-center mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-4 py-1.5 font-pixel text-[10px] text-red-400 mb-5">
              <FaBug />
              <span>CRITICAL GLITCH // 500</span>
            </span>

            <motion.img
              src="/assets/images/pixel-me.png"
              alt="Mohamed Alrob3 Pixel Character"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="pixelated h-32 w-auto drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)]"
              draggable={false}
            />
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-3">
            Oops! Something <span className="text-gradient-accent">Glitched.</span>
          </h1>

          <p className="text-muted text-sm sm:text-base leading-relaxed mb-6">
            An unexpected error interrupted this stage. Hit respawn to retry or
            head back to the main portfolio.
          </p>

          {error?.message && (
            <div className="mb-7 rounded-xl border border-border-subtle bg-surface-elevated/80 px-4 py-3 text-left font-mono text-xs text-muted break-words">
              <span className="text-accent font-semibold">LOG // </span>
              {error.message}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center gap-2 rounded-full bg-accent text-obsidian px-7 py-3 font-display font-bold text-sm hover:shadow-[0_0_26px_var(--glow-accent)] transition-all cursor-pointer active:scale-95"
            >
              <FaRedo className="text-xs" />
              <span>Respawn / Try Again</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-elevated/70 text-ink px-7 py-3 font-display font-semibold text-sm hover:border-accent/60 hover:text-accent transition-all"
            >
              <FaHome className="text-sm" />
              <span>Back to Home</span>
            </Link>
          </div>
        </SpotlightCard>
      </motion.div>
    </div>
  );
}
