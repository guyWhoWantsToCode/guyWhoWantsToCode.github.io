import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "../content/profile";
import { Synopsis } from "./Synopsis";

const EASE = [0.22, 1, 0.36, 1] as const;

function formatLastLogin(date: Date): string {
  const day = date.toLocaleDateString("en-US", { weekday: "short" });
  const month = date.toLocaleDateString("en-US", { month: "short" });
  const time = date.toLocaleTimeString("en-GB", { hour12: false });
  return `${day} ${month} ${date.getDate()} ${time}`;
}

export function Hero() {
  const reduce = useReducedMotion();
  const [login, setLogin] = useState<string>("");
  const header = `${profile.handle.toUpperCase()}(1)`;
  const words = profile.name.split(/\s+/);

  useEffect(() => setLogin(formatLastLogin(new Date())), []);

  const fade = (delay: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: reduce ? 0 : 0.8, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <section
      id="name"
      aria-label="Introduction"
      className="flex min-h-[100svh] flex-col page-x pb-18 pt-[max(1.25rem,env(safe-area-inset-top))] md:pb-22 short:pb-16"
    >
      <motion.header
        {...fade(0.05)}
        className="label-mono mx-auto grid w-full max-w-[88rem] grid-cols-2 text-muted sm:grid-cols-3"
      >
        <span>{header}</span>
        <span className="hidden text-center sm:block">General Commands Manual</span>
        <span className="text-right">{header}</span>
      </motion.header>

      <motion.p {...fade(0.2)} className="mx-auto mt-3 w-full max-w-[88rem] whitespace-nowrap font-mono text-xs text-muted max-[340px]:text-[11px]">
        Last login: {login || " "} on ttys001
      </motion.p>

      <div className="mx-auto mt-auto grid w-full max-w-[88rem] gap-y-6 pt-24 short:pt-6 md:grid-cols-[8.5rem_1fr] lg:grid-cols-[15rem_1fr]">
        <motion.p {...fade(0.3)} className="label-mono font-medium md:pt-[1.6vw]">
          Name
        </motion.p>

        <div className="min-w-0">
          <h1
            aria-label={profile.name}
            className="font-display text-[18vw] md:text-[clamp(4.25rem,min(14.5vw,27svh),14.5rem)] short:text-[22svh] md:short:text-[22svh] font-[370] leading-[0.84] tracking-[-0.04em]"
          >
            {words.map((word, i) => (
              // Padding gives ascenders and descenders room inside the mask; the margins cancel it out.
              <span
                key={`${word}-${i}`}
                className="-mb-[0.14em] -mt-[0.16em] block overflow-hidden pb-[0.22em] pt-[0.16em]"
              >
                <motion.span
                  className="block"
                  initial={{ y: reduce ? 0 : "125%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: reduce ? 0 : 1.15,
                    delay: reduce ? 0 : 0.35 + i * 0.12,
                    ease: EASE,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.85, ease: EASE }}
            className="mt-5 short:mt-2 font-display text-[clamp(1.35rem,2.4vw,2.25rem)] italic leading-tight text-muted"
          >
            &mdash; {profile.role}
          </motion.p>
        </div>
      </div>

      <div className="mx-auto mt-16 short:mt-6 grid w-full max-w-[88rem] gap-y-4 md:mt-20 md:short:mt-6 md:grid-cols-[8.5rem_1fr] lg:grid-cols-[15rem_1fr]">
        <motion.p {...fade(1.05)} className="label-mono font-medium">
          Synopsis
        </motion.p>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Synopsis startDelay={reduce ? 0 : 1250} />
          <motion.p {...fade(1.6)} className="hidden shrink-0 font-mono text-xs text-muted lg:pointer-fine:block">
            Press <kbd className="border border-rule px-1.5 py-0.5 text-paper">j</kbd>{" "}
            <kbd className="border border-rule px-1.5 py-0.5 text-paper">k</kbd> to move between sections
          </motion.p>
        </div>
      </div>
    </section>
  );
}
