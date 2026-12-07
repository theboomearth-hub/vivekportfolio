import { snapshot } from "@/lib/work/snapshots";

/**
 * The 30-second version under a case study's title: role, company and years as chips, then up to three numbers.
 * Data in src/lib/work/snapshots.ts. Pair it with the snapshot's one-sentence `summary` as the page's lead.
 */
export function SnapshotFacts({ slug, tone = "light", className = "" }: { slug: string; tone?: "light" | "dark"; className?: string }) {
  const s = snapshot(slug);
  if (!s) return null;
  const dark = tone === "dark";
  const chips = [s.role, s.where, s.when].filter((c): c is string => Boolean(c));
  const chip = dark ? "bg-white/8 text-white/85 ring-white/15" : "bg-surface text-foreground/80 ring-border";
  const tile = dark ? "bg-white/5 ring-white/12" : "bg-surface ring-border";
  return (
    <div className={className}>
      <ul aria-label="At a glance" className="flex flex-wrap gap-2">
        {chips.map((c) => (
          <li key={c} className={`rounded-full px-3 py-1.5 text-caption ring-1 ring-inset ${chip}`}>
            {c}
          </li>
        ))}
      </ul>
      {s.numbers && s.numbers.length > 0 && (
        <ul className={`mt-6 grid gap-2 sm:gap-3 ${s.numbers.length === 1 ? "max-w-xs" : s.numbers.length === 2 ? "grid-cols-2 sm:max-w-lg" : "grid-cols-3"}`}>
          {s.numbers.map((n) => (
            <li key={n.label} className={`min-w-0 rounded-2xl p-3 ring-1 ring-inset sm:p-4 ${tile}`}>
              <p className="text-title font-medium leading-none tabular-nums">{n.value}</p>
              <p className={`mt-2 text-caption leading-snug hyphens-auto ${dark ? "text-white/70" : "text-muted"}`}>{n.label}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
