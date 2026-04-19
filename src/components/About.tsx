"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaUserAlt, FaChevronRight } from "react-icons/fa";
import Button from "./UI/Button";

const Tilt = dynamic(() => import("react-parallax-tilt"), { ssr: false });

export function About() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section
      id="about"
      className="about pt-32 pb-16 px-[5%] md:px-[9%] min-h-screen relative bg-transparent"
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
            <FaUserAlt />
          </div>
          About <span>Me</span>
        </div>
      </motion.h2>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mt-12 px-4 md:px-0 items-center">
        <motion.div
          className="flex-1 w-full max-w-md mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0, x: -30 },
            visible: {
              opacity: 1,
              x: 0,
              transition: { duration: 0.8, delay: 0.2 },
            },
          }}
        >
          <Tilt
            tiltMaxAngleX={5}
            tiltMaxAngleY={5}
            scale={1.02}
            transitionSpeed={400}
            className="w-full bg-card backdrop-blur-md border border-primary/10 rounded-4xl p-6 sm:p-10 shadow-xl"
          >
            <div className="relative w-full aspect-3/4 rounded-2xl overflow-hidden shadow-inner bg-bg-site">
              <Image
                src="/assets/images/me.jpeg"
                alt="Alrob3"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
                draggable="false"
              />
            </div>
          </Tilt>
        </motion.div>

        <motion.div
          className="flex-1 w-full max-w-2xl mx-auto lg:mx-0 mt-8 lg:mt-0"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0, x: 30 },
            visible: {
              opacity: 1,
              x: 0,
              transition: { duration: 0.8, delay: 0.4 },
            },
          }}
        >
          <span className="inline-block text-[1.2rem] text-primary dark:text-slate-300 font-semibold bg-[] dark:bg-slate-800 px-5 py-2.5 rounded-lg">
            Full Stack Web Developer
          </span>

          <p className="text-[1.2rem] text-light mt-8 mb-10 leading-relaxed font-normal">
            I’M A Student of BS Computer Science at the OUIT (Obour - University
            - Information &amp; Technology). A challenging and responsible
            position with skill orientation where creativity innovation and
            sound management can be utilized to produce and maintain a motivated
            profit-minded workforce while allowing growth in the organization..
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            <div className="bg-card backdrop-blur-sm p-8 rounded-2xl border border-primary/10">
              <p className="text-[1.1rem] text-dark my-4">
                <span className="text-primary font-medium mr-2">
                  Date Of Birth:
                </span>{" "}
                Oct 22, 2005
              </p>
              <p className="text-[1.1rem] text-dark my-4">
                <span className="text-primary font-medium mr-2">Gender:</span>{" "}
                Male
              </p>
              <p className="text-[1.1rem] text-dark my-4">
                <span className="text-primary font-medium mr-2">Religion:</span>{" "}
                Islam
              </p>
            </div>
            <div className="bg-card backdrop-blur-sm p-8 rounded-2xl border border-primary/10">
              <p className="text-[1.1rem] text-dark my-4">
                <span className="text-primary font-medium mr-2">
                  Marital Status:
                </span>{" "}
                Single
              </p>
              <p className="text-[1.1rem] text-dark my-4">
                <span className="text-primary font-medium mr-2">
                  Nationality:
                </span>{" "}
                Egypt
              </p>
              <p className="text-[1.1rem] text-dark my-4 break-all">
                <span className="text-primary font-medium mr-2">Email:</span>
                <br />
                mohamed.alroba.dev@gmail.com
              </p>
              <p className="text-[1.1rem] text-dark my-4">
                <span className="text-primary font-medium mr-2">Location:</span>{" "}
                Cairo , Egypt
              </p>
              <p className="text-[1.1rem] text-dark my-4">
                <span className="text-primary font-medium mr-2">Phone:</span>{" "}
                +201070072878
              </p>
              <p className="text-[1.1rem] text-dark my-4">
                <span className="text-primary font-medium mr-2">Age:</span> 20
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Button
              href="/assets/Alroba Resume.pdf"
              className="gap-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <FaChevronRight className="text-sm mt-0.5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
