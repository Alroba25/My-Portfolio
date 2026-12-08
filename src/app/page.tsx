"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import {
  AmbientBackground,
  Magnetic,
  ScrollProgress,
} from "@/components/UI/MotionPrimitives";
import { PixelSplash } from "@/components/PixelLoader";
import { PixelGuide } from "@/components/PixelGuide";

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      <PixelSplash />
      <ScrollProgress />
      <AmbientBackground />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />

      {/* Interactive Scroll-Following Pixel Character Guide */}
      <PixelGuide />

      {/* Magnetic Floating Back-to-Top Orb */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Magnetic strength={0.3}>
              <Link
                href="#home"
                aria-label="Scroll to top"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-obsidian shadow-[0_0_25px_var(--glow-accent)] hover:scale-105 transition-transform"
              >
                <FaArrowUp className="text-sm" />
              </Link>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
