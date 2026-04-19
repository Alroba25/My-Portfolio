"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaAngleUp } from "react-icons/fa";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Setup scroll to top visibility
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />

      {/* Scroll to Top Button */}
      <Link 
        href="#home"
        aria-label="Scroll to top"
        className={`fixed bottom-[1.5rem] right-[2rem] z-50 bg-primary text-white p-3 rounded-[0.5rem] text-3xl shadow-lg transition-all duration-300 hover:bg-primary-dark ${showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"}`}
      >
        <FaAngleUp />
      </Link>
    </>
  );
}
