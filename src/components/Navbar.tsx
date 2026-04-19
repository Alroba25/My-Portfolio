"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  FaCode,
  FaBars,
  FaTimes,
  FaHome,
  FaUser,
  FaLaptopCode,
  FaProjectDiagram,
  FaBriefcase,
  FaEnvelope,
  FaMoon,
  FaSun,
} from "react-icons/fa";

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);

      // Scroll spy logic
      const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "experience",
        "contact",
      ];
      let current = "home";
      sections.forEach((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            current = section;
          }
        }
      });
      setActiveSection(current);

      if (window.innerWidth <= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about", icon: FaUser },
    { name: "Skills", href: "#skills", icon: FaLaptopCode },
    { name: "Projects", href: "#projects", icon: FaProjectDiagram },
    { name: "Experience", href: "#experience", icon: FaBriefcase },
    { name: "Contact", href: "#contact", icon: FaEnvelope },
  ];

  return (
    <>
      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-md z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      <header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] md:px-[10%] h-26 bg-header backdrop-blur-md transition-all duration-400 ${isScrolled ? "shadow-lg py-4" : "py-6"}`}
    >
      <Link
        href="#home"
        className="text-2xl font-extrabold flex items-center gap-1 hover:scale-105 transition-transform group"
      >
        <span className="text-primary tracking-tighter group-hover:scale-110 transition-transform">
          &lt;/&gt;
        </span>
        <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent ml-1">
          Mohamed Alrob3
        </span>
      </Link>

      <button
        className="md:hidden text-2xl text-dark bg-transparent p-2 rounded-full hover:bg-primary/10 hover:text-primary hover:rotate-90 transition-all duration-400"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle navigation menu"
      >
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <nav
        className={`absolute md:static top-26 md:top-0 ${isMenuOpen ? "right-0" : "-right-full"} md:right-0 w-full md:w-auto h-[calc(100vh-6.5rem)] md:h-auto bg-bg-nav md:bg-transparent backdrop-blur-xl md:backdrop-blur-none flex flex-col md:flex-row items-center border-t md:border-none border-primary/10 p-8 md:p-0 transition-all duration-500 ease-in-out`}
      >
        <ul className="flex flex-col md:flex-row items-center w-full md:w-auto gap-6 md:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.href.substring(1);
              return (
                <li key={link.name} className="w-full md:w-auto text-center">
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center md:justify-center gap-4 md:gap-2 px-6 md:px-5 py-4 md:py-2.5 text-xl md:text-sm font-bold rounded-xl md:rounded-2xl w-full transition-all duration-500 relative group overflow-hidden ${
                      isActive
                        ? "text-primary bg-linear-to-r from-primary/10 to-transparent pl-12 md:pl-5 shadow-[inset_4px_0_0_0_#6366f1] md:shadow-none"
                        : "text-dark hover:text-primary hover:bg-linear-to-r hover:from-primary/10 hover:to-transparent hover:pl-12 md:hover:pl-5"
                    }`}
                  >
                    {/* Left Indicator Glow (Mobile) */}
                    <span
                      className={`absolute left-0 top-0 bottom-0 w-1 bg-linear-to-b from-primary to-secondary transition-all duration-500 md:hidden ${
                        isActive
                          ? "scale-y-100 opacity-100"
                          : "scale-y-0 opacity-0 group-hover:scale-y-100 group-hover:opacity-100"
                      }`}
                    />

                    <Icon
                      className={`text-2xl md:text-base flex items-center justify-center transition-all duration-500 ${
                        isActive
                          ? "text-primary scale-110 rotate-3"
                          : "group-hover:scale-120 group-hover:rotate-12"
                      }`}
                    />
                    <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1">
                      {link.name}
                    </span>

                    {/* Underline for desktop active state */}
                    {isActive && (
                      <span className="hidden md:block absolute bottom-0 left-4 right-4 h-[3px] bg-linear-to-r from-primary to-secondary rounded-t-sm" />
                    )}
                  </Link>
                </li>
              );
            })}

          <li className="mt-8 md:mt-0 md:ml-4">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="text-2xl p-3 rounded-full text-dark hover:bg-primary/10 hover:text-primary hover:rotate-12 transition-all duration-400 dark:text-secondary"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <FaSun /> : <FaMoon />}
              </button>
            )}
          </li>
        </ul>
      </nav>
      </header>
    </>
  );
}
