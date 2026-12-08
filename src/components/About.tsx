"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaGraduationCap,
  FaCopy,
  FaCheck,
  FaDownload,
  FaPhoneAlt,
  FaCode,
} from "react-icons/fa";
import { SectionHeader, SpotlightCard } from "./UI/MotionPrimitives";
import Button from "./UI/Button";

export function About() {
  const [cairoTime, setCairoTime] = useState<string>("--:-- --");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Africa/Cairo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now);
        setCairoTime(formatted);
      } catch {
        setCairoTime("GMT+2");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("mohamed.alroba.dev@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section
      id="about"
      className="py-24 md:py-32 px-5 sm:px-8 lg:px-12 relative"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Full-Stack"
          highlight="Engineering & Leadership."
          description="Combining computer science fundamentals, full-stack product engineering, and community leadership at GDG On Campus Obour."
        />

        {/* 2026 Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Bio Main Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7"
          >
            <SpotlightCard className="h-full p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 border border-accent/25 px-3.5 py-1.5 font-mono text-xs text-accent mb-6">
                  <FaCode />
                  <span>Full-Stack Web Developer</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-snug mb-5">
                  Building intuitive digital experiences from architecture to
                  pixel-perfect execution.
                </h3>

                <p className="text-muted text-base sm:text-lg leading-relaxed">
                  I&apos;m a Computer Science student at{" "}
                  <span className="text-ink font-medium">
                    OUIT (Obour University — Information &amp; Technology)
                  </span>{" "}
                  and currently serve as{" "}
                  <span className="text-ink font-medium">
                    Leader &amp; Organizer at GDG On Campus Obour
                  </span>
                  . Driven by clean architecture and real-world impact, I design
                  and build end-to-end full-stack systems while mentoring
                  developers and leading technical initiatives.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-border-subtle flex flex-wrap gap-2.5">
                {[
                  "Frontend Architecture",
                  "Next.js & React",
                  "TypeScript",
                  "UI Motion Design",
                  "Node.js & Prisma",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border-subtle bg-surface-elevated/70 px-3.5 py-1.5 font-mono text-xs text-ink/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Identity & Education Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-5"
          >
            <SpotlightCard className="h-full p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">
                    Identity // Specs
                  </span>
                  <FaGraduationCap className="text-xl text-accent" />
                </div>

                <dl className="divide-y divide-border-subtle text-sm sm:text-base">
                  {[
                    { label: "Role", value: "Full-Stack Developer" },
                    {
                      label: "Community",
                      value: "Leader & Organizer · GDG Obour",
                    },
                    { label: "Degree", value: "BS Computer Science (OUIT)" },
                    { label: "Born", value: "Oct 22, 2005 (Age 20)" },
                    { label: "Location", value: "Cairo, Egypt" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                        {item.label}
                      </dt>
                      <dd className="font-medium text-ink text-right">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 pt-5 border-t border-border-subtle flex items-center justify-between">
                <span className="font-mono text-xs text-muted">Status</span>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-accent font-semibold">
                  <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                  Open to Collaborations
                </span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Live Cairo Clock Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="md:col-span-4"
          >
            <SpotlightCard className="h-full p-7 flex flex-col justify-between min-h-47.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-muted">
                  Local Time
                </span>
                <FaMapMarkerAlt className="text-accent" />
              </div>
              <div className="my-4">
                <p className="font-mono text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                  {cairoTime}
                </p>
                <p className="text-sm text-muted mt-1">Cairo, Egypt (EET)</p>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span>Remote-Friendly Worldwide</span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Quick Stats Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-4"
          >
            <SpotlightCard className="h-full p-7 flex flex-col justify-between min-h-47.5">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                Highlights
              </span>
              <div className="grid grid-cols-2 gap-4 my-3">
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-gradient-accent">
                    3+
                  </p>
                  <p className="text-xs text-muted mt-1">
                    Years GDG Leadership
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-ink">
                    16+
                  </p>
                  <p className="text-xs text-muted mt-1">
                    Core Web Technologies
                  </p>
                </div>
              </div>
              <p className="font-mono text-[11px] text-muted">
                Mentoring · Workshops · Shipping
              </p>
            </SpotlightCard>
          </motion.div>

          {/* Direct Email Copy & Resume CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="md:col-span-4"
          >
            <SpotlightCard className="h-full p-7 flex flex-col justify-between min-h-47.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-muted">
                  Direct Access
                </span>
                <a
                  href="tel:+201070072878"
                  aria-label="Call phone"
                  className="text-muted hover:text-accent transition-colors"
                >
                  <FaPhoneAlt className="text-sm" />
                </a>
              </div>

              <div className="flex flex-col gap-3 mt-4">
                <button
                  onClick={copyEmail}
                  className="w-full flex items-center justify-between gap-2 rounded-2xl border border-border-subtle bg-surface-elevated/80 px-4 py-3 text-left hover:border-accent/50 transition-colors cursor-pointer"
                >
                  <span className="font-mono text-xs text-ink truncate">
                    {copied
                      ? "Email copied to clipboard!"
                      : "mohamed.alroba.dev@gmail.com"}
                  </span>
                  {copied ? (
                    <FaCheck className="text-accent shrink-0 text-sm" />
                  ) : (
                    <FaCopy className="text-muted shrink-0 text-sm" />
                  )}
                </button>

                <Button
                  href="/assets/Alroba Resume.pdf"
                  variant="primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 text-sm"
                >
                  <FaDownload className="text-xs" />
                  <span>Download Resume</span>
                </Button>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
