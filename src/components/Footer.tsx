import Link from "next/link";
import { FaLinkedin, FaGithub, FaWhatsapp, FaEnvelope } from "react-icons/fa";

const navItems = ["home", "about", "skills", "projects", "experience", "contact"];

const socialLinks = [
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/alrob3",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    href: "https://github.com/Alroba25",
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    href: "https://wa.me/201070072878",
  },
  {
    name: "Email",
    icon: FaEnvelope,
    href: "mailto:mohamed.alroba.dev@gmail.com",
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border-subtle bg-surface/40 backdrop-blur-md pt-16 pb-10 px-5 sm:px-8 lg:px-12 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-border-subtle">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
              Keep Rising
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Mohamed Alrob3
            </h3>
            <p className="text-muted text-sm mt-2 max-w-sm">
              Full-Stack Developer &amp; Leader &amp; Organizer at GDG On Campus
              Obour — crafting modern web products from Cairo, Egypt.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {navItems.map((item) => (
              <Link
                key={item}
                href={`#${item}`}
                className="font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors"
              >
                {item}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-muted hover:bg-accent hover:text-obsidian hover:border-accent transition-all duration-300"
                >
                  <Icon className="text-base" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Oversized Architectural Watermark */}
        <div className="py-10 select-none overflow-hidden text-center">
          <p className="font-display font-bold tracking-tighter text-[12vw] sm:text-[10vw] lg:text-[7.5rem] leading-none text-ink/6 dark:text-white/5 whitespace-nowrap">
            ALROB3.DEV
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border-subtle font-mono text-xs text-muted">
          <p>
            © {new Date().getFullYear()} Mohamed Alrob3. All rights reserved.
          </p>
          <p>
            Crafted with <span className="text-accent font-semibold">MA</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
