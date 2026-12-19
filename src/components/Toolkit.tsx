import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { profile } from "../content/profile";
import { gsap, prefersReducedMotion } from "../lib/scroll";
import { ManSection } from "./ManSection";

/** DEPENDENCIES: the toolkit, grouped in columns; items rise in as each column enters. */
export function Toolkit() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      for (const column of gsap.utils.toArray<HTMLElement>("[data-column]")) {
        gsap.from(column.querySelectorAll("li"), {
          yPercent: 60,
          opacity: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: column, start: "top 85%", once: true },
        });
      }
    },
    { scope },
  );

  return (
    <ManSection id="dependencies" label="Dependencies">
      <div ref={scope} className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {profile.toolkit.map((group) => (
          // Languages fill the left column on tablets, with the two shorter groups stacked beside them.
          <div key={group.label} data-column className="sm:max-lg:first:row-span-2">
            <h3 className="font-mono text-sm text-muted">
              <span className="text-dim">// </span>
              {group.label}
            </h3>
            <ul
              className={`mt-5 border-t border-rule ${
                group.items.some((item) => item.level) ? "" : "max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-5"
              }`}
            >
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-rule py-3.5 text-[1.0625rem] sm:text-lg lg:text-xl"
                >
                  {item.name}
                  {item.level && <span className="font-mono text-xs text-muted">{item.level}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </ManSection>
  );
}
