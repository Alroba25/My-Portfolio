"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeader, SpotlightCard } from "./UI/MotionPrimitives";

const experiences = [
  {
    index: "01",
    title: "GDG On Campus Obour",
    badge: "Leader & Organizer",
    role: "Currently leading and organizing GDG On Campus Obour — directing technical vision, organizing developer events and workshops, mentoring student builders, and growing an active campus tech community.",
    date: "Present",
    current: true,
  },
  {
    index: "02",
    title: "Google Developer Groups",
    badge: "Frontend Leader",
    role: "Served as a Frontend Leader, spearheading frontend architecture for community projects, mentoring upcoming developers, and delivering hands-on workshops on modern web technologies.",
    date: "2024 — Present",
  },
  {
    index: "03",
    title: "ITI Internship",
    badge: "Full-Stack",
    role: "Web development internship at Adeeb Tech Lab, building production-grade projects and sharpening end-to-end frontend and backend engineering skills.",
    date: "2025 — Present",
  },
  {
    index: "04",
    title: "Fiverr & Upwork",
    badge: "Freelance Full-Stack",
    role: "Independent freelance web developer collaborating with clients across global platforms, delivering responsive interfaces, full-stack features, and reliable technical execution.",
    date: "2025 — Present",
  },
  {
    index: "05",
    title: "NTI Internship",
    badge: "Web Foundations",
    role: "Completed an intensive web development training track focused on HTML, CSS, and JavaScript, building responsive and interactive web applications from the ground up.",
    date: "2024 — Completed",
  },
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="py-24 md:py-32 px-5 sm:px-8 lg:px-12 relative"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          index="04"
          eyebrow="Career & Community"
          title="Experience &"
          highlight="Leadership."
          description="Full-stack engineering roles, internships, and leading GDG On Campus Obour."
        />

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Static Background Spine */}
          <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-border-subtle rounded-full" />

          {/* Scroll-Linked Glowing Accent Spine */}
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 origin-top rounded-full bg-linear-to-b from-accent via-accent-2 to-accent shadow-[0_0_16px_var(--glow-accent)]"
          />

          <div className="flex flex-col gap-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Glowing Node on Spine */}
                <span className="absolute -left-6.75 sm:-left-10.25 top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-canvas shadow-[0_0_15px_var(--glow-accent)]">
                  <span
                    className={`h-2 w-2 rounded-full bg-accent ${exp.current ? "animate-ping" : ""}`}
                  />
                </span>

                <SpotlightCard
                  className={`p-6 sm:p-8 hover:-translate-y-1 transition-transform duration-300 ${
                    exp.current ? "border-accent/40" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-accent">
                        {exp.index}
                      </span>
                      <span className="rounded-full bg-accent/10 border border-accent/25 px-3 py-1 font-mono text-[11px] text-accent">
                        {exp.badge}
                      </span>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent text-obsidian px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                          Current
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs text-muted rounded-full border border-border-subtle bg-surface-elevated/70 px-3.5 py-1">
                      {exp.date}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-3">
                    {exp.title}
                  </h3>

                  <p className="text-muted text-sm sm:text-base leading-relaxed">
                    {exp.role}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
