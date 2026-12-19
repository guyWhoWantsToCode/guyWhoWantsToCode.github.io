import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "../lib/scroll";

type Part = { text: string; className: string };

const LINE: Part[] = [
  { text: "while", className: "text-dim italic" },
  { text: " (", className: "text-dim" },
  { text: "true", className: "text-dim" },
  { text: ") { ", className: "text-dim" },
  { text: "learn", className: "text-paper" },
  { text: "(); ", className: "text-dim" },
  { text: "build", className: "text-paper" },
  { text: "(); ", className: "text-dim" },
  { text: "break", className: "text-paper" },
  { text: "(); ", className: "text-dim" },
  { text: "fix", className: "text-paper" },
  { text: "(); ", className: "text-dim" },
  { text: "ship", className: "text-accent" },
  { text: "(); }", className: "text-dim" },
];

/** A full-bleed line of code that drifts sideways, scrubbed to scroll position. */
export function CodeBand() {
  const band = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !track.current || !band.current) return;
      gsap.fromTo(
        track.current,
        { x: () => window.innerWidth * 0.15 },
        {
          x: () => -(track.current!.scrollWidth - window.innerWidth * 0.85),
          ease: "none",
          scrollTrigger: {
            trigger: band.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );
    },
    { scope: band },
  );

  return (
    <div ref={band} aria-hidden="true" className="overflow-hidden border-t border-rule py-14 md:py-20">
      <p
        ref={track}
        className="w-max whitespace-nowrap font-mono text-[clamp(2.5rem,8vw,7.5rem)] leading-none tracking-[-0.04em] max-md:pl-5 motion-reduce:pl-10"
      >
        {LINE.map((part, i) => (
          <span key={i} className={part.className}>
            {part.text}
          </span>
        ))}
      </p>
    </div>
  );
}
