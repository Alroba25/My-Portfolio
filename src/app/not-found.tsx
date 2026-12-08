"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowUp,
  FaArrowDown,
  FaArrowLeft,
  FaArrowRight,
  FaRedo,
  FaDoorOpen,
  FaHome,
} from "react-icons/fa";
import { AmbientBackground } from "@/components/UI/MotionPrimitives";

// 1 = Wall, 0 = Path, 2 = Home Portal Door
const MAZE: number[][] = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1],
  [1, 0, 1, 0, 0, 0, 0, 0, 0, 2, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

const START_POS = { r: 1, c: 1 };

export default function NotFound() {
  const router = useRouter();
  const [pos, setPos] = useState(START_POS);
  const [visited, setVisited] = useState<Set<string>>(() => new Set(["1,1"]));
  const [moves, setMoves] = useState(0);
  const [facingLeft, setFacingLeft] = useState(false);
  const [won, setWon] = useState(false);

  const movePlayer = useCallback(
    (dr: number, dc: number) => {
      if (won) return;
      if (dc < 0) setFacingLeft(true);
      if (dc > 0) setFacingLeft(false);

      setPos((prev) => {
        const nr = prev.r + dr;
        const nc = prev.c + dc;
        const cell = MAZE[nr]?.[nc];
        if (cell === undefined || cell === 1) return prev;

        setMoves((m) => m + 1);
        setVisited((v) => {
          const next = new Set(v);
          next.add(`${nr},${nc}`);
          return next;
        });

        if (cell === 2) {
          setWon(true);
        }
        return { r: nr, c: nc };
      });
    },
    [won]
  );

  // Redirect home shortly after reaching the door
  useEffect(() => {
    if (!won) return;
    const t = setTimeout(() => {
      router.push("/");
    }, 1150);
    return () => clearTimeout(t);
  }, [won, router]);

  // Keyboard Arrow & WASD controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          e.preventDefault();
          movePlayer(-1, 0);
          break;
        case "ArrowDown":
        case "s":
        case "S":
          e.preventDefault();
          movePlayer(1, 0);
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          e.preventDefault();
          movePlayer(0, -1);
          break;
        case "ArrowRight":
        case "d":
        case "D":
          e.preventDefault();
          movePlayer(0, 1);
          break;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [movePlayer]);

  const resetMaze = () => {
    setPos(START_POS);
    setVisited(new Set(["1,1"]));
    setMoves(0);
    setFacingLeft(false);
    setWon(false);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-10 overflow-hidden">
      <AmbientBackground />

      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center">
        {/* Retro 404 HUD Header */}
        <div className="text-center mb-6">
          <p className="font-pixel text-xs sm:text-sm text-accent tracking-[0.22em] mb-2">
            ERROR 404 // LOST IN THE MAZE
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Guide Alrob3 to the{" "}
            <span className="text-gradient-accent">Home Door</span>
          </h1>
          <p className="text-muted text-xs sm:text-sm mt-2">
            Use your keyboard{" "}
            <span className="font-mono text-ink bg-surface-elevated border border-border-subtle px-1.5 py-0.5 rounded">
              ↑ ↓ ← →
            </span>{" "}
            or{" "}
            <span className="font-mono text-ink bg-surface-elevated border border-border-subtle px-1.5 py-0.5 rounded">
              WASD
            </span>{" "}
            keys to reach the glowing portal.
          </p>
        </div>

        {/* Game Stats Bar */}
        <div className="w-full max-w-[440px] flex items-center justify-between mb-3 px-1 font-pixel text-[11px]">
          <span className="text-muted">
            MOVES: <span className="text-accent">{moves}</span>
          </span>
          <button
            type="button"
            onClick={resetMaze}
            className="inline-flex items-center gap-1.5 text-muted hover:text-accent transition-colors cursor-pointer"
          >
            <FaRedo className="text-[10px]" />
            <span>RESET</span>
          </button>
        </div>

        {/* Pixel Maze Board */}
        <div className="relative w-full max-w-[440px] aspect-square p-2.5 sm:p-3 border-2 border-accent/70 bg-surface/95 backdrop-blur-xl shadow-[8px_8px_0_0_var(--color-brand-accent)]">
          <div className="grid grid-cols-11 grid-rows-11 gap-1 h-full w-full">
            {MAZE.map((row, r) =>
              row.map((cell, c) => {
                const isPlayer = pos.r === r && pos.c === c;
                const isDoor = cell === 2;
                const isWall = cell === 1;
                const isVisited = visited.has(`${r},${c}`);

                return (
                  <div
                    key={`${r}-${c}`}
                    className={`relative flex items-center justify-center rounded-[3px] transition-colors duration-150 ${
                      isWall
                        ? "bg-surface-elevated border border-border-subtle/80"
                        : isDoor
                        ? "bg-accent/20 border border-accent shadow-[0_0_16px_var(--glow-accent)]"
                        : isVisited
                        ? "bg-accent/10"
                        : "bg-canvas/70"
                    }`}
                  >
                    {/* Glowing Home Door */}
                    {isDoor && !isPlayer && (
                      <motion.div
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                        className="text-accent flex items-center justify-center"
                        title="Home Portal Door"
                      >
                        <FaDoorOpen className="text-sm sm:text-lg" />
                      </motion.div>
                    )}

                    {/* Subtle Breadcrumb Dot */}
                    {!isWall && !isDoor && !isPlayer && isVisited && (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent/45" />
                    )}

                    {/* Pixel Character */}
                    {isPlayer && (
                      <motion.img
                        layoutId="maze-player"
                        src="/assets/images/pixel-me.png"
                        alt="Player"
                        transition={{
                          type: "spring",
                          stiffness: 520,
                          damping: 32,
                        }}
                        className={`pixelated h-[125%] w-auto max-w-none z-20 drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)] ${
                          facingLeft ? "-scale-x-100" : "scale-x-100"
                        }`}
                        draggable={false}
                      />
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Victory Portal Overlay */}
          <AnimatePresence>
            {won && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-obsidian/90 backdrop-blur-md p-6 text-center"
              >
                <motion.img
                  src="/assets/images/pixel-me.png"
                  alt="Victory"
                  initial={{ scale: 0.7, y: 12 }}
                  animate={{ scale: 1, y: [0, -10, 0] }}
                  transition={{ duration: 0.6 }}
                  className="pixelated h-28 w-auto mb-4"
                />
                <p className="font-pixel text-sm sm:text-base text-accent mb-2">
                  PORTAL UNLOCKED!
                </p>
                <p className="font-mono text-xs text-white/80">
                  Cleared in {moves} moves · Teleporting Home...
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Touch / Click D-Pad Controls (Mobile Friendly) */}
        <div className="mt-6 grid grid-cols-3 gap-2 w-40">
          <div />
          <button
            type="button"
            onClick={() => movePlayer(-1, 0)}
            aria-label="Move Up"
            className="flex h-11 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink hover:border-accent hover:text-accent active:scale-95 transition-all cursor-pointer"
          >
            <FaArrowUp />
          </button>
          <div />
          <button
            type="button"
            onClick={() => movePlayer(0, -1)}
            aria-label="Move Left"
            className="flex h-11 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink hover:border-accent hover:text-accent active:scale-95 transition-all cursor-pointer"
          >
            <FaArrowLeft />
          </button>
          <button
            type="button"
            onClick={() => movePlayer(1, 0)}
            aria-label="Move Down"
            className="flex h-11 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink hover:border-accent hover:text-accent active:scale-95 transition-all cursor-pointer"
          >
            <FaArrowDown />
          </button>
          <button
            type="button"
            onClick={() => movePlayer(0, 1)}
            aria-label="Move Right"
            className="flex h-11 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink hover:border-accent hover:text-accent active:scale-95 transition-all cursor-pointer"
          >
            <FaArrowRight />
          </button>
        </div>

        {/* Direct Home Shortcut */}
        <div className="mt-7">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/80 px-5 py-2.5 font-mono text-xs text-muted hover:border-accent hover:text-accent transition-colors"
          >
            <FaHome />
            <span>Skip Maze &amp; Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
