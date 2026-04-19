"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHeadset,
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaCommentDots,
  FaPaperPlane,
  FaSpinner,
} from "react-icons/fa";

export function Contact() {
  const inputs = [
    {
      id: 1,
      name: "name",
      placeholder: "Name",
      type: "text",
      icon: FaUser,
    },
    {
      id: 2,
      name: "email",
      placeholder: "Email",
      type: "email",
      icon: FaEnvelope,
    },
    {
      id: 3,
      name: "phone",
      placeholder: "Phone",
      type: "tel",
      icon: FaPhoneAlt,
    },
    {
      id: 4,
      name: "message",
      placeholder: "Message",
      type: "textarea",
      icon: FaCommentDots,
    },
  ];
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      setMessage("Please fill in all fields correctly.");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
      return;
    }

    setStatus("loading");

    try {
      const formData = new FormData(form);
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setMessage("Message sent successfully! I'll get back to you soon.");
        setStatus("success");
        form.reset();
      } else {
        setMessage("Something went wrong. Please try again later.");
        setStatus("error");
      }
    } catch {
      setMessage("Network error. Please check your connection.");
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section
      id="contact"
      className="contact pt-32 pb-16 px-[5%] md:px-[9%] min-h-screen relative overflow-hidden"
    >
      <motion.h2
        className="heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="flex items-center justify-center gap-3">
          <div className="w-10 h-1 text-primary flex items-center justify-center">
            <FaHeadset />
          </div>
          Get in <span>Touch</span>
        </div>
      </motion.h2>

      {/* Notification Toast */}
      <AnimatePresence>
        {(status === "success" || status === "error") && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className={`fixed top-[100px] right-5 px-8 py-4 rounded-xl z-50 text-white font-medium shadow-xl ${status === "success" ? "bg-emerald-500" : "bg-red-500"}`}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col lg:flex-row items-center gap-10 mt-12 bg-card backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-primary/10 max-w-7xl mx-auto">
        <motion.div
          className="flex-1 w-full flex justify-center items-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-full max-w-md aspect-square drop-shadow-2xl hover:-translate-y-4 transition-transform duration-500">
            <Image
              src="/assets/images/contact1.png"
              alt="Contact illustration"
              fill
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-contain"
              draggable="false"
            />
          </div>
        </motion.div>

        <motion.div
          className="flex-1 w-full"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form
            id="contact-form"
            action="https://formsubmit.co/mohamed.alroba.dev@gmail.com"
            method="POST"
            onSubmit={handleSubmit}
            className="flex flex-col gap-6 w-full"
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input
              type="hidden"
              name="_subject"
              value="New Portfolio Message!"
            />

            {inputs.map((input) => (
              <div key={input.id} className="relative group">
                {input.type === "textarea" ? (
                  <textarea
                    name={input.name}
                    placeholder={input.placeholder}
                    required
                    className="w-full bg-[#fdfeff] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:border-primary dark:focus:border-primary focus:bg-white dark:focus:bg-slate-950 text-dark dark:text-white px-14 py-4 rounded-xl outline-none font-medium text-lg transition-all focus:shadow-[0_0_20px_rgba(99,102,241,0.15)] min-h-[150px] resize-y"
                    id={input.name}
                  />
                ) : (
                  <input
                    type={input.type}
                    name={input.name}
                    placeholder={input.placeholder}
                    required
                    className="w-full bg-[#fdfeff] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:border-primary dark:focus:border-primary focus:bg-white dark:focus:bg-slate-950 text-dark dark:text-white px-14 py-4 rounded-xl outline-none font-medium text-lg transition-all focus:shadow-[0_0_20px_rgba(99,102,241,0.15)]"
                    id={input.name}
                  />
                )}
                <div
                  className={`absolute left-5 ${
                    input.type === "textarea" ? "top-6" : "top-1/2 -translate-y-1/2"
                  } text-slate-400 dark:text-slate-500 group-focus-within:text-primary transition-colors z-10`}
                >
                  <input.icon className="text-xl" />
                </div>
              </div>
            ))}

            <div className="flex justify-end mt-4">
              <button
                type="submit"
                disabled={status === "loading"}
                className={`btn-primary cursor-pointer text-white rounded-full w-full md:w-auto px-10 py-4 font-bold text-[1.1rem] flex items-center justify-center gap-3 transition-colors shadow-md hover:shadow-lg ${status === "loading" ? "opacity-75 cursor-not-allowed" : ""}`}
              >
                {status === "loading" ? (
                  <>
                    <FaSpinner className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <span>Submit</span>
                    <FaPaperPlane className="text-sm" />
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
