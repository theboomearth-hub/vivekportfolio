"use client";

import { useState } from "react";
import Screen, { PHONE_GRID, WIDE_GRID } from "@/components/case/ott/Screen";
import type { Chapter, Platform } from "@/lib/work/ott-platform";

const RATIO: Record<Platform, number> = { phone: 16 / 9, web: 0.75, tv: 9 / 16 };
const NONE: Record<Platform, string> = {
  phone: "No phone screen for this step in the file.",
  web: "No website screen for this step in the file.",
  tv: "No Apple TV screen for this step in the file.",
};

/**
 * ShemarooMe chapter by chapter, with one switch that changes every chapter's screens between the phone, the website
 * and Apple TV. Only the chosen platform's images are mounted. The chapter text sits beside its screens only when the
 * column is wide (64rem); otherwise it sits above them, so the screens keep the full width.
 */
export default function PlatformJourney({ chapters, platforms }: { chapters: Chapter[]; platforms: { id: Platform; label: string; size: string }[] }) {
  const [platform, setPlatform] = useState<Platform>("phone");
  const current = platforms.find((p) => p.id === platform)!;

  return (
    <div className="@container">
      <div className="sticky top-[var(--topbar-h)] z-20 -mx-4 border-b border-border bg-background/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/85 sm:mx-0 sm:px-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p id="platform-switch-label" className="text-caption text-muted">
            Show screens for
          </p>
          <div role="group" aria-labelledby="platform-switch-label" className="flex flex-wrap gap-1 rounded-lg bg-surface p-1 ring-1 ring-border ring-inset">
            {platforms.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={p.id === platform}
                onClick={() => setPlatform(p.id)}
                className={`min-h-9 rounded-md px-3 text-sm transition-colors ${
                  p.id === platform ? "bg-background font-medium text-foreground shadow-[0_0_0_1px_var(--color-border)]" : "text-muted hover:text-foreground"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-mono text-xs text-muted" aria-live="polite">
            {current.label} · {current.size}
          </p>
        </div>
      </div>

      <ol className="mt-14 grid gap-20 md:gap-24">
        {chapters.map((ch) => {
          const shots = ch.screens[platform];
          return (
            <li key={ch.n} className="grid gap-6 @5xl:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] @5xl:gap-14">
              <div className="grid gap-x-10 @2xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] @5xl:sticky @5xl:top-[calc(var(--topbar-h)+5rem)] @5xl:block @5xl:self-start">
                <div>
                  <p className="font-mono text-xs tracking-[0.06em] text-accent">
                    {ch.n} · {shots.length} {shots.length === 1 ? "screen" : "screens"}
                  </p>
                  <h3 className="mt-3">{ch.title}</h3>
                  <p className="mt-4 max-w-[46ch] leading-relaxed text-muted">{ch.body}</p>
                </div>
                <p className="mt-5 max-w-[46ch] self-start border-l-2 border-accent pl-3 text-compact leading-relaxed @2xl:mt-9 @5xl:mt-5">{ch.decision}</p>
              </div>
              <div className="rounded-3xl bg-background p-4 ring-1 ring-border ring-inset sm:p-6">
                {shots.length === 0 ? (
                  <p className="text-compact text-muted">{NONE[platform]}</p>
                ) : platform === "phone" ? (
                  <ul className={`grid items-start gap-4 ${PHONE_GRID}`}>
                    {shots.map((s) => {
                      const wide = s.image.width > s.image.height;
                      return (
                        <li key={s.image.src} className={wide ? "col-span-2" : undefined}>
                          <Screen screen={s} ratio={wide ? 9 / 16 : RATIO.phone} rounded={wide ? "rounded-[14px]" : "rounded-[20px]"} sizes={wide ? "(min-width: 1024px) 400px, 90vw" : "(min-width: 1024px) 200px, 45vw"} />
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <ul className={`grid items-start gap-4 ${shots.length > 1 ? WIDE_GRID : ""}`}>
                    {shots.map((s) => (
                      <li key={s.image.src}>
                        <Screen screen={s} ratio={RATIO[platform]} rounded="rounded-xl" sizes={shots.length > 1 ? "(min-width: 1024px) 400px, 100vw" : "(min-width: 1024px) 760px, 100vw"} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
