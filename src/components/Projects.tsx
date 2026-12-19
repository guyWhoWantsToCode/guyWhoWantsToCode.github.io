import { motion, useReducedMotion } from "motion/react";
import { projects, type Project } from "../content/profile";
import { Collage } from "./Collage";
import { ManSection } from "./ManSection";

const ROW_GRID = "xl:grid-cols-[6.5rem_1fr_11rem_3rem]";

function ProjectRow({ project }: { project: Project }) {
  const reduce = useReducedMotion();
  const { notes = [], links = [] } = project;
  return (
    <motion.li
      id={project.slug}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-rule py-10 md:py-14"
    >
      <div className={`grid gap-y-3 xl:items-baseline xl:gap-x-6 ${ROW_GRID}`}>
        <span aria-hidden="true" className="hidden font-mono text-xs text-dim xl:block">
          {links.length > 0 ? "lrwxr-xr-x" : "drwxr-xr-x"}
        </span>
        <div>
          <h3 className="font-display text-3xl tracking-[-0.01em] md:text-4xl">{project.title}</h3>
          <p className="mt-3 max-w-[38rem] text-muted">{project.summary}</p>
          {notes.length > 0 && (
            <ul className="mt-4 font-mono text-[0.8125rem] leading-relaxed text-paper lg:text-xs">
              {notes.map((note) => (
                <li key={note} className="flex gap-2">
                  <span aria-hidden="true" className="text-accent">
                    #
                  </span>
                  {note}
                </li>
              ))}
            </ul>
          )}
          {links.length > 0 && (
            <p className="mt-2 flex flex-wrap gap-x-7 font-mono text-[0.8125rem] lg:text-xs">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link inline-flex min-h-11 items-center gap-2 active:text-accent"
                >
                  <span className="border-b border-dim transition-colors duration-300 group-hover/link:border-accent">
                    {link.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-accent transition-transform duration-500 ease-out-editorial group-hover/link:translate-x-1"
                  >
                    &rarr;
                  </span>
                </a>
              ))}
            </p>
          )}
        </div>
        <div className="flex items-baseline justify-between gap-6 font-mono text-xs text-muted xl:contents">
          <p className="leading-relaxed">{project.stack.join("\u00a0· ")}</p>
          <p className="xl:text-right">{project.year}</p>
        </div>
      </div>

      <Collage rows={project.shots} title={project.title} />
    </motion.li>
  );
}

/** FILES: the project list, printed like `ls -l` output rather than a card grid. */
export function Projects() {
  return (
    <ManSection id="files" label="Files">
      <p className="font-mono text-sm text-muted">
        <span className="text-dim">$</span> ls -l ~/projects
      </p>

      <div
        aria-hidden="true"
        className={`label-mono mt-8 hidden border-b border-rule pb-3 text-dim xl:grid xl:gap-x-6 ${ROW_GRID}`}
      >
        <span>mode</span>
        <span>name</span>
        <span>stack</span>
        <span className="text-right">year</span>
      </div>

      {projects.length > 0 ? (
        <ul className="max-xl:mt-8 max-xl:border-t max-xl:border-rule">
          {projects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </ul>
      ) : (
        <div className="pt-8">
          <p className="font-mono text-sm text-paper">total 0</p>
          <p className="mt-10 font-display text-[clamp(2rem,4vw,3.5rem)] italic leading-tight tracking-[-0.015em]">
            Nothing listed yet.
          </p>
          <p className="mt-4 max-w-[32rem] text-muted">
            Projects are being written up and will appear here as each one is documented.
          </p>
        </div>
      )}
    </ManSection>
  );
}
