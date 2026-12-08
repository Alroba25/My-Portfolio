"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPaperPlane,
  FaSpinner,
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaArrowUp,
} from "react-icons/fa";
import { SectionHeader, SpotlightCard } from "./UI/MotionPrimitives";

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [toastMessage, setToastMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      setToastMessage("Please fill in all fields correctly.");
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
        setToastMessage("Message sent! I'll get back to you soon.");
        setStatus("success");
        form.reset();
      } else {
        setToastMessage("Something went wrong. Please try again later.");
        setStatus("error");
      }
    } catch {
      setToastMessage("Network error. Please check your connection.");
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const quickChannels = [
    {
      label: "Email",
      value: "mohamed.alroba.dev@gmail.com",
      href: "mailto:mohamed.alroba.dev@gmail.com",
      icon: FaEnvelope,
    },
    {
      label: "WhatsApp",
      value: "+20 107 007 2878",
      href: "https://wa.me/201070072878",
      icon: FaWhatsapp,
    },
    {
      label: "Phone",
      value: "+20 107 007 2878",
      href: "tel:+201070072878",
      icon: FaPhoneAlt,
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-5 sm:px-8 lg:px-12 relative"
    >
      {/* Notification Toast */}
      <AnimatePresence>
        {(status === "success" || status === "error") && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -20, x: 20 }}
            className={`fixed top-24 right-5 z-70 rounded-2xl border px-6 py-4 font-mono text-xs sm:text-sm font-medium shadow-2xl backdrop-blur-xl ${
              status === "success"
                ? "border-accent/40 bg-surface/95 text-accent"
                : "border-red-500/40 bg-surface/95 text-red-400"
            }`}
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="05"
          eyebrow="Get In Touch"
          title="Let's build something"
          highlight="Extraordinary."
          description="Have a project in mind, a leadership opportunity, or just want to connect? Drop a message."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Left Studio Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {quickChannels.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.label}
                  href={ch.href}
                  target={ch.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    ch.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="block"
                >
                  <SpotlightCard className="p-5 sm:p-6 group hover:-translate-y-0.5 transition-transform duration-300">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface-elevated border border-border-subtle text-accent group-hover:bg-accent group-hover:text-obsidian transition-colors duration-300">
                          <Icon className="text-lg" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                            {ch.label}
                          </p>
                          <p className="font-display font-semibold text-sm sm:text-base text-ink truncate mt-0.5">
                            {ch.value}
                          </p>
                        </div>
                      </div>
                      <FaArrowUp className="rotate-45 text-xs text-muted group-hover:text-accent transition-colors shrink-0" />
                    </div>
                  </SpotlightCard>
                </a>
              );
            })}

            <SpotlightCard className="p-6 flex-1 flex flex-col justify-between">
              <div className="flex items-center gap-2.5 text-muted font-mono text-xs uppercase tracking-widest mb-4">
                <FaMapMarkerAlt className="text-accent" />
                <span>Base Location</span>
              </div>
              <p className="font-display text-xl font-bold text-ink">
                Cairo, Egypt
              </p>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                Available for remote engineering roles, freelance web products,
                and frontend consulting worldwide.
              </p>
            </SpotlightCard>
          </motion.div>

          {/* Right Minimal Glass Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-7 sm:p-10 h-full">
              <form
                id="contact-form"
                action="https://formsubmit.co/mohamed.alroba.dev@gmail.com"
                method="POST"
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
              >
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <input
                  type="hidden"
                  name="_subject"
                  value="New Portfolio Message!"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mono text-[11px] uppercase tracking-widest text-muted mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full rounded-2xl border border-border-subtle bg-surface-elevated/60 px-4 py-3.5 text-sm sm:text-base text-ink placeholder:text-muted/60 outline-none focus:border-accent focus:bg-surface transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-[11px] uppercase tracking-widest text-muted mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full rounded-2xl border border-border-subtle bg-surface-elevated/60 px-4 py-3.5 text-sm sm:text-base text-ink placeholder:text-muted/60 outline-none focus:border-accent focus:bg-surface transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block font-mono text-[11px] uppercase tracking-widest text-muted mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+20 100 000 0000"
                    className="w-full rounded-2xl border border-border-subtle bg-surface-elevated/60 px-4 py-3.5 text-sm sm:text-base text-ink placeholder:text-muted/60 outline-none focus:border-accent focus:bg-surface transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-[11px] uppercase tracking-widest text-muted mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project, timeline, or idea..."
                    className="w-full rounded-2xl border border-border-subtle bg-surface-elevated/60 px-4 py-3.5 text-sm sm:text-base text-ink placeholder:text-muted/60 outline-none focus:border-accent focus:bg-surface transition-all resize-y min-h-35"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between flex-wrap gap-4">
                  <span className="font-mono text-[11px] text-muted">
                    Typically replies within 24 hours.
                  </span>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-accent text-obsidian px-8 py-3.5 font-display font-bold text-sm sm:text-base hover:shadow-[0_0_30px_var(--glow-accent)] transition-all duration-300 cursor-pointer active:scale-95 ${
                      status === "loading"
                        ? "opacity-70 cursor-not-allowed"
                        : ""
                    }`}
                  >
                    {status === "loading" ? (
                      <>
                        <FaSpinner className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <FaPaperPlane className="text-xs" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
