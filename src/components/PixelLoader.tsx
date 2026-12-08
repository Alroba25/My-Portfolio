"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TOTAL_BLOCKS = 16;

const bootMessages = [
  "SPAWNING ALROB3...",
  "LOADING FULL-STACK SKILLS...",
  "MOUNTING PROJECTS...",
  "SYNCING GDG OBOUR...",
  "PRESS START — READY!",
];

export function PixelLoadingView({
  progress = 68,
  message = "LOADING WORLD...",
  onSkip,
}: {
  progress?: number;
  message?: string;
  onSkip?: () => void;
}) {
  const filledBlocks = Math.round((progress / 100) * TOTAL_BLOCKS);

  return (
    <div className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-canvas px-6 select-none overflow-hidden">
      {/* Subtle pixel scanline & grid backdrop */}
      <div className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none" />
      <div
        className="absolute h-72 w-72 rounded-full blur-[120px] opacity-35 pointer-events-none"
        style={{ background: "var(--color-brand-accent)" }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-md w-full">
        {/* Top Retro Tag */}
        <p className="font-pixel text-[11px] sm:text-xs tracking-[0.22em] text-accent mb-6 uppercase">
          ALROB3.DEV // STAGE 01
        </p>

        {/* Bouncing Pixel Character */}
        <div className="relative flex flex-col items-center mb-8">
          <motion.img
            src="/assets/images/pixel-me.png"
            alt="Mohamed Alrob3 Pixel Character"
            className="pixelated h-40 sm:h-48 w-auto drop-shadow-[0_12px_28px_rgba(184,255,0,0.22)]"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
            draggable={false}
          />
          {/* Pixel Shadow Pedestal */}
          <motion.div
            animate={{ scaleX: [1, 0.78, 1], opacity: [0.45, 0.25, 0.45] }}
            transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
            className="mt-1 h-3 w-24 rounded-full bg-accent/40 blur-[2px]"
          />
        </div>

        {/* Pixel Game Progress Bar Container */}
        <div className="w-full rounded-none border-2 border-ink/80 dark:border-accent/80 bg-surface p-2 shadow-[6px_6px_0_0_var(--color-brand-accent)]">
          <div className="grid grid-cols-16 gap-1">
            {Array.from({ length: TOTAL_BLOCKS }).map((_, idx) => {
              const isFilled = idx < filledBlocks;
              return (
                <div
                  key={idx}
                  className={`h-5 sm:h-6 transition-all duration-150 ${
                    isFilled
                      ? "bg-accent shadow-[0_0_10px_var(--glow-accent)]"
                      : "bg-surface-elevated/80"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Status Text & Percentage */}
        <div className="mt-5 w-full flex items-center justify-between gap-4 font-pixel text-[11px] sm:text-xs">
          <span className="text-muted truncate">{message}</span>
          <span className="text-accent font-bold shrink-0">
            {Math.min(100, Math.round(progress))}%
          </span>
        </div>

        {onSkip && (
          <button
            onClick={onSkip}
            className="mt-8 font-pixel text-[10px] uppercase tracking-widest text-muted hover:text-accent transition-colors cursor-pointer"
          >
            [ SKIP INTRO ]
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Initial retro pixel splash preloader shown once per session on the landing page.
 */
export function PixelSplash() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setVisible(false), 260);
          return 100;
        }
        return prev + 7;
      });
    }, 85);

    return () => clearInterval(timer);
  }, []);

  const msgIdx = Math.min(
    bootMessages.length - 1,
    Math.floor((progress / 100) * bootMessages.length)
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="pixel-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-100"
        >
          <PixelLoadingView
            progress={progress}
            message={bootMessages[msgIdx]}
            onSkip={() => setVisible(false)}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
