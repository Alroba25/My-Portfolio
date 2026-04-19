"use client";

import { motion } from "framer-motion";
import { FaLaptopCode } from "react-icons/fa";

export function Skills() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const webSkills = [
    {
      name: "HTML",
      icon: "https://res.cloudinary.com/adeeb-tech-lab/image/upload/v1735675944/Salman%20Yasin%20Portfolio/Icons/fu2xvivsyqk4fxp7pv56.png",
    },
    {
      name: "CSS",
      icon: "https://res.cloudinary.com/adeeb-tech-lab/image/upload/v1735675944/Salman%20Yasin%20Portfolio/Icons/wkydetnib1vmwzjggxt0.png",
    },
    {
      name: "JavaScript",
      icon: "https://res.cloudinary.com/adeeb-tech-lab/image/upload/v1735675944/Salman%20Yasin%20Portfolio/Icons/l1wflrgddftqyb3rptc0.png",
    },
    {
      name: "TypeScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    },
    {
      name: "React",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "Next.JS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    },
    {
      name: "Redux",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
    },
    {
      name: "Tailwind CSS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
      name: "Bootstrap",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    },
    {
      name: "Sass",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
    },
    {
      name: "React Testing",
      icon: "https://testing-library.com/img/octopus-128x128.png",
    },
    {
      name: "Jest",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg",
    },
  ];

  const backendSkills = [
    {
      name: "MongoDB",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    },
    {
      name: "Prisma",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg",
    },
    {
      name: "Node.JS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "Rest APIs",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    },
  ];

  return (
    <section
      id="skills"
      className="skills pt-32 pb-16 px-[5%] md:px-[9%] min-h-screen bg-bg-light/30"
    >
      <motion.h2
        className="heading"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="flex items-center justify-center gap-3">
          <div className="w-10 h-1 text-primary flex items-center justify-center">
            <FaLaptopCode />
          </div>
          Skills & <span>Abilities</span>
        </div>
      </motion.h2>

      <div className="flex flex-col gap-12 mt-12 max-w-6xl mx-auto">
        <motion.div
          className="bg-card backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-primary/10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, delay: 0.2 },
            },
          }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-10 text-dark opacity-90">
            Web Development
          </h3>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {webSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                className="flex flex-row items-center gap-3 px-6 py-3 bg-card backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 hover:-translate-y-1 hover:shadow-md hover:border-primary/50 transition-all duration-300 group w-fit"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.05 * (idx % 5) }}
              >
                <div className="h-8 w-8 flex items-center justify-center filter group-hover:scale-110 transition-transform duration-300">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className={`max-h-full max-w-full ${skill.name === "Next.JS" ? "dark:invert" : ""}`}
                    loading="lazy"
                  />
                </div>
                <span className="font-bold text-dark text-sm group-hover:text-primary transition-colors">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="bg-card backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-primary/10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, delay: 0.4 },
            },
          }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-10 text-dark opacity-90">
            Backend Development
          </h3>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {backendSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                className="flex flex-row items-center gap-3 px-6 py-3 bg-card backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 hover:-translate-y-1 hover:shadow-md hover:border-primary/50 transition-all duration-300 group w-fit"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.05 * (idx % 4) }}
              >
                <div className="h-8 w-8 flex items-center justify-center filter group-hover:scale-110 transition-transform duration-300">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className={`max-h-full max-w-full ${skill.name === "Rest APIs" || skill.name === "Prisma" ? "dark:invert" : ""}`}
                    loading="lazy"
                  />
                </div>
                <span className="font-bold text-dark text-sm group-hover:text-primary transition-colors">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
