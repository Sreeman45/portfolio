import { motion } from "framer-motion";
import { skills } from "../data/profile";
import { SectionLabel, stagger } from "./motion-ui";

const chip = {
  hidden: { opacity: 0, scale: 0.85, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.35 } },
};

export default function SkillsSection() {
  return (
    <section id="skills" className="px-5 py-14">
      <div className="mx-auto max-w-3xl">
        <SectionLabel label="skills" />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-wrap gap-2"
        >
          {skills.map((s) => (
            <motion.span
              key={s}
              variants={chip}
              whileHover={{ scale: 1.08, y: -2 }}
              className="cursor-default rounded-md border border-surface0 bg-base/70 px-3 py-1.5 font-mono text-xs text-subtext1 backdrop-blur-sm transition-colors hover:border-mauve/60 hover:text-mauve"
            >
              {s}
            </motion.span>
          ))}
          <motion.span
            variants={chip}
            className="cursor-default rounded-md border border-dashed border-surface1 px-3 py-1.5 font-mono text-xs text-overlay1"
          >
            & More
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
