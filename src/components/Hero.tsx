"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
  FaArrowRight,
  FaFileAlt,
} from "react-icons/fa";
import Button from "./UI/Button";
import { Magnetic, SpotlightCard } from "./UI/MotionPrimitives";

const roles = [
  "Full-Stack Solutions",
  "Scalable Web Systems",
  "Modern UI Architecture",
  "Tech Community Impact",
];

const socials = [
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/alrob3",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    href: "https://github.com/Alroba25",
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    href: "https://wa.me/201070072878",
  },
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 pb-20 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Live Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface/80 backdrop-blur-md px-4 py-2 mb-8"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                Available for Work · Cairo, EG
              </span>
            </motion.div>

            {/* Kinetic Masked Headline */}
            <div className="overflow-hidden mb-3">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-sm sm:text-base text-accent tracking-wider uppercase"
              >
                Hello, I&apos;m
              </motion.p>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-ink leading-[0.98]"
              >
                Mohamed <span className="text-gradient-accent">Alrob3</span>
              </motion.h1>
            </div>

            {/* Kinetic Vertical Role Morpher */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xl sm:text-2xl md:text-3xl font-display font-medium text-muted"
            >
              <span className="shrink-0">Crafting</span>
              <div className="relative inline-flex items-baseline overflow-hidden py-1.5">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ y: 24, opacity: 0, filter: "blur(6px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -24, opacity: 0, filter: "blur(6px)" }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block text-ink font-bold border-b-2 border-accent/70 pb-1 leading-snug"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Short Pitch */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-6 text-base sm:text-lg text-muted max-w-xl leading-relaxed"
            >
              <span className="text-ink font-medium">Full-Stack Developer</span>{" "}
              &amp;{" "}
              <span className="text-ink font-medium">
                Leader &amp; Organizer at GDG On Campus Obour
              </span>{" "}
              — engineering scalable Next.js architectures, full-stack systems,
              and impactful developer communities.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Button href="#projects" variant="primary">
                <span>View Selected Work</span>
                <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button
                href="/assets/Mohamed_Adel_Alroba_Full_Stack_CV_Updated"
                variant="outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFileAlt className="text-xs" />
                <span>Resume</span>
              </Button>
            </motion.div>

            {/* Socials Dock */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-10 flex items-center gap-3"
            >
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted mr-2">
                Connect
              </span>
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <Magnetic key={social.name} strength={0.3}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-surface/70 backdrop-blur-md text-muted hover:text-obsidian hover:bg-accent hover:border-accent transition-all duration-300"
                    >
                      <Icon className="text-lg" />
                    </a>
                  </Magnetic>
                );
              })}
            </motion.div>
          </div>

          {/* Right Sculptural Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-97.5">
              {/* Glow Ring Behind Card */}
              <div
                className="absolute -inset-4 rounded-[2.5rem] blur-3xl opacity-45 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-brand-accent), var(--color-brand-accent-2))",
                }}
              />

              <SpotlightCard className="p-3.5 rounded-4xl">
                <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl bg-surface-elevated">
                  <Image
                    src="/assets/images/me.jpeg"
                    alt="Mohamed Alrob3"
                    fill
                    sizes="(max-width: 768px) 90vw, 390px"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    priority
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-obsidian/80 via-transparent to-transparent" />

                  {/* Bottom Overlay Info inside Portrait */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                        01 // PROFILE
                      </p>
                      <p className="font-display text-lg font-bold text-white">
                        Full-Stack Developer
                      </p>
                    </div>
                    <span className="rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[11px] text-white">
                      Next.js · TS
                    </span>
                  </div>
                </div>
              </SpotlightCard>

              {/* Floating Kinetic Badge Top-Right */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="hidden sm:flex absolute -top-5 -right-5 items-center gap-2.5 rounded-2xl border border-border-subtle bg-surface/90 backdrop-blur-xl px-4 py-3 shadow-2xl"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 text-accent font-mono font-bold text-xs">
                  GDG
                </span>
                <div className="leading-tight">
                  <p className="font-display text-xs font-bold text-ink">
                    Leader &amp; Organizer
                  </p>
                  <p className="font-mono text-[10px] text-muted">
                    GDG On Campus Obour
                  </p>
                </div>
              </motion.div>

              {/* Floating Kinetic Badge Bottom-Left */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                }}
                className="hidden sm:flex absolute -bottom-4 -left-5 items-center gap-2 rounded-2xl border border-border-subtle bg-surface/90 backdrop-blur-xl px-4 py-2.5 shadow-2xl"
              >
                <span className="h-2 w-2 rounded-full bg-accent-2 animate-pulse" />
                <span className="font-mono text-xs text-ink font-medium">
                  Full-Stack Ready
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 lg:mt-20 flex items-center justify-between border-t border-border-subtle pt-6"
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted hover:text-accent transition-colors"
          >
            <span className="relative flex h-7 w-4 items-start justify-center rounded-full border border-muted/50 p-1 group-hover:border-accent">
              <motion.span
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-1.5 w-1 rounded-full bg-accent"
              />
            </span>
            <span>Scroll to explore</span>
          </a>
          <span className="font-mono text-xs text-muted hidden sm:inline">
            PORTFOLIO // EDITION 2026
          </span>
        </motion.div>
      </div>
    </section>
  );
}
