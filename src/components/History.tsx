import { motion, useReducedMotion } from "motion/react";
import { profile } from "../content/profile";
import { ManSection } from "./ManSection";

/** HISTORY: hackathons by year, newest first. */
export function History() {
  const reduce = useReducedMotion();
  return (
    <ManSection id="history" label="History">
      <h3 className="font-mono text-sm text-muted">
        <span className="text-dim">// </span>hackathons
      </h3>
      <dl className="mt-5 border-t border-rule">
        {profile.hackathons.map(({ year, events }, i) => (
          <motion.div
            key={year}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-[4.5rem_1fr] items-baseline border-b border-rule py-5 md:grid-cols-[9rem_1fr]"
          >
            <dt className="font-mono text-sm text-muted">{year}</dt>
            <dd className="font-display text-3xl tracking-[-0.01em] md:text-4xl">{events.join(", ")}</dd>
          </motion.div>
        ))}
      </dl>
    </ManSection>
  );
}
