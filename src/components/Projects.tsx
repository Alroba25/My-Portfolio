"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaArrowUp, FaArrowRight } from "react-icons/fa";
import { SectionHeader, SpotlightCard } from "./UI/MotionPrimitives";
import Button from "./UI/Button";

const projects = [
  {
    index: "01",
    title: "Elsory Store System",
    desc: "A complete full-stack store management and e-commerce system engineered for seamless inventory tracking, product catalog management, order workflows, and responsive storefront operations.",
    image: "/assets/images/projects/project-elsory.svg",
    live: "https://elsory-store-three.vercel.app",
    github: "https://github.com/Alroba25/Elsory_Store_System",
    tags: ["Full-Stack", "Store System", "Inventory", "E-Commerce"],
  },
  {
    index: "02",
    title: "Hirly — Talent & Hiring Platform",
    desc: "A modern full-stack recruitment and hiring platform built to connect talent with opportunities through streamlined job discovery, smart filtering, and intuitive application workflows.",
    image: "/assets/images/projects/project-hirly.svg",
    live: "https://hirlyproject.vercel.app",
    github: "https://github.com/Alroba25/Hirly-Project",
    tags: ["Full-Stack", "Hiring Platform", "TypeScript", "Modern UI"],
  },
  {
    index: "03",
    title: "Darsfiy — E-Learning Platform",
    desc: "A full-stack learning platform engineered with Next.js and TypeScript, delivering structured course experiences, modern UI flows, and high-efficiency student workflows.",
    image: "/assets/images/projects/DarsfiyCoverCourse.png",
    live: "https://darsfiy.vercel.app",
    github:
      "https://github.com/Alroba25/Full-Stack-E-Learning-Platform-Client-Side",
    tags: ["Next.js", "TypeScript", "Full-Stack", "Tailwind"],
  },
  {
    index: "04",
    title: "Movies Full-Stack App",
    desc: "A comprehensive cinematic movies platform built with Next.js and Prisma, featuring rich movie discovery, detailed metadata views, and an immersive dark interface.",
    image: "/assets/images/projects/project-movies.png",
    live: "https://movies-app-full-stack.vercel.app",
    github: "https://github.com/Alroba25/movies-_app_full_Stack",
    tags: ["Next.js", "Prisma", "Full-Stack", "UI/UX"],
  },
  {
    index: "05",
    title: "E-Commerce Platform",
    desc: "A modern React-based commerce storefront powered by Vite, featuring responsive product catalogs, dynamic cart management, and clean checkout interactions.",
    image: "/assets/images/projects/project-commerce.png",
    live: "https://e-commerce-alpha-murex.vercel.app",
    github: "https://github.com/Alroba25/E-Commerce",
    tags: ["React", "Vite", "State Management", "Responsive"],
  },
  {
    index: "06",
    title: "Todo App — Productivity Suite",
    desc: "A fast, keyboard-friendly task management application crafted with Next.js and TypeScript for streamlined daily execution and zero-friction productivity.",
    image: "/assets/images/projects/project-todo.png",
    live: "https://todo-app-with-next.vercel.app",
    github: "https://github.com/Alroba25/Todo-App-With-Next",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="py-24 md:py-32 px-5 sm:px-8 lg:px-12 relative"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Featured"
          highlight="Projects."
          description="Production-ready full-stack systems and web applications engineered for performance, scalability, and clean UX."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.65,
                delay: (idx % 2) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard className="group h-full flex flex-col p-4 sm:p-5">
                {/* Browser-Framed Image Preview */}
                <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated">
                  {/* Minimal Window Dots Bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-border-subtle bg-surface/90">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                    </div>
                    <span className="font-mono text-[11px] text-muted">
                      PROJECT // {project.index}
                    </span>
                  </div>

                  <div className="relative aspect-16/10 w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      unoptimized={project.image.endsWith(".svg")}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-obsidian/70 via-obsidian/10 to-transparent opacity-60 group-hover:opacity-25 transition-opacity duration-500" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col pt-6 px-2 pb-2">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border-subtle bg-surface-elevated/80 px-3 py-1 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-display text-2xl font-bold text-ink group-hover:text-accent transition-colors duration-300 mb-3">
                    {project.title}
                  </h3>

                  <p className="text-muted text-sm sm:text-base leading-relaxed mb-7 flex-1">
                    {project.desc}
                  </p>

                  {/* Action Links */}
                  <div className="flex items-center gap-3 pt-4 border-t border-border-subtle">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-accent text-obsidian px-5 py-2.5 font-display font-semibold text-sm hover:shadow-[0_0_24px_var(--glow-accent)] transition-all duration-300"
                    >
                      <span>Live Demo</span>
                      <FaArrowUp className="rotate-45 text-xs" />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface-elevated/80 text-ink px-5 py-2.5 font-display font-semibold text-sm hover:border-accent/60 hover:text-accent transition-all duration-300"
                    >
                      <FaGithub className="text-base" />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex justify-center"
        >
          <Button
            href="https://github.com/Alroba25"
            variant="outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="text-base" />
            <span>Explore All Repositories on GitHub</span>
            <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
