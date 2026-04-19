"use client";

import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

export function Experience() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const experiences = [
    {
      title: "Google Developer Groups",
      role: "Served as a Frontend Leader for 3 years, where I spearheaded the frontend development for community projects, mentored upcoming developers, and organized impactful technical workshops on modern web technologies.",
      date: "2024 - Present",
    },
    {
      title: "ITI InternShip",
      role: "I’m currently doing a web development internship at Adeeb Tech Lab, where I’m building real projects and sharpening my frontend and backend skills.",
      date: "2025 - present",
    },
    {
      title: "Fiverr and Upwork",
      role: "I always like to be a multi-Working person so I’m also a freelancer with a good profile at Fiverr and Upwork though I work a little their but still got the great skill experience to work as a freelancer at any platform.",
      date: "2025 - present",
    },
    {
      title: "NTI InternShip",
      role: "I completed a web development course focused on HTML, CSS, and JavaScript, where I learned how to build responsive and interactive websites",
      date: "2024 - Done",
    },
  ];

  return (
    <section
      id="experience"
      className="experience pt-32 pb-16 px-[5%] md:px-[9%] min-h-screen bg-bg-light/30"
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
            <FaBriefcase />
          </div>
          Experience
        </div>
      </motion.h2>

      <div className="relative max-w-5xl mx-auto mt-12 py-10 before:content-[''] before:absolute before:w-1 before:bg-primary before:top-0 before:bottom-0 before:left-10 md:before:left-1/2 md:before:-translate-x-1/2">
        {experiences.map((exp, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <motion.div
              key={idx}
              className={`relative flex items-center justify-between md:justify-normal w-full mb-12 ${isLeft ? "md:flex-row-reverse" : ""}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              {/* Timeline Marker */}
              <div className="absolute left-10 md:left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full z-10 flex justify-center items-center group-hover:scale-110 transition-transform duration-300">
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-full bg-secondary/40 blur-sm animate-pulse"></div>

                {/* Outer Ring with Gradient */}
                <div className="relative w-full h-full rounded-full bg-linear-to-b from-secondary to-primary p-[3px] shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                  {/* Inner Content */}
                  <div className="w-full h-full rounded-full bg-linear-to-b from-secondary to-primary-dark flex justify-center items-center border border-white/20">
                    <FaBriefcase className="text-white text-[15px]" />
                  </div>
                </div>
              </div>

              {/* Spacer for Desktop */}
              <div className="hidden md:block w-[45%]"></div>

              <div
                className={`relative w-[calc(100%-5rem)] ml-20 md:mr-15 md:ml-15 md:w-[45%] bg-linear-to-br from-primary to-primary-dark p-8 rounded-xl shadow-lg transition-all duration-300 group md:text-left ${
                  isLeft
                    ? "after:hidden md:after:block after:absolute after:top-1/2 after:-translate-y-1/2 after:-right-[15px] after:border-8 after:border-transparent after:border-l-primary"
                    : "after:hidden md:after:block after:absolute after:top-1/2 after:-translate-y-1/2 after:-left-[15px] after:border-8 after:border-transparent after:border-r-primary"
                } before:absolute before:top-1/2 before:-translate-y-1/2 before:-left-[15px] md:before:hidden before:border-8 before:border-transparent before:border-r-primary hover:-translate-y-2 hover:shadow-xl`}
              >
                <h3 className="text-2xl font-bold mb-2 text-white">
                  {exp.title}
                </h3>
                <p className="text-white/90 text-[1.05rem] font-medium leading-relaxed mb-6">
                  {exp.role}
                </p>
                <span className="inline-block py-1.5 px-4 rounded-lg bg-white/20 text-white font-bold text-sm">
                  {exp.date}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
