import { motion } from "framer-motion";
import { research } from "../data/profile";
import { SectionLabel, Reveal } from "./motion-ui";
import { ExternalLinkIcon } from "./Icons";

export default function ResearchSection() {
  return (
    <section id="research" className="px-5 py-14">
      <div className="mx-auto max-w-3xl">
        <SectionLabel label="research" />

        <div className="space-y-5">
          {research.map((r) => (
            <Reveal key={r.title}>
              <motion.a
                href={r.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                className="group block rounded-xl border border-surface0 bg-base/60 p-5 backdrop-blur-sm transition-all duration-300 hover:border-mauve/60 hover:shadow-[0_0_30px_rgba(203,166,247,0.16)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-lg font-bold text-text transition-colors group-hover:text-mauve">
                    {r.title}
                  </h3>
                  <ExternalLinkIcon
                    width={16}
                    height={16}
                    className="mt-1 shrink-0 text-overlay1 transition-colors group-hover:text-mauve"
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-subtext0">{r.description}</p>
                <p className="mt-3 font-mono text-xs text-overlay1">{r.tags.join(", ")}</p>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
