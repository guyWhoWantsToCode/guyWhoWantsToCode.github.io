import { useEffect, useRef, useState } from "react";
import type { Shot } from "../content/profile";
import { setScrollPaused } from "../lib/scroll";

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
  const step = (by: number) => setIndex((i) => (i + by + shots.length) % shots.length);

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
      <img
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        className="mx-auto h-auto max-h-[calc(100dvh-8rem)] w-auto max-w-[calc(100vw-2rem)] border border-rule md:max-w-[calc(100vw-6rem)]"
      />
      <div className="mx-auto mt-4 flex w-[calc(100vw-2rem)] max-w-[60rem] items-start justify-between gap-6 font-mono text-xs">
        <p aria-live="polite" className="py-2 text-muted">
          {index + 1}/{shots.length} &nbsp;{shot.caption}
        </p>
        <div className="flex shrink-0 gap-5">
          <button type="button" onClick={() => step(-1)} className="cursor-pointer py-2 hover:text-accent">
            prev
          </button>
          <button type="button" onClick={() => step(1)} className="cursor-pointer py-2 hover:text-accent">
            next
          </button>
          <button type="button" onClick={onClose} className="cursor-pointer py-2 hover:text-accent">
            close
          </button>
        </div>
      </div>
    </dialog>
  );
}
