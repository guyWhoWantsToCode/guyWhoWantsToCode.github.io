import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "../content/profile";
import { SECTIONS, type SectionId } from "../lib/sections";
import { ScrollTrigger, scrollToElement } from "../lib/scroll";

const LINE_HEIGHT_PX = 24;

/** Vim-style position readout, e.g. Top / 42% / Bot. */
function formatPosition(progress: number): string {
  if (progress <= 0.005) return "Top";
  if (progress >= 0.995) return "Bot";
  return `${Math.round(progress * 100)}%`;
}

/** The last section whose top has passed the upper third of the viewport. */
function currentSection(progress: number): SectionId {
  // The final section may be too short to ever reach that line.
  if (progress >= 0.995) return SECTIONS[SECTIONS.length - 1]!.id;
  const threshold = window.innerHeight * 0.35;
  let current: SectionId = SECTIONS[0].id;
  for (const { id } of SECTIONS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= threshold) current = id;
  }
  return current;
}

/** A vim-like status line pinned to the bottom: current section, line number, position. */
export function StatusBar() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<SectionId>("name");
  const [progress, setProgress] = useState(0);
  const [line, setLine] = useState(1);

  useEffect(() => {
    const update = (self: ScrollTrigger) => {
      setProgress(self.progress);
      setLine(Math.floor(self.scroll() / LINE_HEIGHT_PX) + 1);
      setActive(currentSection(self.progress));
    };
    const page = ScrollTrigger.create({ start: 0, end: "max", onUpdate: update, onRefresh: update });
    return () => page.kill();
  }, []);

  const activeLabel = SECTIONS.find((s) => s.id === active)?.label ?? "";

  return (
    <motion.div
      initial={{ y: reduce ? 0 : "100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, delay: reduce ? 0 : 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-0 z-50 flex h-8 items-stretch border-t border-rule bg-surface font-mono text-[11px] tracking-wide text-muted"
    >
      <span className="flex items-center bg-accent px-3 font-medium text-ink">MAN</span>
      <span className="flex items-center border-r border-rule px-3 text-paper">{profile.handle}(1)</span>
      <span className="flex items-center px-3" aria-live="polite">
        {activeLabel}
      </span>

      <nav aria-label="Sections" className="ml-auto hidden items-stretch lg:flex">
        {SECTIONS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              const el = document.getElementById(id);
              if (el) scrollToElement(el);
            }}
            className={`flex cursor-pointer items-center px-3 transition-colors duration-200 hover:text-paper ${
              id === active ? "text-paper" : ""
            }`}
          >
            {label.toLowerCase()}
          </button>
        ))}
      </nav>

      <span className="ml-auto flex items-center border-l border-rule px-3 tabular-nums lg:ml-0">
        Ln {line}
      </span>
      <span className="flex w-14 items-center justify-end border-l border-rule px-3 tabular-nums text-paper">
        {formatPosition(progress)}
      </span>
    </motion.div>
  );
}
