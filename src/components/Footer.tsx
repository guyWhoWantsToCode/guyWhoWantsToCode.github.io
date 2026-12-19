import { profile } from "../content/profile";

const BUILD_DATE = new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });

/** The man-page footer line, plus a short colophon. */
export function Footer() {
  return (
    <footer className="border-t border-rule page-x pb-[calc(5rem+env(safe-area-inset-bottom))] pt-10">
      <div className="label-mono mx-auto grid max-w-[88rem] grid-cols-2 text-muted sm:grid-cols-3">
        <span>portfolio {profile.version}</span>
        <span className="hidden text-center sm:block">{BUILD_DATE}</span>
        <span className="text-right">{profile.handle.toUpperCase()}(1)</span>
      </div>
      <p className="mx-auto mt-10 max-w-[88rem] text-sm text-muted">
        Set in Newsreader, IBM Plex Sans and IBM Plex Mono. Built with React, TypeScript, Tailwind CSS,
        Motion and GSAP.
      </p>
    </footer>
  );
}
