"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";

interface GuideStage {
  id: string;
  tag: string;
  text: string;
}

const stages: GuideStage[] = [
  {
    id: "home",
    tag: "LVL 01 · WELCOME",
    text: "Hey! I'm Mohamed Alrob3 — Full-Stack Dev & GDG Obour Leader. Scroll down and I'll walk you through!",
  },
  {
    id: "about",
    tag: "LVL 02 · ABOUT ME",
    text: "CS @ OUIT, Cairo time live, and a quick button to copy my email or grab my CV!",
  },
  {
    id: "skills",
    tag: "LVL 03 · TECH STACK",
    text: "My Full-Stack arsenal! Try the Frontend & Backend filter tabs to explore.",
  },
  {
    id: "projects",
    tag: "LVL 04 · PROJECTS",
    text: "Check out Elsory Store System, Hirly, Darsfiy & more — live demos + code inside!",
  },
  {
    id: "experience",
    tag: "LVL 05 · JOURNEY",
    text: "Currently Leader & Organizer at GDG On Campus Obour, plus ITI, NTI & freelance builds!",
  },
  {
    id: "contact",
    tag: "LVL 06 · CONNECT",
    text: "Got a cool project or role in mind? Send me a message right here — let's build!",
  },
];

export function PixelGuide() {
  const [activeId, setActiveId] = useState("home");
  const [isScrolling, setIsScrolling] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(true);
  const lastScrollY = useRef(0);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setFacingLeft(currentY < lastScrollY.current);
      lastScrollY.current = currentY;
      setIsScrolling(true);

      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      scrollTimeout.current = setTimeout(() => {
        setIsScrolling(false);
      }, 220);

      for (const stage of stages) {
        const el = document.getElementById(stage.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= 140) {
            setActiveId(stage.id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  const currentStage =
    stages.find((s) => s.id === activeId) ?? stages[0];

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex items-end gap-2.5 sm:gap-3 pointer-events-none">
      {/* Walking Pixel Character */}
      <button
        type="button"
        onClick={() => setBubbleOpen((prev) => !prev)}
        title={bubbleOpen ? "Hide guide bubble" : "Show guide bubble"}
        className="pointer-events-auto relative group cursor-pointer focus:outline-none shrink-0"
      >
        <motion.div
          animate={
            isScrolling
              ? {
                  y: [0, -9, 0],
                  rotate: facingLeft ? [-4, 4, -4] : [4, -4, 4],
                }
              : { y: [0, -3, 0], rotate: 0 }
          }
          transition={
            isScrolling
              ? { duration: 0.28, repeat: Infinity, ease: "easeInOut" }
              : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
          }
          className="relative"
        >
          <img
            src="/assets/images/pixel-me.png"
            alt="Pixel Alrob3 Guide"
            className={`pixelated h-20 sm:h-24 w-auto drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)] transition-transform duration-200 ${
              facingLeft ? "-scale-x-100" : "scale-x-100"
            }`}
            draggable={false}
          />
        </motion.div>

        {/* Ground Shadow */}
        <div className="mx-auto -mt-1 h-2 w-12 rounded-full bg-accent/35 blur-[2px]" />

        {/* Notification dot when bubble is minimized */}
        {!bubbleOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-obsidian font-pixel text-[9px] font-bold shadow-md animate-bounce">
            !
          </span>
        )}
      </button>

      {/* Retro RPG Speech Bubble */}
      <AnimatePresence mode="wait">
        {bubbleOpen && (
          <motion.div
            key={currentStage.id}
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto relative mb-3 max-w-[235px] sm:max-w-[290px] rounded-xl border-2 border-accent/70 bg-surface/95 backdrop-blur-xl px-4 py-3 shadow-[5px_5px_0_0_var(--color-brand-accent)]"
          >
            {/* Speech Bubble Pointer Triangle */}
            <span className="absolute -left-2 bottom-4 h-3 w-3 rotate-45 border-l-2 border-b-2 border-accent/70 bg-surface" />

            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-pixel text-[9px] sm:text-[10px] tracking-wider text-accent">
                {currentStage.tag}
              </span>
              <button
                type="button"
                onClick={() => setBubbleOpen(false)}
                aria-label="Minimize guide"
                className="text-muted hover:text-ink transition-colors cursor-pointer"
              >
                <FaTimes className="text-[10px]" />
              </button>
            </div>

            <p className="text-xs sm:text-[13px] text-ink leading-snug font-medium">
              {currentStage.text}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
