import { motion } from "framer-motion";
import { work } from "../data/profile";
import { SectionLabel, Reveal } from "./motion-ui";
import { MapPinIcon } from "./Icons";

export default function WorkSection() {
  return (
    <section id="work" className="px-5 py-14">
      <div className="mx-auto max-w-3xl">
        <SectionLabel label="work" />

        <div className="space-y-10">
          {work.map((job, i) => (
            <Reveal key={`${job.company}-${job.period}`} delay={Math.min(i * 0.06, 0.2)}>
              <motion.article
                whileHover={{ x: 5 }}
                className="group border-l-2 border-surface0 pl-5 transition-colors hover:border-mauve/70 sm:pl-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-xs text-overlay1">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPinIcon width={12} height={12} />
                    {job.location}
                  </span>
                  <span className={job.current ? "text-green" : ""}>{job.period}</span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold text-text sm:text-xl">
                  {job.company}
                </h3>
                <p className="font-mono text-sm text-mauve">{job.role}</p>

                <ul className="mt-3 space-y-2">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-subtext0">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mauve/70" />
                      {p}
                    </li>
                  ))}
                </ul>

                <p className="mt-3 font-mono text-xs leading-relaxed text-overlay1">
                  {job.tech.join(", ")}
                </p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
