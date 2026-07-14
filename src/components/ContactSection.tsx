import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { fadeUp, stagger, Reveal } from "./motion-ui";
import { GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon, XIcon } from "./Icons";

const socialLinks = [
  { href: profile.socials.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.socials.twitter, label: "X / Twitter", Icon: XIcon },
];

export default function ContactSection() {
  return (
    <section id="contact" className="px-5 pb-10 pt-14">
      <div className="mx-auto max-w-3xl">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-xl border border-surface0 bg-base/60 p-8 text-center backdrop-blur-sm sm:p-10"
        >
          <motion.p variants={fadeUp} className="font-mono text-sm text-green">
            <span className="text-overlay0">$</span> ping sreeman{" "}
            <span className="text-overlay0">— 0% packet loss, replies fast</span>
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl"
          >
            Have a project or a role in mind
            <span className="text-mauve">?</span>
          </motion.h2>

          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-xl leading-relaxed text-subtext0">
            Whether it's a full-stack product, an agentic AI system, a freelance gig, or a gnarly
            bug keeping your team up at night — my inbox is open. I've lost sleep over worse.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href={`mailto:${profile.email}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-lg bg-mauve px-6 py-3 font-display text-sm font-semibold text-crust transition-shadow hover:shadow-[0_0_28px_rgba(203,166,247,0.45)]"
            >
              <MailIcon width={17} height={17} />
              Say hello
            </motion.a>
            {socialLinks.map(({ href, label, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -3, scale: 1.12 }}
                className="rounded-lg border border-surface1 p-3 text-subtext0 transition-colors hover:border-mauve hover:text-mauve"
              >
                <Icon width={18} height={18} />
              </motion.a>
            ))}
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-overlay1"
          >
            <MapPinIcon width={13} height={13} />
            {profile.location} · open to remote & freelance
          </motion.p>
        </motion.div>

        <Reveal delay={0.15} className="mt-14 text-center">
          <p className="font-mono text-xs leading-relaxed text-overlay0">
            Made with <span className="text-red">&lt;3</span> by {profile.shortName} — Astro,
            Tailwind & Framer Motion.
            <br />
            Debugging by hand since the pre-AI era. Thank you!
          </p>
        </Reveal>
      </div>
    </section>
  );
}
