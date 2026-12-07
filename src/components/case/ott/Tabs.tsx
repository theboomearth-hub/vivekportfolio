"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/**
 * Tabs for a few large panels (flow diagrams, concept screens). Arrow keys, Home and End move between tabs, as the
 * ARIA tabs pattern expects. Panels are server-rendered and passed in; the inactive ones are hidden, not unmounted.
 */
export default function Tabs({
  label,
  tabs,
  tone = "light",
}: {
  label: string;
  tabs: { id: string; label: string; content: ReactNode }[];
  tone?: "light" | "dark";
}) {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const dark = tone === "dark";

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = tabs.length - 1;
    const next = e.key === "ArrowRight" ? (active === last ? 0 : active + 1) : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={label} className={`flex flex-wrap gap-1 rounded-lg p-1 ring-1 ring-inset ${dark ? "bg-white/5 ring-white/12" : "bg-surface ring-border"} w-fit max-w-full`}>
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`${base}-tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${base}-panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKey}
              className={`min-h-9 rounded-md px-3 text-sm transition-colors ${
                on
                  ? dark
                    ? "bg-white font-medium text-[#0C0A0F]"
                    : "bg-background font-medium text-foreground shadow-[0_0_0_1px_var(--color-border)]"
                  : dark
                    ? "text-white/75 hover:text-white"
                    : "text-muted hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {tabs.map((t, i) => (
        <div key={t.id} id={`${base}-panel-${t.id}`} role="tabpanel" aria-labelledby={`${base}-tab-${t.id}`} hidden={i !== active} tabIndex={0} className="mt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
          {t.content}
        </div>
      ))}
    </div>
  );
}
