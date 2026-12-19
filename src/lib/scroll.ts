import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
// Phones resize the page as the address bar hides; re-measuring then makes scrolling jump.
ScrollTrigger.config({ ignoreMobileResize: true });

let lenis: Lenis | null = null;

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Starts Lenis and drives it from GSAP's ticker so ScrollTrigger stays in sync. */
export function startSmoothScroll(): () => void {
  if (prefersReducedMotion()) return () => {};

  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.9 });
  lenis.on("scroll", ScrollTrigger.update);

  const tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToElement(el: HTMLElement): void {
  if (lenis) {
    lenis.scrollTo(el, { duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
}

/** Holds the page still while a modal is open. */
export function setScrollPaused(paused: boolean): void {
  if (paused) lenis?.stop();
  else lenis?.start();
  document.documentElement.style.overflow = paused ? "hidden" : "";
}

export { gsap, ScrollTrigger };
