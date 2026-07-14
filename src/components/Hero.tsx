import { motion } from "framer-motion";
import { bio, profile, statsLine } from "../data/profile";
import { GitHubIcon, LinkedInIcon, MailIcon, XIcon } from "./Icons";
import { fadeUp, stagger } from "./motion-ui";

const socialLinks = [
  { href: profile.socials.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.socials.twitter, label: "X / Twitter", Icon: XIcon },
  { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon },
];

export default function Hero() {
  return (
    <section id="top" className="px-5 pb-20 pt-32 sm:pt-36">
      <motion.div variants={stagger} initial="hidden" animate="show" className="mx-auto max-w-3xl">
        {profile.available && (
          <motion.p variants={fadeUp} className="mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-green/40 bg-green/10 px-3.5 py-1 font-mono text-xs text-green">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
              </span>
              available for freelance work
            </span>
          </motion.p>
        )}

        <motion.h1
          variants={fadeUp}
          className="font-display text-5xl font-bold tracking-tight sm:text-7xl"
        >
          <span className="text-electric">{profile.shortName}</span>
          <span className="text-mauve">.</span>
        </motion.h1>

        <motion.h2
          variants={fadeUp}
          className="mt-3 font-display text-2xl font-semibold text-subtext1 sm:text-3xl"
        >
          {profile.role}
          <span className="text-mauve">.</span>
        </motion.h2>

        <motion.h3
          variants={fadeUp}
          className="mt-1 font-display text-lg font-medium sm:text-xl"
        >
          <span className="animate-gradient-x bg-gradient-to-r from-lavender via-mauve to-peach bg-clip-text text-transparent" style={{ backgroundSize: "200% 200%" }}>
            {profile.tagline}
          </span>
        </motion.h3>

        <motion.div variants={fadeUp} className="mt-6 inline-flex items-center gap-3 rounded-lg border border-surface0 bg-mantle/80 px-4 py-2.5 font-mono text-sm backdrop-blur-sm">
          <span className="text-green">$</span>
          <span className="text-text">npx sreeman</span>
          <span className="animate-blink text-mauve">▍</span>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-7 space-y-4">
          {bio.map((p) => (
            <p key={p.slice(0, 24)} className="leading-relaxed text-subtext0">
              {p}
            </p>
          ))}
        </motion.div>

        <motion.p variants={fadeUp} className="mt-6 font-mono text-xs text-overlay1 sm:text-sm">
          {statsLine}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-4">
          <motion.a
            href={`mailto:${profile.email}`}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-lg bg-mauve px-5 py-2.5 font-display text-sm font-semibold text-crust transition-shadow hover:shadow-[0_0_28px_rgba(203,166,247,0.45)]"
          >
            Hire me
          </motion.a>
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-lg border border-surface1 px-5 py-2.5 font-display text-sm font-semibold text-text transition-colors hover:border-mauve hover:text-mauve"
          >
            View my work
          </motion.a>
          <div className="ml-1 flex items-center gap-3.5">
            {socialLinks.map(({ href, label, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -3, scale: 1.1 }}
                className="text-subtext0 transition-colors hover:text-mauve"
              >
                <Icon width={20} height={20} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
