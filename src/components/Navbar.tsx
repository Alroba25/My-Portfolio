"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FaBars, FaTimes, FaMoon, FaSun, FaArrowUp } from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "#home", id: "home" },
  { name: "About", href: "#about", id: "about" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = navLinks.map((l) => l.id);
      let current = "home";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 240) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <header className="fixed top-4 md:top-6 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto mx-auto max-w-5xl flex items-center justify-between rounded-full border transition-all duration-500 px-4 sm:px-6 py-2.5 ${
            isScrolled
              ? "bg-surface/80 backdrop-blur-2xl border-border-subtle shadow-[0_12px_40px_rgba(0,0,0,0.22)]"
              : "bg-surface/50 backdrop-blur-xl border-border-subtle/70"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="#home"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-accent text-obsidian font-mono font-bold text-sm transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105">
              MA
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-sm sm:text-base tracking-tight text-ink">
                Alrob3<span className="text-accent">.</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted hidden sm:inline">
                Full-Stack Developer
              </span>
            </div>
          </Link>

          {/* Desktop Floating Pill Links */}
          <nav className="hidden md:flex items-center gap-1 rounded-full bg-surface-elevated/60 p-1 border border-border-subtle">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? "text-obsidian font-semibold" : "text-muted hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-accent -z-10"
                    />
                  )}
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {mounted && (
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface-elevated/70 text-ink hover:border-accent/60 hover:text-accent transition-all duration-300 cursor-pointer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={resolvedTheme}
                    initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2 }}
                  >
                    {resolvedTheme === "dark" ? (
                      <FaSun className="text-sm" />
                    ) : (
                      <FaMoon className="text-sm" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            )}

            <Link
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-ink text-canvas px-4 py-2 text-xs font-display font-semibold hover:bg-accent hover:text-obsidian transition-colors duration-300"
            >
              <span>Let&apos;s Talk</span>
              <FaArrowUp className="rotate-45 text-[10px]" />
            </Link>

            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface-elevated/70 text-ink hover:border-accent/60 hover:text-accent transition-colors cursor-pointer"
            >
              {isMenuOpen ? <FaTimes className="text-sm" /> : <FaBars className="text-sm" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Full-Screen Glass Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden bg-canvas/95 backdrop-blur-2xl flex flex-col justify-center px-8"
          >
            <nav className="flex flex-col gap-3">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.div
                    key={link.id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ delay: idx * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-baseline gap-4 py-3 font-display text-3xl font-bold tracking-tight transition-colors ${
                        isActive ? "text-accent" : "text-ink hover:text-accent"
                      }`}
                    >
                      <span className="font-mono text-xs text-muted">
                        0{idx + 1}
                      </span>
                      <span>{link.name}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10 pt-6 border-t border-border-subtle flex items-center justify-between"
            >
              <span className="font-mono text-xs text-muted uppercase tracking-widest">
                Cairo, Egypt
              </span>
              <a
                href="/assets/Alroba Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-accent underline underline-offset-4"
              >
                View Resume ↗
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
