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
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-rule page-x">
      <div className="mx-auto grid max-w-[88rem] gap-y-10 py-20 md:grid-cols-[8.5rem_1fr] md:py-28 lg:py-36 short:py-16 lg:grid-cols-[15rem_1fr]">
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
