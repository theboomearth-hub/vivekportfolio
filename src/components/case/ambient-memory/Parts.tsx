/**
 * Pieces specific to the Ambient Memory case study: the positioning map, the three identity directions,
 * the token swatches and palette band, the computed contrast table, the research timeline, the evidence-strength
 * bars, the RICE chart and the test-session bar. Server components, no state.
 */
import DrawOnView from "@/components/sketch/DrawOnView";
import { contrastRows, directions, methods, positioning, rice, science, sessionScript, tokens } from "@/lib/work/ambient-memory";

const sk = (i: number) => ({ "--sk-i": i }) as React.CSSProperties;

/** Seven products on two axes. Our judgement, to validate: the dots are where we read each product, not measurements. */
export function PositioningMap() {
  const W = 560, H = 400, pad = 36;
  const px = (x: number) => pad + x * (W - pad * 2);
  const py = (y: number) => H - pad - y * (H - pad * 2);
  return (
    <figure className="m-0">
      <DrawOnView className="rounded-2xl bg-background p-4 ring-1 ring-border ring-inset sm:p-6">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Positioning map: capture scope from meetings only to the whole day across, and trust from implicit to explicit up. The opportunity sits top right, above TwinMind; Claude Meetings top left; Granola, Plaud, Otter and Fireflies in the lower half.">
          <rect x={pad} y={pad} width={W - pad * 2} height={H - pad * 2} fill="none" stroke="var(--color-border)" />
          <line x1={W / 2} y1={pad} x2={W / 2} y2={H - pad} stroke="var(--color-border)" strokeDasharray="4 4" />
          <line x1={pad} y1={H / 2} x2={W - pad} y2={H / 2} stroke="var(--color-border)" strokeDasharray="4 4" />
          <text x={pad} y={H - 12} fontSize="11" fill="var(--color-muted)" fontFamily="var(--font-mono)">MEETINGS ONLY</text>
          <text x={W - pad} y={H - 12} fontSize="11" fill="var(--color-muted)" fontFamily="var(--font-mono)" textAnchor="end">WHOLE-DAY CAPTURE</text>
          <text x={14} y={H - pad} fontSize="11" fill="var(--color-muted)" fontFamily="var(--font-mono)" transform={`rotate(-90 14 ${H - pad})`}>IMPLICIT TRUST → EXPLICIT, CONTROLLABLE</text>
          {positioning.map((p, i) => (
            <g key={p.name} className="sk-fade" style={sk(i)}>
              <circle cx={px(p.x)} cy={py(p.y)} r={p.kind === "gap" ? 9 : 7} fill={p.kind === "gap" ? "var(--color-background)" : p.kind === "us" ? "var(--color-foreground)" : "var(--color-muted)"} stroke={p.kind === "gap" ? "var(--color-accent)" : "none"} strokeWidth={3} />
              <text x={px(p.x) + (p.x > 0.7 ? -14 : 14)} y={py(p.y) + 4} fontSize="13" fill="var(--color-foreground)" textAnchor={p.x > 0.7 ? "end" : "start"} fontWeight={p.kind === "gap" ? 600 : 400}>{p.name}</text>
            </g>
          ))}
        </svg>
      </DrawOnView>
      <figcaption className="mt-3 text-caption text-muted">Positioning map, our judgement, to validate. Vertical axis: how visible and controllable trust is, from implicit (bottom) to explicit (top).</figcaption>
    </figure>
  );
}

/** The three identity directions as small cards in their own colours, with the chosen one ringed. `compact` leaves out the idea, signature and risk (shown in a table elsewhere). */
export function DirectionCards({ compact = false }: { compact?: boolean }) {
  return (
    <DrawOnView className="grid gap-4 md:grid-cols-3 [&>*]:min-w-0">
      {directions.map((d, i) => (
        <article key={d.id} className={`sk-fade flex flex-col gap-4 rounded-2xl bg-background p-5 ring-1 ring-inset ${d.chosen ? "ring-accent" : "ring-border"}`} style={sk(i)}>
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted">{d.id} · {d.name}</p>
            {d.chosen && <span className="rounded-full bg-accent-light/60 px-2 py-0.5 font-mono text-xs uppercase tracking-[0.06em] text-foreground">Chosen as base</span>}
          </div>
          <div className="rounded-xl p-5" style={{ background: d.bg, color: d.fg }} aria-hidden="true">
            <div className="flex items-start justify-between gap-3">
              <div className="flex gap-2">{d.dots.map((c) => <span key={c} className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10" style={{ background: c }} />)}</div>
              <Signature id={d.id} fg={d.fg} accent={d.action} />
            </div>
            <p className="mt-6 text-[1.35rem] font-medium leading-tight tracking-[-0.02em]">{d.sample}</p>
            <div className="mt-5 flex gap-2">
              <span className="rounded-full px-3.5 py-1.5 text-sm font-medium" style={{ background: d.action, color: d.actionText }}>Start capture</span>
              <span className="rounded-full px-3.5 py-1.5 text-sm ring-1 ring-inset" style={{ color: d.fg, borderColor: d.fg, boxShadow: `inset 0 0 0 1px ${d.fg}55` }}>Prep</span>
            </div>
          </div>
          {!compact && (
            <>
              <p className="text-compact text-muted">{d.idea}</p>
              <dl className="grid gap-2 text-compact">
                <div><dt className="text-caption text-muted">Signature interaction</dt><dd>{d.signature}</dd></div>
                <div><dt className="text-caption text-muted">Main risk</dt><dd>{d.risk}</dd></div>
              </dl>
            </>
          )}
        </article>
      ))}
    </DrawOnView>
  );
}

/**
 * Each direction's signature interaction as a small drawing: A, a waveform that resolves into a line of text;
 * B, layers of the day where depth means recency; C, a ring that closes into a recording dot.
 */
function Signature({ id, fg, accent }: { id: string; fg: string; accent: string }) {
  const line = { fill: "none", stroke: fg, strokeWidth: 2.5, strokeLinecap: "round" as const };
  return (
    <svg viewBox="0 0 96 48" className="h-12 w-24 shrink-0">
      {id === "A" && (
        <>
          {[10, 22, 34, 18, 28, 12, 6].map((h, k) => <line key={k} x1={6 + k * 6} y1={24 - h / 2} x2={6 + k * 6} y2={24 + h / 2} {...line} />)}
          <line x1={54} y1={24} x2={90} y2={24} {...line} stroke={accent} strokeWidth={3} />
        </>
      )}
      {id === "B" && [30, 19, 8].map((y, k) => <polygon key={y} points={`22,${y} 92,${y} 74,${y + 12} 4,${y + 12}`} fill={k === 2 ? accent : "none"} stroke={k === 2 ? accent : fg} strokeWidth={2} strokeLinejoin="round" />)}
      {id === "C" && (
        <>
          <path d="M42 24a14 14 0 1 1-5-10.7" {...line} />
          <circle cx={74} cy={24} r={9} fill={accent} />
        </>
      )}
    </svg>
  );
}

/** Every colour token with its light and dark value. */
export function TokenSwatches() {
  return (
    <DrawOnView className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
      {tokens.map((t, i) => (
        <div key={t.name} className="sk-fade grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 rounded-xl bg-background px-3 py-2 ring-1 ring-border ring-inset" style={sk(Math.min(i, 10))}>
          <p className="truncate font-mono text-xs">{t.name}</p>
          {(["light", "dark"] as const).map((m) => (
            <p key={m} className="flex items-center gap-1.5 font-mono text-xs text-muted" title={`${m}: ${t[m]}`}>
              <span aria-hidden="true" className="h-5 w-5 rounded-md ring-1 ring-border-strong" style={{ background: t[m] }} />
              <span className="sr-only">{m} </span>{t[m].replace("#", "")}
            </p>
          ))}
        </div>
      ))}
    </DrawOnView>
  );
}

/** Contrast of each text pair in both modes, computed from the token values above with the WCAG formula. */
export function ContrastTable() {
  const cell = (c: { fg: string; bg: string; ratio: number }, need: number) => {
    const pass = c.ratio >= need;
    return (
      <td className="py-2.5 pr-4 align-top">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="inline-flex h-7 w-10 items-center justify-center rounded-md text-xs font-medium ring-1 ring-border-strong" style={{ background: c.bg, color: c.fg }}>
            {/* Icon-only pairs (the 3:1 rule) show an icon, text pairs show text: each sample matches what the pair is for. */}
            {need < 4.5 ? (
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor"><circle cx="8" cy="8" r="6" /></svg>
            ) : (
              "Aa"
            )}
          </span>
          <span className="font-mono text-sm tabular-nums">{c.ratio.toFixed(1)}:1</span>
          <span className={`rounded-full px-2 py-0.5 font-mono text-xs uppercase tracking-[0.06em] ${pass ? "bg-accent-light/60 text-foreground" : "bg-foreground text-background"}`}>{pass ? "Pass" : "Fail"}</span>
        </span>
      </td>
    );
  };
  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0" tabIndex={0} role="region" aria-label="Measured contrast, both modes, scrolls sideways">
      <table className="w-full min-w-[640px] border-collapse text-left text-compact">
        <caption className="sr-only">Contrast ratios for each text pair, light and dark, computed from the tokens</caption>
        <thead>
          <tr className="border-b border-border-strong">
            {["Pair", "Need", "Light", "Dark"].map((h) => <th key={h} scope="col" className="py-3 pr-4 text-caption font-normal text-muted">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {contrastRows.map((r) => (
            <tr key={r.pair} className="border-b border-border last:border-0">
              <th scope="row" className="py-2.5 pr-4 align-top font-medium">{r.pair}</th>
              <td className="py-2.5 pr-4 align-top font-mono text-sm tabular-nums text-muted">{r.need.toFixed(1)}:1</td>
              {cell(r.light, r.need)}
              {cell(r.dark, r.need)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The ratios in the contrast table as dots on a log scale, light row above dark, against the 3:1 and 4.5:1 minimums. A ring marks the icon-only pair. */
export function ContrastScale() {
  const W = 880, left = 64, right = 24;
  const x = (r: number) => left + (Math.log(r) / Math.log(21)) * (W - left - right);
  const rows = [["light", 44], ["dark", 84]] as const;
  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${W} 124`} className="h-auto w-full" role="img" aria-label="Dot plot of the contrast ratios in the table above, light and dark, on a log scale, against the 3:1 and 4.5:1 minimums.">
        {[3, 4.5].map((t) => (
          <g key={t}>
            <line x1={x(t)} y1={22} x2={x(t)} y2={102} stroke={t === 3 ? "var(--color-muted)" : "var(--color-foreground)"} strokeWidth={1.5} strokeDasharray={t === 3 ? "4 4" : undefined} />
            <text x={x(t)} y={14} textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fill="var(--color-muted)">{t}:1</text>
          </g>
        ))}
        {rows.map(([mode, y]) => (
          <g key={mode}>
            <line x1={x(1)} y1={y} x2={x(21)} y2={y} stroke="var(--color-border)" />
            <text x={0} y={y + 4} fontSize="11" fontFamily="var(--font-mono)" fill="var(--color-muted)">{mode.toUpperCase()}</text>
            {contrastRows.map((r) => {
              const icon = r.need < 4.5;
              return <circle key={r.pair} cx={x(r[mode].ratio)} cy={y} r={6} fill={icon ? "var(--color-background)" : "var(--color-foreground)"} fillOpacity={icon ? 1 : 0.55} stroke="var(--color-foreground)" strokeWidth={icon ? 2 : 0} />;
            })}
          </g>
        ))}
        {[1, 21].map((t) => <text key={t} x={x(t)} y={120} textAnchor={t === 1 ? "start" : "end"} fontSize="11" fontFamily="var(--font-mono)" fill="var(--color-muted)">{t}:1</text>)}
      </svg>
      <figcaption className="mt-2 text-caption text-muted">Log scale. The ring is the icon-only pair.</figcaption>
    </figure>
  );
}

/** Five methods over six weeks, as bars. */
export function MethodTimeline() {
  return (
    <DrawOnView>
      <div className="hidden grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)_minmax(0,2fr)] gap-4 pb-2 md:grid" aria-hidden="true">
        {["Method", "Sample", "Weeks 1 to 6"].map((h) => <p key={h} className="font-mono text-xs uppercase tracking-[0.06em] text-muted">{h}</p>)}
      </div>
      <ol className="grid gap-2">
        {methods.map((m, i) => (
          <li key={m.method} className="sk-fade grid gap-2 rounded-xl bg-background p-4 ring-1 ring-border ring-inset md:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)_minmax(0,2fr)] md:items-center md:gap-4" style={sk(i)}>
            <p className="font-medium">{m.method}</p>
            <p className="text-compact text-muted">{m.sample}</p>
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 240 48" preserveAspectRatio="none" className="h-12 min-w-0 flex-1" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((k) => <line key={k} x1={k * 40} y1={4} x2={k * 40} y2={44} stroke="var(--color-border-strong)" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />)}
                <rect x={0} y={19} width={240} height={10} rx={5} fill="var(--color-border)" />
                <rect x={(m.start - 1) * 40} y={19} width={(m.end - m.start + 1) * 40} height={10} rx={5} fill="var(--color-accent)" />
              </svg>
              <p className="shrink-0 font-mono text-xs text-muted">Weeks {m.start} to {m.end}</p>
            </div>
          </li>
        ))}
      </ol>
    </DrawOnView>
  );
}

/**
 * The navigation model from the rules in the information architecture: Today and Memory as the two roots, Capture as
 * the one action in the centre, the Ask field at the top of both, and Privacy reached from the avatar. Drawn in the
 * product's own colours (paper, ink and the marigold action).
 */
export function NavModel() {
  const ink = "#15171C", paper = "#F5F2EA", line = "#E6E0D2", hint = "#4B4F58";
  return (
    <svg viewBox="0 0 400 170" className="h-auto w-full max-w-[420px]" role="img" aria-label="The navigation model: Today and Memory are the two roots, Capture is the one action in the centre, the Ask field sits at the top of both roots, and Privacy is reached from the avatar.">
      <rect x={20} y={8} width={360} height={154} rx={26} fill={paper} stroke={line} strokeWidth={2} />
      <rect x={44} y={30} width={262} height={30} rx={15} fill="#FFFFFF" stroke={line} strokeWidth={1.5} />
      <text x={62} y={50} fontSize="13" fill={hint}>Ask</text>
      <circle cx={340} cy={45} r={15} fill="none" stroke={ink} strokeWidth={2} />
      <text x={340} y={80} textAnchor="middle" fontSize="11" fill={hint}>Privacy</text>
      <line x1={20} y1={98} x2={380} y2={98} stroke={line} strokeWidth={1.5} />
      <text x={96} y={134} textAnchor="middle" fontSize="13" fill={ink}>Today</text>
      <circle cx={200} cy={124} r={22} fill="#F6C85F" stroke="#1A1405" strokeWidth={2} />
      <circle cx={200} cy={124} r={7} fill="#1A1405" />
      <text x={200} y={159} textAnchor="middle" fontSize="11" fill={hint}>Capture</text>
      <text x={304} y={134} textAnchor="middle" fontSize="13" fill={ink}>Memory</text>
    </svg>
  );
}

/** Evidence strength per strand as three rising bars. A range ("moderate to strong") fills the lower level and outlines the upper. */
const LEVEL: Record<string, [number, number]> = { Strong: [3, 3], Moderate: [2, 2] };
export function EvidenceStrength() {
  return (
    <div className="@container">
      <DrawOnView className="grid grid-cols-2 gap-4 @2xl:grid-cols-3 @5xl:grid-cols-5 [&>*]:min-w-0">
        {science.map((s, i) => {
          const [lo, hi] = LEVEL[s.strength] ?? [2, 3];
          return (
            <div key={s.strand} className="sk-fade flex flex-col gap-4 rounded-2xl bg-background p-5 ring-1 ring-border ring-inset" style={sk(i)}>
              <svg viewBox="0 0 64 56" className="h-14 w-16" role="img" aria-label={`Evidence strength: ${s.strength.toLowerCase()}`}>
                {[1, 2, 3].map((k) => {
                  const h = 16 + (k - 1) * 18;
                  const full = k <= lo;
                  const range = k > lo && k <= hi;
                  return (
                    <rect
                      key={k}
                      x={1 + (k - 1) * 22}
                      y={55 - h}
                      width={18}
                      height={h}
                      rx={3}
                      fill={full ? "var(--color-foreground)" : "none"}
                      stroke={full ? "none" : range ? "var(--color-foreground)" : "var(--color-border-strong)"}
                      strokeWidth={1.5}
                      strokeDasharray={range ? "3 3" : undefined}
                    />
                  );
                })}
              </svg>
              <h3 className="text-lg leading-snug">{s.strand}</h3>
              <p className="mt-auto font-mono text-xs uppercase tracking-[0.06em] text-muted">{s.strength}</p>
            </div>
          );
        })}
      </DrawOnView>
    </div>
  );
}

/** RICE scores as bars, highest first. The full table, with Kano and every input, sits under it on the page. */
export function RiceChart() {
  const W = 720, row = 30, labelW = 290, barX = 302, barW = 360;
  const max = Math.max(...rice.map((r) => r.score));
  return (
    <figure className="m-0 max-w-[760px]">
      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0" tabIndex={0} role="region" aria-label="RICE scores, scrolls sideways">
        <svg viewBox={`0 0 ${W} ${rice.length * row}`} className="h-auto w-full min-w-[560px]" role="img" aria-label={`RICE scores, highest first: ${rice.map((r) => `${r.feature}, ${r.score.toFixed(1)}`).join("; ")}.`}>
          {rice.map((r, i) => {
            const w = (r.score / max) * barW;
            return (
              <g key={r.feature} transform={`translate(0 ${i * row})`}>
                <text x={labelW} y={19} textAnchor="end" fontSize="13" fill="var(--color-foreground)">{r.feature}</text>
                <rect x={barX} y={8} width={w} height={14} rx={3} fill="var(--color-foreground)" />
                <text x={barX + w + 8} y={19} fontSize="12" fill="var(--color-muted)" fontFamily="var(--font-mono)">{r.score.toFixed(1)}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-3 text-caption text-muted">Numbers are placeholders for the team to calibrate with data.</figcaption>
    </figure>
  );
}

/** Every colour role as a swatch: the light value in the top row, the dark value below. */
export function PaletteBand() {
  const n = tokens.length, cell = 44, gap = 4, labelW = 56;
  return (
    <svg viewBox={`0 0 ${labelW + n * (cell + gap)} ${2 * (cell + gap)}`} className="h-auto w-full max-w-[900px]" role="img" aria-label={`The ${n} colour roles as swatches: light values in the top row, dark values below.`}>
      {(["light", "dark"] as const).map((m, r) => (
        <g key={m} transform={`translate(0 ${r * (cell + gap)})`}>
          <text x={0} y={cell / 2 + 4} fontSize="11" fill="var(--color-muted)" fontFamily="var(--font-mono)">{m.toUpperCase()}</text>
          {tokens.map((t, i) => (
            <rect key={t.name} x={labelW + i * (cell + gap)} y={0} width={cell} height={cell} rx={8} fill={t[m]} stroke="var(--color-border-strong)" strokeWidth={1}>
              <title>{`${t.name}, ${m}: ${t[m]}`}</title>
            </rect>
          ))}
        </g>
      ))}
    </svg>
  );
}

/** One moderated session as a bar in proportion to time, with each part named under it. */
export function SessionBar() {
  const total = sessionScript.reduce((n, x) => n + x.min, 0);
  const W = 880;
  const starts = sessionScript.map((_, i) => sessionScript.slice(0, i).reduce((n, x) => n + x.min, 0));
  const px = (m: number) => (m / total) * W;
  return (
    <div>
      <svg viewBox={`0 0 ${W} 64`} className="h-auto w-full" role="img" aria-label={`One ${total}-minute session in ${sessionScript.length} parts: ${sessionScript.map((x) => `${x.step}, ${x.min} minutes`).join("; ")}.`}>
        {sessionScript.map((x, i) => {
          const main = x.min === Math.max(...sessionScript.map((y) => y.min));
          return (
            <g key={x.step}>
              <rect x={px(starts[i]) + 2} y={0} width={px(x.min) - 4} height={64} rx={8} fill={main ? "var(--color-foreground)" : "var(--color-surface)"} stroke={main ? "none" : "var(--color-border)"} />
              <text x={px(starts[i]) + px(x.min) / 2} y={37} textAnchor="middle" fontSize="13" fontFamily="var(--font-mono)" fill={main ? "var(--color-background)" : "var(--color-muted)"}>{i + 1}</text>
            </g>
          );
        })}
      </svg>
      <ol className="mt-4 grid gap-4 sm:grid-cols-5">
        {sessionScript.map((x, i) => (
          <li key={x.step}>
            <p className="font-mono text-xs text-muted">{i + 1} · {starts[i]}–{starts[i] + x.min} min</p>
            <p className="mt-1 text-compact font-medium">{x.step}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
