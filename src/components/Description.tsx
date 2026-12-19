import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { profile } from "../content/profile";
import { gsap, prefersReducedMotion } from "../lib/scroll";
import { ManSection } from "./ManSection";

/** DESCRIPTION: the paragraph brightens word by word as it scrolls through the viewport. */
export function Description() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const paragraphs = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      for (const p of paragraphs) {
        gsap.fromTo(
          p.querySelectorAll("[data-word]"),
          { color: "#3a3a3a" },
          {
            color: "#edebe6",
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: p, start: "top 82%", end: "bottom 48%", scrub: 0.4 },
          },
        );
      }
    },
    { scope },
  );

  return (
    <ManSection id="description" label="Description">
      <div ref={scope} className="max-w-[58rem]">
        {profile.description.map((para, i) => (
          <p
            key={i}
            data-reveal
            className={
              i === 0
                ? "font-display text-[clamp(1.75rem,3.4vw,3.25rem)] font-[380] leading-[1.14] tracking-[-0.015em]"
                : "mt-10 max-w-[40rem] text-lg leading-relaxed text-muted md:text-xl"
            }
          >
            {i === 0
              ? para.split(" ").map((word, j) => (
                  <span key={j} data-word>
                    {word}{" "}
                  </span>
                ))
              : para}
          </p>
        ))}

        <dl className="mt-16 grid max-w-[40rem] grid-cols-[7rem_1fr] gap-y-3 border-t border-rule pt-6 font-mono text-sm">
          {profile.facts.map((fact) => (
            <div key={fact.key} className="contents">
              <dt className="text-muted">{fact.key}</dt>
              <dd className="text-paper">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </ManSection>
  );
}
