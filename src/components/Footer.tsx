
import Link from "next/link";
import { FaChevronCircleRight, FaPhone, FaEnvelope, FaMapMarkedAlt, FaLinkedin, FaGithub, FaWhatsapp, FaHeart } from "react-icons/fa";

export function Footer() {
  const socialLinks = [
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/in/alrob3",
      hoverBg: "hover:bg-[#007bb6]",
    },
    {
      icon: FaGithub,
      href: "https://github.com/Alroba25",
      hoverBg: "hover:bg-slate-800 dark:hover:bg-slate-300 dark:hover:text-black",
    },
    {
      icon: FaWhatsapp,
      href: "https://wa.me/201070072878",
      hoverBg: "hover:bg-[#25d366]",
    },
    {
      icon: FaEnvelope,
      href: "mailto:mohamed.alroba.dev@gmail.com",
      hoverBg: "hover:bg-red-500",
    },
  ];

  return (
    <footer className="bg-site dark:bg-slate-900/50 pt-16 pb-8 border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-[5%] md:px-[9%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
        <div className="flex flex-col gap-4">
          <h3 className="text-3xl font-bold text-dark mb-2">
            Mohamed <span className="text-primary">Alrob3</span>
          </h3>
          <p className="text-light text-lg opacity-90 leading-relaxed">
            Thank you for visiting my personal portfolio website. Connect with
            me over socials. <br /> <br /> Keep Rising. Connect with me over
            live chat!
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-2xl font-bold text-dark mb-4">Quick Links</h3>
          <nav className="flex flex-col gap-3">
            {[
              "home",
              "about",
              "skills",
              "projects",
              "experience",
              "contact",
            ].map((link) => (
              <Link
                key={link}
                href={`#${link}`}
                className="flex items-center text-light hover:text-primary transition-colors text-lg capitalize w-fit group"
              >
                <FaChevronCircleRight className="mr-3 text-primary group-hover:translate-x-1 transition-transform" />{" "}
                {link}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-2xl font-bold text-dark mb-4">Contact Info</h3>
          <address className="not-italic flex flex-col gap-4">
            <p className="flex items-center text-light hover:text-primary transition-colors text-lg text-wrap overflow-hidden text-ellipsis whitespace-nowrap">
              <FaPhone className="mr-4 text-primary shrink-0" />
              <a href="tel:+201070072878">+20 107 007 2878</a>
            </p>
            <p className="flex items-center text-light hover:text-primary transition-colors text-lg text-wrap overflow-hidden text-ellipsis whitespace-nowrap">
              <FaEnvelope className="mr-4 text-primary shrink-0" />
              <a href="mailto:mohamed.alroba.dev@gmail.com">
                mohamed.alroba.dev@gmail.com
              </a>
            </p>
            <p className="flex items-center text-light text-lg text-wrap overflow-hidden text-ellipsis whitespace-nowrap">
              <FaMapMarkedAlt className="mr-4 text-primary shrink-0" />
              Cairo, Egypt
            </p>
          </address>

          <div className="flex gap-4 mt-6">
            {socialLinks.map((social, idx) => {
              const Icon = social.icon;
              return (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-[45px] h-[45px] rounded-full bg-white dark:bg-slate-800 flex justify-center items-center text-slate-400 dark:text-slate-500 text-xl transition-all duration-300 shadow-sm hover:shadow-md hover:text-white hover:-translate-y-1 ${social.hoverBg}`}
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="text-center pt-8 border-t border-primary/20 mx-[5%] md:mx-[9%]">
        <p className="text-dark font-medium text-lg flex items-center justify-center flex-wrap gap-2">
          Crafted by Mohamed Alrob3{" "}
          <FaHeart className="text-red-500 animate-pulse text-xl mx-1" />{" "}
          powered by{" "}
          <a href="#" className="text-primary font-bold hover:underline">
            MA
          </a>
        </p>
      </div>
    </footer>
  );
}
