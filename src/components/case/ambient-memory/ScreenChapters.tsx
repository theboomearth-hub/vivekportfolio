"use client";

import { useState } from "react";
import { ShowMore, Shot } from "@/components/case/CaseParts";
import type { Theme, ThemeChapter } from "@/lib/work/ambient-memory";

const OPTIONS: { theme: Theme; label: string }[] = [
  { theme: "light", label: "Light" },
  { theme: "dark", label: "Dark" },
  { theme: "rtl", label: "Arabic" },
];

/**
 * The Ambient Memory screens, chapter by chapter, with one switch that changes every chapter between the light theme,
 * the dark theme and the Arabic (right-to-left) set. Light and dark come from one set of variables, so the switch is
 * the proof. Each chapter shows its screens and the decision behind them; the longer story of the chapter is one
 * click away. In Arabic the grid itself runs right to left. Only the chosen set's images are mounted.
 */
export default function ScreenChapters({ chapters }: { chapters: ThemeChapter[] }) {
  const [theme, setTheme] = useState<Theme>("light");
  const total = chapters.reduce((n, c) => n + c.screens[theme].length, 0);

  return (
    <div>
      <div className="sticky top-[72px] z-20 -mx-4 border-b border-border bg-background/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/85 sm:mx-0 sm:px-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p id="screen-switch-label" className="text-caption text-muted">Show the screens in</p>
          <div role="group" aria-labelledby="screen-switch-label" className="flex gap-1 rounded-lg bg-surface p-1 ring-1 ring-border ring-inset">
            {OPTIONS.map(({ theme: t, label }) => (
              <button
                key={t}
                type="button"
                aria-pressed={t === theme}
                onClick={() => setTheme(t)}
                className={`inline-flex min-h-9 items-center gap-2 rounded-md px-3 text-sm transition-colors ${t === theme ? "bg-background font-medium text-foreground shadow-[0_0_0_1px_var(--color-border)]" : "text-muted hover:text-foreground"}`}
              >
                {t === "rtl" ? (
                  <span aria-hidden="true" lang="ar" className="grid h-4 w-4 place-items-center rounded-full bg-[#F5F2EA] text-xs leading-none text-[#15161A] ring-1 ring-border-strong">ع</span>
                ) : (
                  <span aria-hidden="true" className="h-3 w-3 rounded-full ring-1 ring-border-strong" style={{ background: t === "light" ? "#F5F2EA" : "#0D0E12" }} />
                )}
                {label}
              </button>
            ))}
          </div>
          <p className="font-mono text-xs text-muted" aria-live="polite">{total} screens · {theme === "rtl" ? "Arabic, right to left" : "390 × 844 · one token set"}</p>
        </div>
      </div>

      <ol className="mt-14 grid gap-20 md:gap-24">
        {chapters.map((ch) => {
          const shots = ch.screens[theme];
          return (
            <li key={ch.n} className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
              <div className="lg:sticky lg:top-[150px] lg:self-start">
                <p className="font-mono text-xs tracking-[0.06em] text-accent">{ch.n} · {shots.length} {shots.length === 1 ? "screen" : "screens"}</p>
                <h3 className="mt-3">{ch.title}</h3>
                <p className="mt-4 max-w-[46ch] border-l-2 border-accent pl-3 leading-relaxed">{ch.decision}</p>
                <ShowMore label="Show the story" className="mt-5 max-w-[46ch]">
                  <p className="text-compact leading-relaxed text-muted">{ch.body}</p>
                </ShowMore>
              </div>
              <div className={`rounded-3xl p-4 ring-1 ring-inset sm:p-6 lg:p-8 ${theme === "dark" ? "bg-[#1B1E25] ring-[#2A2E38]" : "bg-background ring-border"}`}>
                <ul dir={theme === "rtl" ? "rtl" : undefined} className="grid grid-cols-2 items-start gap-5 sm:grid-cols-3">
                  {shots.map((s) => (
                    <li key={s.src} dir="ltr" className={theme === "dark" ? "[&_figcaption]:text-[#B9B6AD]" : ""}>
                      <Shot image={s} rounded="rounded-[22px]" sizes="(min-width: 1024px) 240px, (min-width: 640px) 30vw, 45vw" caption={`${s.code} · ${s.label}`} />
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
