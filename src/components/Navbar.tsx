import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "#skills", label: "skills" },
  { href: "#work", label: "work" },
  { href: "#research", label: "research" },
  { href: "#projects", label: "projects" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-surface0/60 bg-crust/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-mono text-lg font-semibold text-text">
          <span className="text-mauve">~/</span>
          sreeman
          <span className="animate-blink text-mauve">_</span>
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l, i) => (
            <motion.li
              key={l.href}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.07 }}
            >
              <a
                href={l.href}
                className="group font-mono text-sm text-subtext0 transition-colors hover:text-mauve"
              >
                <span className="text-mauve/70">/</span> {l.label}
                <span className="block h-px max-w-0 bg-mauve transition-all duration-300 group-hover:max-w-full" />
              </a>
            </motion.li>
          ))}
          <motion.li
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-mauve/50 px-4 py-1.5 font-mono text-xs text-mauve transition-all hover:bg-mauve/10 hover:shadow-[0_0_20px_rgba(203,166,247,0.25)]"
            >
              Hiring? Check out my CV
            </a>
          </motion.li>
        </ul>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <motion.span animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="h-0.5 w-6 bg-text" />
          <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} className="h-0.5 w-6 bg-text" />
          <motion.span animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="h-0.5 w-6 bg-text" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-b border-surface0/60 bg-crust/95 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 pb-6 pt-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 font-mono text-subtext0 transition-colors hover:text-mauve"
                  >
                    <span className="text-mauve/70">/</span> {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-lg border border-mauve/50 px-4 py-2 font-mono text-xs text-mauve"
                >
                  Hiring? Check out my CV
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
