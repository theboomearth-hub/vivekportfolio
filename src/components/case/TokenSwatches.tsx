/**
 * Colour tokens and contrast pairs for a case study's design-system section.
 * Ratios are worked out here from the hex values (WCAG 2.x relative luminance), so they can't drift from the tokens.
 */

function channel(c: number) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

export function contrast(fg: string, bg: string) {
  const [a, b] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

function rating(r: number) {
  return r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA large text" : "Below AA";
}

export function Swatches({ colours }: { colours: { name: string; hex: string; role?: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
      {colours.map((c) => (
        <li key={c.name} className="grid gap-1.5 text-caption">
          <span aria-hidden="true" className="block h-14 w-full rounded-lg ring-1 ring-border ring-inset" style={{ background: c.hex }} />
          <span className="text-compact text-foreground">{c.name}</span>
          <span className="font-mono text-xs text-muted">{c.hex}</span>
          {c.role && <span className="text-muted">{c.role}</span>}
        </li>
      ))}
    </ul>
  );
}

export function ContrastPairs({ pairs }: { pairs: { fg: string; bg: string; label: string }[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {pairs.map((p) => {
        const r = contrast(p.fg, p.bg);
        return (
          <li key={p.label} className="flex items-center gap-4 rounded-xl p-3 ring-1 ring-border ring-inset">
            <span aria-hidden="true" className="grid h-12 w-16 shrink-0 place-items-center rounded-lg text-lg font-medium ring-1 ring-border ring-inset" style={{ background: p.bg, color: p.fg }}>
              Aa
            </span>
            <span className="grid min-w-0">
              <span className="text-compact">{p.label}</span>
              <span className="font-mono text-xs text-muted">
                {r.toFixed(1)}:1 · {rating(r)}
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
