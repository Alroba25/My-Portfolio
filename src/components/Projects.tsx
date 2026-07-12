"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaLaptopCode, FaEye, FaGithub, FaArrowRight } from "react-icons/fa";
import Button from "./UI/Button";

const Tilt = dynamic(() => import("react-parallax-tilt"), { ssr: false });
export function Projects() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const projects = [
    {
      title: "E-Commerce Platform",
      desc: "A modern React-based e-commerce platform built with Vite, featuring a sleek product grid and shopping cart.",
      image: "/assets/images/projects/project-commerce.png",
      live: "https://e-commerce-alpha-murex.vercel.app",
      github: "https://github.com/Alroba25/E-Commerce",
    },
    {
      title: "Movies Full-Stack App",
      desc: "A comprehensive movies application built with Next.js and Prisma, featuring detailed movie info and a cinematic dark theme.",
      image: "/assets/images/projects/project-movies.png",
      live: "https://movies-app-full-stack.vercel.app",
      github: "https://github.com/Alroba25/movies-_app_full_Stack",
    },
    {
      title: "Todo App (Next.js)",
      desc: "A powerful task management application built with Next.js and TypeScript, designed for high-efficiency productivity.",
      image: "/assets/images/projects/project-todo.png",
      live: "https://todo-app-with-next.vercel.app",
      github: "https://github.com/Alroba25/Todo-App-With-Next",
    },
    {
      title: "Darsfiy (platfrom for learning)",
      desc: "A powerful learning platform built with Next.js and TypeScript, designed for high-efficiency productivity.",
      image: "/assets/images/projects/DarsfiyCoverCourse.png",
      live: "https://darsfiy.vercel.app",
      github:
        "https://github.com/Alroba25/Full-Stack-E-Learning-Platform-Client-Side",
    },
  ];

  return (
    <section
      id="projects"
      className="projects pt-32 pb-16 px-[5%] md:px-[9%] min-h-screen"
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
          My <span>Projects</span>
        </div>
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 mt-12">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
          >
            <Tilt
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              scale={1.02}
              transitionSpeed={400}
              className="h-full"
            >
              <div className="relative group rounded-3xl overflow-hidden bg-card backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-primary/10 h-full flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-8 flex-1 flex flex-col relative z-10 bg-transparent transition-all">
                  <h3 className="text-2xl font-bold text-dark mb-4">
                    {project.title}
                  </h3>
                  <p className="text-light text-lg mb-8 flex-1">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-4 mt-auto">
                    <Button
                      href={project.live}
                      styleType="btn-primary"
                      className="flex-1 max-w-[180px] gap-2 px-5 py-2.5 text-sm whitespace-nowrap"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaEye /> Live Demo
                    </Button>
                    <Button
                      href={project.github}
                      styleType="btn-primary"
                      className="flex-1 max-w-[180px] gap-2 px-5 py-2.5 text-sm whitespace-nowrap"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaGithub /> GitHub Repo
                    </Button>
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="flex justify-center mt-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <Button
          href="https://github.com/Alroba25"
          target="_blank"
          rel="noopener noreferrer"
          className="px-10 py-4 text-xl gap-3"
        >
          <span>View All</span>
          <FaArrowRight className="text-sm" />
        </Button>
      </motion.div>
    </section>
  );
}
