"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader, SpotlightCard } from "./UI/MotionPrimitives";

interface Skill {
  name: string;
  category: "Frontend" | "Backend";
  icon: string;
  invertInDark?: boolean;
}

const allSkills: Skill[] = [
  {
    name: "Next.js",
    category: "Frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    invertInDark: true,
  },
  {
    name: "React",
    category: "Frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: "https://res.cloudinary.com/adeeb-tech-lab/image/upload/v1735675944/Salman%20Yasin%20Portfolio/Icons/l1wflrgddftqyb3rptc0.png",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "Redux",
    category: "Frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
  },
  {
    name: "HTML5",
    category: "Frontend",
    icon: "https://res.cloudinary.com/adeeb-tech-lab/image/upload/v1735675944/Salman%20Yasin%20Portfolio/Icons/fu2xvivsyqk4fxp7pv56.png",
  },
  {
    name: "CSS3",
    category: "Frontend",
    icon: "https://res.cloudinary.com/adeeb-tech-lab/image/upload/v1735675944/Salman%20Yasin%20Portfolio/Icons/wkydetnib1vmwzjggxt0.png",
  },
  {
    name: "Sass",
    category: "Frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
  },
  {
    name: "Bootstrap",
    category: "Frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },
  {
    name: "React Testing",
    category: "Frontend",
    icon: "https://testing-library.com/img/octopus-128x128.png",
  },
  {
    name: "Jest",
    category: "Frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg",
  },
  {
    name: "Node.js",
    category: "Backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Prisma",
    category: "Backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg",
    invertInDark: true,
  },
  {
    name: "MongoDB",
    category: "Backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "REST APIs",
    category: "Backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    invertInDark: true,
  },
];

const tabs = ["All", "Frontend", "Backend"] as const;

export function Skills() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");

  const filteredSkills =
    activeTab === "All"
      ? allSkills
      : allSkills.filter((s) => s.category === activeTab);

  const row1 = allSkills.slice(0, 8);
  const row2 = allSkills.slice(8);

  return (
    <section
      id="skills"
      className="py-24 md:py-32 px-5 sm:px-8 lg:px-12 relative"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="02"
          eyebrow="Tech Arsenal"
          title="Tools &amp;"
          highlight="Capabilities."
          description="Modern frontend frameworks, testing suites, and full-stack tooling used to build resilient web products."
        />

        {/* Infinite Dual Kinetic Marquee */}
        <div className="marquee-wrapper relative mb-14 overflow-hidden rounded-3xl border border-border-subtle bg-surface/50 backdrop-blur-md py-6">
          {/* Edge fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-linear-to-r from-canvas to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-linear-to-l from-canvas to-transparent z-10" />

          <div className="animate-marquee-left gap-4 mb-4">
            {[...row1, ...row1].map((skill, idx) => (
              <div
                key={`r1-${skill.name}-${idx}`}
                className="flex items-center gap-3 rounded-full border border-border-subtle bg-surface px-5 py-2.5 shrink-0 hover:border-accent/50 transition-colors"
              >
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className={`h-5 w-5 object-contain ${skill.invertInDark ? "dark:invert" : ""}`}
                  loading="lazy"
                />
                <span className="font-mono text-xs sm:text-sm font-medium text-ink">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>

          <div className="animate-marquee-right gap-4">
            {[...row2, ...row2].map((skill, idx) => (
              <div
                key={`r2-${skill.name}-${idx}`}
                className="flex items-center gap-3 rounded-full border border-border-subtle bg-surface px-5 py-2.5 shrink-0 hover:border-accent/50 transition-colors"
              >
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className={`h-5 w-5 object-contain ${skill.invertInDark ? "dark:invert" : ""}`}
                  loading="lazy"
                />
                <span className="font-mono text-xs sm:text-sm font-medium text-ink">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface/80 p-1.5 backdrop-blur-md">
            {tabs.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-5 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? "text-obsidian font-bold"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-accent -z-10"
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-muted">
            Showing {filteredSkills.length} technologies
          </span>
        </div>

        {/* Morphing Spotlight Skill Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <SpotlightCard className="p-5 rounded-2xl h-full hover:-translate-y-1 transition-transform duration-300">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-elevated border border-border-subtle p-2.5">
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className={`h-full w-full object-contain ${skill.invertInDark ? "dark:invert" : ""}`}
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-sm sm:text-base text-ink truncate">
                        {skill.name}
                      </h3>
                      <p className="font-mono text-[11px] text-muted">
                        {skill.category}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
