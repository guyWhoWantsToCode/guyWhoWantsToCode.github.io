import { useEffect } from "react";
import { CodeBand } from "./components/CodeBand";
import { Description } from "./components/Description";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { History } from "./components/History";
import { Projects } from "./components/Projects";
import { SeeAlso } from "./components/SeeAlso";
import { StatusBar } from "./components/StatusBar";
import { Toolkit } from "./components/Toolkit";
import { sectionElements } from "./lib/sections";
import { ScrollTrigger, scrollToElement, startSmoothScroll } from "./lib/scroll";

/** j / k jump to the next / previous section, like moving through a man page. */
function useSectionKeys() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true'], dialog")) return;
      if (e.key !== "j" && e.key !== "k") return;

      const y = window.scrollY + 2;
      const sections = sectionElements();
      const next =
        e.key === "j"
          ? sections.find((el) => el.offsetTop > y)
          : [...sections].reverse().find((el) => el.offsetTop < y - 4);
      if (next) {
        e.preventDefault();
        scrollToElement(next);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}

export default function App() {
  useEffect(() => {
    const stop = startSmoothScroll();
    // Web fonts change line lengths; re-measure triggers once they land.
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
    return stop;
  }, []);

  useSectionKeys();

  return (
    <>
      <a
        href="#description"
        className="label-mono sr-only z-[60] bg-paper px-3 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <main className="pb-8">
        <Hero />
        <Description />
        <CodeBand />
        <Projects />
        <Toolkit />
        <History />
        <SeeAlso />
        <Footer />
      </main>
      <StatusBar />
    </>
  );
}
