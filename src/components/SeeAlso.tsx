import { Fragment } from "react";
import { profile } from "../content/profile";
import { ManSection } from "./ManSection";

/** SEE ALSO: contact links, written as a man-page cross-reference list. */
export function SeeAlso() {
  const links = profile.links;
  return (
    <ManSection id="see-also" label="See also">
      <p className="font-display text-[clamp(2.25rem,6vw,5.5rem)] font-[360] leading-[1.05] tracking-[-0.03em]">
        {links.map((link, i) => {
          const label = (
            <>
              <span className="font-medium">{link.name}</span>
              <span className={link.href ? "text-muted" : undefined}>({link.section})</span>
            </>
          );
          const separator = i < links.length - 1 ? ", " : ".";
          return (
            <Fragment key={link.name}>
              <span className="whitespace-nowrap">
                {link.href ? (
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="inline-block py-1 active:text-accent bg-[linear-gradient(var(--color-accent),var(--color-accent))] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-out-editorial hover:bg-[length:100%_2px]"
                  >
                    {label}
                  </a>
                ) : (
                  <span className="text-dim" title="Link not set yet">
                    {label}
                    <sup className="ml-1 font-mono text-xs tracking-normal text-dim">unset</sup>
                  </span>
                )}
                <span className="text-dim">{separator}</span>
              </span>{" "}
            </Fragment>
          );
        })}
      </p>
    </ManSection>
  );
}
