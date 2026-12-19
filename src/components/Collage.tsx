import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import type { Shot } from "../content/profile";
import { setScrollPaused } from "../lib/scroll";

/** Smaller copies made by scripts/images.mjs. */
const VARIANTS = [480, 960];

function srcSet(shot: Shot): string {
  const small = VARIANTS.filter((w) => w < shot.width).map((w) => `${shot.src.replace(".webp", `-${w}w.webp`)} ${w}w`);
  return [...small, `${shot.src} ${shot.width}w`].join(", ");
}

/** How wide an image is drawn, given its share of the row, so the browser can pick a size. */
const sizes = (share: number) =>
  `(min-width: 1536px) ${Math.round(share * 1130)}px, (min-width: 768px) ${Math.round(share * 78)}vw, ${Math.round(share * 92)}vw`;

const ratio = (shot: Shot) => shot.width / shot.height;

/**
 * Justified rows: each image grows in proportion to its own aspect ratio, so every
 * image in a row ends up the same height and the outer edges stay flush, uncropped.
 */
export function Collage({ rows, title }: { rows: Shot[][]; title: string }) {
  const shots = rows.flat();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="mt-8 flex flex-col gap-2 md:mt-10 md:gap-3">
      {rows.map((row) => (
        <div key={row.map((shot) => shot.src).join()} className="flex gap-2 md:gap-3">
          {row.map((shot) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setOpen(shots.indexOf(shot))}
              aria-label={`Enlarge: ${shot.caption}`}
              style={{ flex: `${ratio(shot)} 1 0%` }}
              className="group/shot relative min-w-0 cursor-zoom-in overflow-hidden"
            >
              <img
                src={shot.src}
                srcSet={srcSet(shot)}
                sizes={sizes(ratio(shot) / row.reduce((sum, s) => sum + ratio(s), 0))}
                width={shot.width}
                height={shot.height}
                alt={shot.alt}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
              {/* Drawn over the image so the border never changes its proportions. */}
              <span
                aria-hidden="true"
                className="absolute inset-0 border border-rule transition-colors duration-500 group-hover/shot:border-muted"
              />
            </button>
          ))}
        </div>
      ))}
      {open !== null && <Viewer shots={shots} start={open} title={title} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Viewer({ shots, start, title, onClose }: { shots: Shot[]; start: number; title: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const shot = shots[index];
  const step = (by: number) => {
    setZoomed(false);
    setIndex((i) => (i + by + shots.length) % shots.length);
  };

  // Touch screens: swipe between images, tap to zoom in on a spot, drag to look around.
  const frame = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    const pinching = e.touches.length > 1 || (window.visualViewport?.scale ?? 1) > 1.05;
    touch.current = t && !pinching && !zoomed ? { x: t.clientX, y: t.clientY } : null;
  };
  const onTouchEnd = (e: TouchEvent) => {
    const from = touch.current;
    const t = e.changedTouches[0];
    touch.current = null;
    if (!from || !t) return;
    const dx = t.clientX - from.x;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(t.clientY - from.y) * 1.5) step(dx < 0 ? 1 : -1);
  };
  const toggleZoom = (e: MouseEvent<HTMLImageElement>) => {
    if (!window.matchMedia("(pointer: coarse)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const at = { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height };
    setZoomed(!zoomed);
    if (zoomed) return;
    requestAnimationFrame(() => {
      const f = frame.current;
      f?.scrollTo(at.x * f.scrollWidth - f.clientWidth / 2, at.y * f.scrollHeight - f.clientHeight / 2);
    });
  };

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    setScrollPaused(true);
    return () => {
      dialog?.close();
      setScrollPaused(false);
      opener?.focus({ preventScroll: true });
    };
  }, []);

  if (!shot) return null;

  return (
    <dialog
      ref={ref}
      aria-label={`${title} screenshots`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-auto max-h-none max-w-none bg-transparent text-paper backdrop:bg-ink/95"
    >
      <div
        ref={frame}
        data-lenis-prevent
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={`mx-auto w-fit max-w-[calc(100vw-1rem)] overscroll-contain border border-rule md:max-w-[calc(100vw-6rem)] ${
          zoomed ? "h-[calc(100dvh-8rem)] overflow-auto short:h-[calc(100dvh-5rem)]" : // Sideways swipes belong to the viewer, not the browser's back gesture.
              "touch-pan-y touch-pinch-zoom overflow-hidden"
        }`}
      >
        <img
          src={shot.src}
          width={shot.width}
          height={shot.height}
          alt={shot.alt}
          onClick={toggleZoom}
          style={zoomed ? { width: `max(220vw, ${(ratio(shot) * 100).toFixed(0)}dvh)` } : undefined}
          className={
            zoomed
              ? "h-auto max-w-none"
              : "h-auto max-h-[calc(100dvh-8rem)] w-auto max-w-full short:max-h-[calc(100dvh-5rem)]"
          }
        />
      </div>
      <div className="mx-auto mt-2 flex w-[calc(100vw-2rem)] max-w-[60rem] items-start justify-between gap-6 font-mono text-xs">
        <p aria-live="polite" className="py-3.5 text-muted">
          {index + 1}/{shots.length} &nbsp;{shot.caption}
        </p>
        <div className="-mr-3 flex shrink-0">
          <button type="button" onClick={() => step(-1)} className="min-h-11 cursor-pointer px-3 hover:text-accent active:text-accent">
            prev
          </button>
          <button type="button" onClick={() => step(1)} className="min-h-11 cursor-pointer px-3 hover:text-accent active:text-accent">
            next
          </button>
          <button type="button" onClick={onClose} className="min-h-11 cursor-pointer px-3 hover:text-accent active:text-accent">
            close
          </button>
        </div>
      </div>
    </dialog>
  );
}
