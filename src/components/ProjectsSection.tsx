import { motion } from "framer-motion";
import { projects } from "../data/profile";
import { SectionLabel, Reveal, accentText } from "./motion-ui";
import { ExternalLinkIcon, GitHubIcon } from "./Icons";

export default function ProjectsSection() {
  return (
    <section id="projects" className="px-5 py-14">
      <div className="mx-auto max-w-3xl">
        <SectionLabel label="project" />

        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08}>
              <motion.article
                whileHover={{ y: -5 }}
                className="group flex h-full flex-col rounded-xl border border-surface0 bg-base/60 p-5 backdrop-blur-sm transition-all duration-300 hover:border-mauve/60 hover:shadow-[0_0_30px_rgba(203,166,247,0.16)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className={`font-display text-lg font-bold ${accentText[p.accent]}`}>
                    {p.title}
                  </h3>
                  <div className="flex shrink-0 items-center gap-2.5 pt-1">
                    {p.github && (
                      <motion.a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.title} on GitHub`}
                        whileHover={{ y: -2, scale: 1.12 }}
                        className="text-overlay1 transition-colors hover:text-mauve"
                      >
                        <GitHubIcon width={16} height={16} />
                      </motion.a>
                    )}
                    {p.live && (
                      <motion.a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.title} live demo`}
                        whileHover={{ y: -2, scale: 1.12 }}
                        className="text-overlay1 transition-colors hover:text-mauve"
                      >
                        <ExternalLinkIcon width={16} height={16} />
                      </motion.a>
                    )}
                  </div>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-subtext0">{p.description}</p>
                <p className="mt-3 font-mono text-xs text-overlay1">{p.tech.join(", ")}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <a
            href="https://github.com/Sreeman45"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-subtext0 transition-colors hover:text-mauve"
          >
            <GitHubIcon width={15} height={15} />
            more experiments on GitHub →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
