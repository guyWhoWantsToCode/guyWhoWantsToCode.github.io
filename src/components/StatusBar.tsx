import { useEffect, useRef, useState } from "react";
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

  // Phones and upright tablets: the section name opens a list of sections.
  const [menuOpen, setMenuOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const goTo = (id: SectionId) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) scrollToElement(el);
  };

  const activeLabel = SECTIONS.find((s) => s.id === active)?.label ?? "";

  return (
    <motion.div
      ref={bar}
      initial={{ y: reduce ? 0 : "100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, delay: reduce ? 0 : 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-rule bg-surface pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] font-mono text-xs tracking-wide text-muted lg:pointer-fine:text-[11px]"
    >
      {menuOpen && (
        <nav
          id="section-menu"
          aria-label="Sections"
          className="absolute inset-x-0 bottom-full border-t border-rule bg-surface sm:grid sm:grid-cols-3 short:grid short:grid-cols-3 lg:hidden"
        >
          {SECTIONS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => goTo(id)}
              aria-current={id === active ? "true" : undefined}
              className={`flex min-h-12 w-full items-center gap-3 border-b border-rule px-4 text-left text-sm active:text-accent ${
                id === active ? "text-paper" : ""
              }`}
            >
              <span aria-hidden="true" className={id === active ? "text-accent" : "invisible"}>
                &gt;
              </span>
              {label.toLowerCase()}
            </button>
          ))}
        </nav>
      )}
      <div className="flex h-11 items-stretch lg:pointer-fine:h-8">
      <span className="flex items-center bg-accent px-3 font-medium text-ink">MAN</span>
      <span className="flex items-center border-r border-rule px-3 text-paper max-[380px]:hidden">{profile.handle}(1)</span>
      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-controls="section-menu"
        aria-label={`Sections, now at ${activeLabel.toLowerCase()}`}
        className="flex flex-1 items-center gap-2 px-3 text-paper active:text-accent lg:hidden"
      >
        {activeLabel}
        <span aria-hidden="true" className={`text-accent transition-transform duration-300 ${menuOpen ? "rotate-180" : ""}`}>
          ^
        </span>
      </button>
      <span className="hidden items-center px-3 lg:flex" aria-live="polite">
        {activeLabel}
      </span>

      <nav aria-label="Sections" className="ml-auto hidden items-stretch lg:flex">
        {SECTIONS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => goTo(id)}
            className={`flex cursor-pointer items-center px-3 transition-colors duration-200 hover:text-paper ${
              id === active ? "text-paper" : ""
            }`}
          >
            {label.toLowerCase()}
          </button>
        ))}
      </nav>

      <span className="ml-auto hidden items-center border-l border-rule px-3 tabular-nums sm:flex lg:ml-0">
        Ln {line}
      </span>
      <span className="flex w-14 items-center justify-end border-l border-rule px-3 tabular-nums text-paper">
        {formatPosition(progress)}
      </span>
      </div>
    </motion.div>
  );
}
