import type { ReactNode } from "react";
import type { SectionId } from "../lib/sections";

interface ManSectionProps {
  id: SectionId;
  label: string;
  children: ReactNode;
}

/** Shared man-page layout: a sticky heading in the left gutter, body indented beside it. */
export function ManSection({ id, label, children }: ManSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-rule px-5 md:px-10">
      <div className="mx-auto grid max-w-[88rem] gap-y-10 py-24 md:grid-cols-[11rem_1fr] md:py-36 lg:grid-cols-[15rem_1fr]">
        <h2
          id={`${id}-heading`}
          className="label-mono self-start font-medium text-paper md:sticky md:top-12"
        >
          {label}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
