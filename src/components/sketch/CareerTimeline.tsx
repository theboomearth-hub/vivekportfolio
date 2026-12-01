import { career } from "@/lib/career";

/**
 * Ten years as one line: each employer at the year it started, the current one marked "now".
 * Replaces the "Currently / Previously" sentences. On phones it folds into two rows of three; the compact
 * version uses short names so no word ever breaks. `detailed` adds full names and role titles (the About page).
 */
export default function CareerTimeline({ detailed = false, className = "" }: { detailed?: boolean; className?: string }) {
  return (
    <div data-lenis-prevent className={`-mx-1 overflow-x-auto px-1 pb-1 [scrollbar-width:thin] ${className}`}>
      <ol aria-label="Career, 2016 to now" className={`grid grid-cols-3 gap-y-6 sm:flex sm:gap-y-0 ${detailed ? "sm:min-w-[760px]" : "sm:min-w-[540px]"}`}>
        {career.map((c, i) => {
          const now = c.to === null;
          const last = i === career.length - 1;
          return (
            <li key={c.company} className="relative min-w-0 flex-1 pr-3">
              <div aria-hidden="true" className="flex items-center">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${now ? "bg-accent ring-4 ring-accent/15" : "bg-foreground"}`} />
                <span className={`ml-1.5 h-px flex-1 ${last ? "border-t border-dashed border-accent bg-transparent" : "bg-border-strong"}`} />
              </div>
              <p className={`mt-2.5 font-mono text-[11px] tracking-[0.04em] ${now ? "text-accent" : "text-muted"}`}>
                {c.from}
                {now ? " · now" : ""}
              </p>
              <p className={`mt-1 leading-snug [overflow-wrap:normal] ${detailed ? "text-compact" : "text-caption"} ${now ? "font-medium" : ""}`}>
                {detailed ? c.company : c.short}
              </p>
              {detailed && <p className="mt-1 text-caption leading-snug text-muted">{c.role}</p>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
