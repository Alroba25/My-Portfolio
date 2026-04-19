"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import {
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
  FaArrowCircleDown,
} from "react-icons/fa";
import Button from "./UI/Button";

const ReactTyped = dynamic(
  () => import("react-typed").then((mod) => mod.ReactTyped),
  { ssr: false },
);
const Particles = dynamic(() => import("@tsparticles/react"), { ssr: false });
const Tilt = dynamic(() => import("react-parallax-tilt"), { ssr: false });

export function Hero() {
  const [init, setInit] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });

    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      id="home"
      className={`home relative flex flex-col-reverse md:flex-row flex-wrap gap-12 min-h-screen items-center justify-center md:justify-between ${isMobile ? "" : "home-bg-animation"} overflow-hidden text-dark pt-32 md:pt-24 z-10`}
    >
      {init && (
        <Particles
          id="tsparticles"
          className="absolute inset-0 -z-10"
          options={{
            particles: {
              number: { value: isMobile ? 30 : 50, density: { enable: true, width: 800 } },
              color: { value: "#6366f1" },
              shape: { type: "circle" },
              opacity: {
                value: 0.3,
                animation: { enable: true, speed: 1, sync: false },
              },
              size: {
                value: 4,
                animation: { enable: true, speed: 2, sync: false },
              },
              links: {
                enable: true,
                distance: 150,
                color: "#6366f1",
                opacity: 0.2,
                width: 1,
              },
              move: {
                enable: true,
                speed: 3,
                direction: "none",
                outModes: "out",
              },
            },
            interactivity: {
              events: {
                onHover: { enable: !isMobile, mode: "repulse" },
                onClick: { enable: !isMobile, mode: "push" },
              },
              modes: {
                repulse: { distance: 150, duration: 0.4 },
                push: { quantity: 4 },
              },
            },
            fullScreen: { enable: false },
            detectRetina: true,
          }}
        />
      )}

      <div className="md:ml-15 content flex-1 max-w-3xl text-center md:text-left z-10 relative">
        <motion.h1
          className="text-3xl sm:text-5xl md:text-[1.5rem] lg:text-[2rem] tracking-wide font-extrabold text-dark dark:text-white leading-snug mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Frontend Leader, <br /> I&apos;m Mohamed Alrob3
        </motion.h1>

        <motion.p
          className={`text-xl sm:text-2xl font-bold py-2 mb-10 text-dark dark:text-white flex ${isMobile ? "flex-col" : "flex-wrap"} items-center justify-center md:justify-start gap-2 min-h-[140px] sm:min-h-0`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span>I Am Into</span>
          <ReactTyped
            className="text-[1.8rem] sm:text-[2.2rem] text-primary pt-1"
            strings={[
              "Frontend Leadership",
              "Web Architecture",
              "Frontend Development",
              "Full Stack Solutions",
            ]}
            typeSpeed={50}
            backSpeed={25}
            backDelay={1000}
            loop
          />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          <Button href="#about" className="gap-2">
            About Me <FaArrowCircleDown className="text-xl" />
          </Button>
        </motion.div>

        <motion.div
          className="socials mt-10 relative z-10 flex justify-center md:justify-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <ul className="flex flex-wrap gap-4">
            {[
              {
                icon: FaLinkedin,
                href: "https://www.linkedin.com/in/alrob3",
                hoverClass: "group-hover:bg-[#007bb6]",
              },
              {
                icon: FaGithub,
                href: "https://github.com/Alroba25",
                hoverClass: "group-hover:bg-[#333333]",
              },
              {
                icon: FaWhatsapp,
                href: "https://wa.me/201070072878",
                hoverClass: "group-hover:bg-[#25d366]",
              },
            ].map((social, index) => {
              const Icon = social.icon;
              return (
                <li key={index}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden flex shrink-0 items-center justify-center w-[50px] h-[50px] text-[1.4rem] bg-white dark:bg-slate-800 border border-transparent dark:border-white/10 shadow-[0_5px_15px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(0,0,0,0.1)] rounded-full text-primary hover:text-white"
                  >
                    <span
                      className={`absolute top-1/2 left-1/2 w-0 h-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ease-out z-0 group-hover:w-[150%] group-hover:h-[150%] ${social.hoverClass} dark:group-hover:bg-primary-dark`}
                    ></span>
                    <Icon className="relative z-10 transition-colors duration-300 group-hover:text-white" />
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>

      <motion.div
        className="image flex-1 flex justify-center items-center z-10 relative"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <Tilt
          tiltMaxAngleX={15}
          tiltMaxAngleY={15}
          scale={1.05}
          transitionSpeed={400}
          glareEnable={!isMobile}
          tiltEnable={!isMobile}
          glareMaxOpacity={0.2}
          glareBorderRadius="50%"
        >
          <div className="relative w-[300px] h-[300px] md:w-[350px] md:h-[350px] rounded-full p-[6px] bg-linear-to-br from-primary to-secondary shadow-[0_20px_60px_rgba(99,102,241,0.3)] transition-all duration-500 hover:shadow-[0_25px_70px_rgba(99,102,241,0.5)] group cursor-pointer">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-bg-site">
              <Image
                src="/assets/images/me.jpeg"
                alt="Mohamed Alrob3"
                fill
                className="object-cover group-hover:rotate-3 transition-transform duration-500"
                priority
                draggable={false}
              />
            </div>
          </div>
        </Tilt>
      </motion.div>
    </section>
  );
}
