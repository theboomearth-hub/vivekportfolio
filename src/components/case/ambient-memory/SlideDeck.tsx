"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * A row of slides that scrolls sideways: swipe, scroll, use the arrow buttons or pick a slide by name.
 * Every slide is in the page (no slide is rendered on demand), so it reads in order without script and prints.
 * Horizontal gestures are left to the browser (data-lenis-prevent-horizontal); vertical ones still scroll the page.
 */
export default function SlideDeck({ slides, label }: { slides: { name: string; content: ReactNode }[]; label: string }) {
  const track = useRef<HTMLOListElement>(null);
  const [at, setAt] = useState(0);

  // The slide most in view is the current one.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setAt(Number((e.target as HTMLElement).dataset.slide));
      },
      { root: el, threshold: 0.6 },
    );
    for (const li of Array.from(el.children)) io.observe(li);
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    const el = track.current;
    const li = el?.children[Math.max(0, Math.min(slides.length - 1, i))] as HTMLElement | undefined;
    if (!el || !li) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: li.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ol
        ref={track}
        tabIndex={0}
        aria-label={`${label}: scrolls sideways`}
        data-lenis-prevent-horizontal
        className="relative -mx-4 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto overscroll-x-contain px-4 pb-3 [scrollbar-width:thin] sm:mx-0 sm:items-stretch sm:px-0"
      >
        {slides.map((s, i) => (
          <li
            key={s.name}
            data-slide={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${s.name}`}
            className="flex w-[88%] shrink-0 snap-start flex-col sm:w-[86%]"
          >
            {s.content}
          </li>
        ))}
      </ol>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <ul className="flex flex-wrap gap-1.5" aria-label="Go to a slide">
          {slides.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={at === i ? "true" : undefined}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-caption ring-1 ring-inset transition-colors ${
                  at === i ? "bg-foreground text-background ring-foreground" : "bg-background text-muted ring-border hover:text-foreground"
                }`}
              >
                <span className="font-mono text-xs">{i + 1}</span>
                {s.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <p className="font-mono text-xs text-muted tabular-nums" aria-live="polite">
            {at + 1} / {slides.length}
          </p>
          <button
            type="button"
            onClick={() => go(at - 1)}
            disabled={at === 0}
            aria-label="Previous slide"
            className="grid h-11 w-11 place-items-center rounded-full bg-background ring-1 ring-border ring-inset transition-colors hover:text-accent disabled:text-muted disabled:hover:text-muted"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => go(at + 1)}
            disabled={at === slides.length - 1}
            aria-label="Next slide"
            className="grid h-11 w-11 place-items-center rounded-full bg-background ring-1 ring-border ring-inset transition-colors hover:text-accent disabled:text-muted disabled:hover:text-muted"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  );
}
