import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { caseStudy } from "@/lib/work/index";
import { snapshot } from "@/lib/work/snapshots";
import Image from "next/image";
import { BackLink, CaseCta, CaseIndex, CaseKicker, NumberedGrid, Section, ShowMore, caseLabel } from "@/components/case/CaseParts";
import { SnapshotFacts } from "@/components/case/Snapshot";
import CardSort from "@/components/case/CardSort";
import DeviceJourney from "@/components/case/DeviceJourney";
import Doodle from "@/components/sketch/Doodle";
import DrawOnView from "@/components/sketch/DrawOnView";
import {
  S,
  a11y,
  aiPrinciples,
  blueprint,
  blueprintStages,
  chapters,
  devices,
  facts,
  goals,
  hero,
  jobs,
  journeyMap,
  layoutCompare,
  layoutRules,
  navMap,
  nextSteps,
  persona,
  screenCount,
  sortCards,
  sortGroups,
  systemFacts,
  taskFlows,
  tokens,
  userFlow,
  validation,
  type AiRole,
} from "@/lib/work/healthai";

const entry = caseStudy("healthai")!;
export const metadata: Metadata = pageMeta({
  title: entry.seoTitle,
  ogTitle: entry.title,
  description: entry.description,
  path: "/work/healthai",
  type: "article",
  image: { url: hero.src, width: hero.width, height: hero.height, alt: hero.alt },
});

const index = [
  { id: "problem", label: "Problem" },
  { id: "users", label: "Users" },
  { id: "journey-map", label: "Journey map" },
  { id: "workflow", label: "Workflow" },
  { id: "card-sort", label: "Card sort and IA" },
  { id: "screens", label: "Screens" },
  { id: "ai", label: "AI decisions" },
  { id: "layouts", label: "Four layouts" },
  { id: "system", label: "Design system" },
  { id: "accessibility", label: "Accessibility" },
  { id: "validation", label: "Validation" },
  { id: "next", label: "Next" },
];

const roleLevel: Record<AiRole, number> = { Leads: 3, Assists: 2, "Steps back": 1 };

const codeDevice: Record<string, string> = { M: "Phone", T: "Tablet", L: "Tablet landscape", W: "Web" };

/** One doodle per user-flow phase and per next step, in the order of `userFlow` and `nextSteps`. */
const phaseDoodle = ["shield", "chat", "calendar", "play"];
const nextDoodle = ["access", "tag", "flows", "team", "research"];
const taskDoodle = ["flows", "play", "prd"];

/** The journey chapters with their long text moved under "Show": each chapter keeps its title, screens and decision. */
const journeyChapters = chapters.map((c) => ({ ...c, body: "" }));

const sk = (i: number) => ({ "--sk-i": i }) as React.CSSProperties;
const lead = "mt-8 max-w-[62ch] text-lg leading-relaxed text-muted";

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-md bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground ring-1 ring-border ring-inset">{children}</span>;
}

function Scroller({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0" tabIndex={0} role="region" aria-label={label}>
      {children}
    </div>
  );
}

/**
 * A stepped line across equal columns: how much of something each column has, from 1 to `max`.
 * The columns' text sits underneath in the same grid, so the chart reads without the line.
 */
function StepChart({ levels, max, children, className = "" }: { levels: number[]; max: number; children: React.ReactNode; className?: string }) {
  const n = levels.length;
  const y = (l: number) => 92 - (l / max) * 76;
  let line = `M0 ${y(levels[0])}`;
  levels.forEach((l, i) => {
    if (i > 0) line += ` V${y(l)}`;
    line += ` H${(i + 1) * 100}`;
  });
  return (
    <DrawOnView className={className}>
      <svg viewBox={`0 0 ${n * 100} 100`} preserveAspectRatio="none" className="block h-24 w-full" aria-hidden="true">
        {levels.map((_, i) => (i > 0 ? <line key={i} x1={i * 100} x2={i * 100} y1="0" y2="100" className="stroke-border" vectorEffect="non-scaling-stroke" /> : null))}
        <path d={`${line} V100 H0 Z`} className="fill-accent-light/40" />
        <path className="sk-draw stroke-accent" pathLength={1} d={line} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol className="grid border-t border-border-strong" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {children}
      </ol>
    </DrawOnView>
  );
}

/** The problem, drawn: today the three questions are answered in three places; HealthAI keeps them in one thread. */
function OneThread() {
  const spread = [
    { where: "Symptom checker", what: "Is this serious?" },
    { where: "Booking app", what: "Who should I see?" },
    { where: "Chats, PDFs and paper", what: "Prescription, lab reports, reminders" },
  ];
  const thread = [
    { name: "Assessment", doodle: "chat" },
    { name: "Booking", doodle: "calendar" },
    { name: "Consultation", doodle: "play" },
    { name: "Plan and records", doodle: "prd" },
  ];
  return (
    <DrawOnView className="grid gap-10 rounded-2xl bg-surface p-6 ring-1 ring-border ring-inset md:p-8">
      <div>
        <p className={caseLabel}>Spread across apps</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {spread.map((s, i) => (
            <li key={s.where} className="sk-fade rounded-xl border border-dashed border-border-strong bg-background px-4 py-3" style={sk(i)}>
              <p className="text-compact font-medium">{s.where}</p>
              <p className="mt-0.5 text-caption text-muted">{s.what}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className={caseLabel}>HealthAI: one thread</p>
        <div className="relative mt-5">
          <svg className="pointer-events-none absolute top-[30px] left-[12%] hidden h-3 w-[76%] text-foreground md:block" viewBox="0 0 1000 12" preserveAspectRatio="none" aria-hidden="true">
            <path className="sk-draw" pathLength={1} d="M4 6C300 4 640 8 996 6" fill="none" stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="relative grid grid-cols-2 gap-6 md:grid-cols-4">
            {thread.map((t, i) => (
              <li key={t.name} className="sk-fade grid justify-items-start gap-2 md:justify-items-center md:text-center" style={sk(i + 3)}>
                <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-background ring-2 ring-foreground">
                  <Doodle name={t.doodle} className="h-12 w-12 text-foreground" i={i} />
                </span>
                <p className="text-compact font-medium">{t.name}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </DrawOnView>
  );
}

/** The triage scale from decision 3, drawn: three levels of care on one hand-drawn line. */
function TriageScale() {
  const levels = [
    { name: "Self-care", note: "Wait it out, with what to watch for", doodle: "clock" },
    { name: "Doctor visit", note: "Book a specialty, with the assessment attached", doodle: "team" },
    { name: "Emergency", note: "Call 112 now", doodle: "shield" },
  ];
  return (
    <DrawOnView className="rounded-2xl bg-background p-6 ring-1 ring-border ring-inset md:p-8">
      <p className={caseLabel}>Recommended care, always on one scale</p>
      <div className="relative mt-8">
        <svg className="pointer-events-none absolute top-[30px] left-[8%] hidden h-3 w-[84%] text-foreground md:block" viewBox="0 0 1000 12" preserveAspectRatio="none" aria-hidden="true">
          <path className="sk-draw" pathLength={1} d="M4 6C300 4 640 8 996 6" fill="none" stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="relative grid gap-6 md:grid-cols-3">
          {levels.map((l, i) => (
            <li key={l.name} className="sk-fade grid justify-items-start gap-2 md:justify-items-center md:text-center" style={sk(i)}>
              <span className={`grid h-[72px] w-[72px] place-items-center rounded-full bg-background ring-2 ${i === 2 ? "ring-danger/60" : "ring-foreground"}`}>
                <Doodle name={l.doodle} className="h-12 w-12 text-foreground" i={i} />
              </span>
              <p className="text-lg">{l.name}</p>
              <p className="max-w-[24ch] text-compact text-muted">{l.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </DrawOnView>
  );
}

/** The navigation the card sort tests, drawn as a tree: Home on top, the five places under it. */
function PlacesTree() {
  const xs = sortGroups.map((_, i) => 100 + i * 200);
  return (
    <DrawOnView className="mt-10 rounded-2xl bg-surface p-6 ring-1 ring-border ring-inset md:p-8">
      <p className={caseLabel}>Navigation</p>
      <p className="mt-4 text-center">
        <span className="inline-block rounded-full bg-background px-4 py-2 text-compact font-medium ring-1 ring-foreground ring-inset">Home</span>
      </p>
      {/* Branches on wider screens; on a phone the five places wrap under a single stem. */}
      <span aria-hidden="true" className="mx-auto block h-5 w-px bg-border-strong sm:hidden" />
      <svg viewBox="0 0 1000 60" preserveAspectRatio="none" className="hidden h-14 w-full sm:block" aria-hidden="true">
        {xs.map((x) => (
          <path key={x} className="sk-draw stroke-border-strong" pathLength={1} d={`M500 0C500 32 ${x} 28 ${x} 60`} fill="none" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <ul aria-label="The five places under Home" className="flex flex-wrap justify-center gap-2 sm:grid sm:grid-cols-5">
        {sortGroups.map((g, i) => (
          <li key={g} className="sk-fade rounded-xl bg-background px-3 py-3 text-center text-compact ring-1 ring-border ring-inset sm:px-1" style={sk(i)}>
            {g}
          </li>
        ))}
      </ul>
    </DrawOnView>
  );
}

/**
 * The accessibility audit, drawn: every exported screen as a small device outline, grouped by size. Screens named in
 * an issue are outlined in red with a "!" mark (so colour isn't the only cue). Counts come from the same data.
 */
function ScreenAudit() {
  const flagged = new Set(a11y.issues.flatMap((it) => it.screens.split(", ")));
  const rows = [
    { prefix: "M", w: 22, h: 44 },
    { prefix: "T", w: 32, h: 44 },
    { prefix: "L", w: 44, h: 32 },
    { prefix: "W", w: 48, h: 32 },
  ].map((r) => ({ ...r, codes: Object.values(S).filter((s) => s.code[0] === r.prefix).map((s) => s.code) }));
  return (
    <DrawOnView className="rounded-2xl bg-surface p-6 ring-1 ring-border ring-inset md:p-8">
      <ul className="grid gap-5">
        {rows.map((r, ri) => {
          const issues = r.codes.filter((c) => flagged.has(c));
          const gap = 6;
          const width = r.codes.length * (r.w + gap) - gap;
          return (
            <li key={r.prefix} className="sk-fade grid items-center gap-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4" style={sk(ri)}>
              <p className="text-compact">{codeDevice[r.prefix]}</p>
              <svg
                viewBox={`0 0 ${width} 48`}
                className="h-12 w-auto max-w-full"
                role="img"
                aria-label={`${codeDevice[r.prefix]}: ${r.codes.length} screens, ${issues.length ? `${issues.length} with an issue (${issues.join(", ")})` : "all pass"}.`}
              >
                {r.codes.map((c, i) => {
                  const x = i * (r.w + gap);
                  const top = (48 - r.h) / 2;
                  const bad = flagged.has(c);
                  return (
                    <g key={c}>
                      <rect x={x + 1} y={top + 1} width={r.w - 2} height={r.h - 2} rx="4" strokeWidth="1.5" className={bad ? "fill-background stroke-danger" : "fill-accent-light/60 stroke-accent"} />
                      {bad && <path d={`M${x + r.w / 2} ${24 - 7}V${24 + 2}M${x + r.w / 2} ${24 + 6}v.5`} className="stroke-danger" strokeWidth="2" strokeLinecap="round" />}
                    </g>
                  );
                })}
              </svg>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-caption text-muted">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-4 w-3 rounded-[3px] bg-accent-light/60 ring-1 ring-accent ring-inset" /> No issues
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-4 w-3 rounded-[3px] ring-1 ring-danger ring-inset" /> One or more issues
        </span>
      </p>
    </DrawOnView>
  );
}

export default function HealthAICase() {
  const snap = snapshot("healthai")!;
  return (
    <article className="page-top">
      {/* ── HEADER ───────────────────────────────────── */}
      <header className="container-premium">
        <BackLink />
        <CaseKicker domain="Healthcare · AI product design" status="Design concept" />
        <h1 className="mt-3 max-w-[20ch]">HealthAI: from “I don’t feel well” to a doctor’s plan.</h1>
        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-muted">{snap.summary}</p>
        <SnapshotFacts slug="healthai" className="mt-6" />

        <figure className="mt-10 md:mt-12">
          <div className="overflow-hidden rounded-2xl bg-surface shadow-[0_0_0_1px_var(--color-border),0_30px_80px_-40px_rgb(15_15_16/0.35)]">
            <Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} sizes="(min-width: 1440px) 1200px, 100vw" priority className="h-auto w-full" />
          </div>
          <figcaption className="mt-3 text-caption text-muted">
            Web, tablet and phone. Patients, doctors and records shown are fictional.
          </figcaption>
        </figure>
        <ShowMore label="Show role and scope">
          <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.term}>
                <dt className="text-caption text-muted">{f.term}</dt>
                <dd className="mt-1 text-compact leading-normal">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </ShowMore>
        <CaseIndex items={index} />
      </header>

      {/* ── PROBLEM ──────────────────────────────────── */}
      <Section id="problem" eyebrow="The problem" title="Getting care starts with a question most apps skip: do I need a doctor?">
        <OneThread />
        <p className={lead}>
          On day two of a fever, a patient has three questions before any booking: is this serious, who should I see, and how soon? The AI guides each step and
          leaves the decisions to the patient and the doctor.
        </p>
        <ShowMore label="Show the full problem and the goals">
          <p className="max-w-[62ch] leading-relaxed text-muted">
            Symptom checkers answer the first question, booking apps the second, and the prescription, lab reports and reminders end up spread across chats,
            PDFs and paper. HealthAI keeps it in one thread: the assessment carries into the booking, the booking into the consultation, and the consultation into a plan with
            reminders and records.
          </p>
          <h3 className={`mt-8 ${caseLabel}`}>Goals</h3>
          <div className="mt-5">
            <NumberedGrid items={goals} />
          </div>
        </ShowMore>
      </Section>

      {/* ── USERS ────────────────────────────────────── */}
      <Section id="users" tone="tint" eyebrow="Users" title="One patient, three jobs.">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="overflow-hidden rounded-2xl bg-background ring-1 ring-border ring-inset">
            {/* Aarav, drawn: unwell, on his phone (Open Peeps, CC0) */}
            <DrawOnView className="relative flex h-[200px] items-end justify-center overflow-hidden bg-surface px-6 pt-6">
              <svg viewBox="0 0 300 200" className="sk-fade absolute inset-x-8 bottom-0 h-[80%] w-[calc(100%-4rem)] text-accent-light" aria-hidden="true">
                <path filter="url(#sk-wobble)" fill="currentColor" d="M34 200C10 150 18 82 64 50 112 16 196 14 242 52c40 33 52 98 34 148z" />
              </svg>
              <Image src="/doodles/people/healthai-aarav.svg" alt="Doodle of Aarav, tired, looking at his phone." width={850} height={1200} unoptimized className="sk-fade relative h-[184px] w-auto" style={sk(1)} />
            </DrawOnView>
            <div className="px-6 pt-5 pb-6">
              <p className="text-lg leading-tight">{persona.name}</p>
              <p className="text-caption text-muted">Proto-persona</p>
              <p className="mt-4 text-compact leading-relaxed text-muted">{persona.context}</p>
            </div>
          </div>
          <div>
            <h3 className={caseLabel}>Jobs to be done</h3>
            <ol className="mt-4 grid gap-4">
              {jobs.map((j, i) => (
                <li key={j.short} className="flex gap-4 border-t border-border pt-4 text-xl leading-snug">
                  <span className="font-mono text-xs leading-[1.9rem] text-accent">0{i + 1}</span>
                  <span>{j.short}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-[52ch] text-compact leading-relaxed text-muted">
              A proto-persona: built from assumptions to focus the design, and to be replaced by what patients say in interviews.
            </p>
            <ShowMore label="Show Aarav’s goals, worries and the full jobs" className="mt-6 bg-background">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <h3 className={caseLabel}>Wants to</h3>
                  <ul className="mt-2 grid gap-1.5 text-compact">
                    {persona.goals.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className={caseLabel}>Worries about</h3>
                  <ul className="mt-2 grid gap-1.5 text-compact">
                    {persona.worries.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <h3 className={`mt-6 ${caseLabel}`}>Job statements</h3>
              <ol className="mt-2 grid gap-2 text-compact leading-relaxed">
                {jobs.map((j, i) => (
                  <li key={j.short} className="flex gap-3">
                    <span className="font-mono text-xs leading-6 text-accent">0{i + 1}</span>
                    <span>{j.full}</span>
                  </li>
                ))}
              </ol>
            </ShowMore>
          </div>
        </div>
      </Section>

      {/* ── JOURNEY MAP ──────────────────────────────── */}
      <Section id="journey-map" eyebrow="Journey map" title="Eight moments, and how much the AI does in each.">
        <Scroller label="How much the AI does at each stage, scrolls sideways">
          <StepChart levels={journeyMap.map((s) => roleLevel[s.ai])} max={3} className="min-w-[720px]">
            {journeyMap.map((s, i) => (
              <li key={s.stage} className="pt-3 pr-2">
                <p className="font-mono text-xs text-accent">0{i + 1}</p>
                <p className="mt-1 text-compact font-medium leading-snug">{s.stage}</p>
                <p className={`mt-0.5 text-caption ${s.ai === "Leads" ? "text-accent" : "text-muted"}`}>
                  <span className="sr-only">The AI: </span>
                  {s.ai}
                </p>
              </li>
            ))}
          </StepChart>
        </Scroller>
        <p className={lead}>The AI leads while the patient is unsure, assists while they decide, and steps back once a doctor is involved.</p>
        <ShowMore label="Show the full journey map">
          <Scroller label="Journey map, scrolls sideways">
            <table className="w-full min-w-[960px] border-collapse text-left text-sm">
              <caption className="sr-only">Journey map: for each stage, the patient’s question, what HealthAI does, the AI’s role and the screens.</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-36 pb-3 align-bottom text-caption font-normal text-muted">
                    Stage
                  </th>
                  {journeyMap.map((s, i) => (
                    <th key={s.stage} scope="col" className="pb-3 pr-3 align-bottom font-medium">
                      <span className="block font-mono text-xs font-normal text-accent">0{i + 1}</span>
                      {s.stage}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="align-top">
                <tr className="border-t border-border">
                  <th scope="row" className="py-3 pr-3 text-caption font-normal text-muted">
                    The patient asks
                  </th>
                  {journeyMap.map((s) => (
                    <td key={s.stage} className="py-3 pr-3">
                      “{s.question}”
                    </td>
                  ))}
                </tr>
                <tr className="border-t border-border">
                  <th scope="row" className="py-3 pr-3 text-caption font-normal text-muted">
                    HealthAI does
                  </th>
                  {journeyMap.map((s) => (
                    <td key={s.stage} className="py-3 pr-3 text-muted">
                      {s.app}
                    </td>
                  ))}
                </tr>
                <tr className="border-t border-border">
                  <th scope="row" className="py-3 pr-3 text-caption font-normal text-muted">
                    The AI’s role
                  </th>
                  {journeyMap.map((s) => (
                    <td key={s.stage} className="py-3 pr-3">
                      <span className="flex items-end gap-0.5" aria-hidden="true">
                        {[1, 2, 3].map((n) => (
                          <i key={n} className={`block w-2 rounded-sm ${n <= roleLevel[s.ai] ? "bg-accent" : "bg-border"}`} style={{ height: 4 + n * 4 }} />
                        ))}
                      </span>
                      <span className="mt-1.5 block">{s.ai}</span>
                    </td>
                  ))}
                </tr>
                <tr className="border-t border-border">
                  <th scope="row" className="py-3 pr-3 text-caption font-normal text-muted">
                    Screens
                  </th>
                  {journeyMap.map((s) => (
                    <td key={s.stage} className="py-3 pr-3 font-mono text-xs text-muted">
                      {s.screens}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </Scroller>
        </ShowMore>
      </Section>

      {/* ── WORKFLOW ─────────────────────────────────── */}
      <Section id="workflow" eyebrow="Workflow" title="The user flow, decision by decision.">
        <DrawOnView>
          <ol className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {userFlow.map((col, ci) => (
              <li key={col.phase} className="flex flex-col rounded-2xl bg-surface p-4 ring-1 ring-border ring-inset">
                <h3 className="flex items-center gap-3 text-lg">
                  <Doodle name={phaseDoodle[ci]} className="h-12 w-12 shrink-0 text-foreground" i={ci} />
                  <span>
                    <span className="mr-2 font-mono text-xs text-accent">{ci + 1}</span>
                    {col.phase}
                  </span>
                </h3>
                <ol className="mt-4 grid gap-0">
                  {col.steps.map((st, si) => (
                    <li key={st.label}>
                      {si > 0 && <span aria-hidden="true" className="mx-auto block h-4 w-px bg-border-strong" />}
                      <div className={`flex items-start justify-between gap-2 rounded-lg px-3 py-2.5 ring-1 ring-inset ${st.decision && !st.code ? "bg-background ring-accent/50" : "bg-background ring-border"}`}>
                        <span className="flex items-start gap-2 text-sm leading-snug">
                          {st.decision && !st.code && <span aria-hidden="true" className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rotate-45 border border-accent" />}
                          {st.label}
                          {st.decision && !st.code && <span className="sr-only"> (decision)</span>}
                        </span>
                        {st.code && <Tag>{st.code}</Tag>}
                      </div>
                      {st.decision && (
                        <ul className="mt-2 grid gap-1.5 pl-4">
                          {st.decision.map((b) => (
                            <li key={b.label} className="flex items-start gap-2 text-caption leading-snug">
                              <span aria-hidden="true" className="mt-[0.45em] h-px w-3 shrink-0 bg-border-strong" />
                              <span
                                className={`flex flex-1 items-start justify-between gap-2 rounded-md px-2 py-1.5 ${
                                  b.designed ? "bg-background ring-1 ring-border ring-inset" : "border border-dashed border-border-strong text-muted"
                                }`}
                              >
                                <span>
                                  {b.label}
                                  {b.next && <span className="text-muted"> → {b.next}</span>}
                                  {!b.designed && <span className="sr-only"> (not designed yet)</span>}
                                </span>
                                {b.code && <Tag>{b.code}</Tag>}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
                {col.exit && (
                  <p className="mt-auto pt-4 text-caption text-muted">
                    <span aria-hidden="true">→ </span>
                    {col.exit}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </DrawOnView>
        <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-caption text-muted">
          <span className="inline-flex items-center gap-2">
            <Tag>M07</Tag> Designed screen
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rotate-45 border border-accent" /> Decision
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="inline-block h-4 w-8 rounded border border-dashed border-border-strong" /> Not designed yet
          </span>
        </p>
        <p className={lead}>
          Every box with a code is a designed screen. Dashed boxes are paths the design names but hasn’t drawn yet: they’re the first things to design next.
        </p>

        <div className="mt-14">
          <h3>Task flows</h3>
          <DrawOnView className="mt-6 grid gap-6 md:grid-cols-3">
            {taskFlows.map((t, i) => (
              <div key={t.task} className="border-t border-border-strong pt-5">
                <Doodle name={taskDoodle[i] ?? "flows"} className="h-12 w-12 text-foreground" i={i} />
                <h4 className="mt-3 text-lg">{t.task}</h4>
                <dl className="mt-3 flex gap-6">
                  <div>
                    <dt className="text-xs text-muted">Phone</dt>
                    <dd className="text-2xl tracking-[-0.02em]">{t.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Tablet and web</dt>
                    <dd className="text-2xl tracking-[-0.02em]">{t.larger}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </DrawOnView>
          <ShowMore label="Show the paths behind these counts">
            <ul className="grid gap-6 md:grid-cols-3">
              {taskFlows.map((t) => (
                <li key={t.task}>
                  <h4 className="text-compact font-medium">{t.task}</h4>
                  <p className="mt-2 font-mono text-xs text-muted">{t.path}</p>
                  <p className="mt-2 text-compact leading-relaxed text-muted">{t.note}</p>
                </li>
              ))}
            </ul>
          </ShowMore>
        </div>

        <ShowMore label="Show the service blueprint" className="mt-4">
          <p className="max-w-[62ch] text-muted">Who does what at each step: the patient, the AI, the doctor, and what has to happen behind the scenes.</p>
          <div className="mt-6">
            <Scroller label="Service blueprint, scrolls sideways">
              <table className="w-full min-w-[980px] border-collapse text-left text-sm">
                <caption className="sr-only">Service blueprint: actions by the patient, Health AI, the doctor and back-end systems at each stage.</caption>
                <thead>
                  <tr>
                    <th scope="col" className="w-36 pb-3 align-bottom text-caption font-normal text-muted">
                      Lane
                    </th>
                    {blueprintStages.map((s) => (
                      <th key={s} scope="col" className="pb-3 pr-3 align-bottom font-medium">
                        {s}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="align-top">
                  {blueprint.map((lane) => (
                    <tr key={lane.lane} className={lane.note ? "border-t-2 border-dashed border-border-strong" : "border-t border-border"}>
                      <th scope="row" className="py-3 pr-3 font-medium">
                        {lane.lane}
                        {lane.note && <span className="block text-xs font-normal text-muted">{lane.note}</span>}
                      </th>
                      {lane.cells.map((c, i) => (
                        <td key={i} className={`py-3 pr-3 ${c === "—" ? "text-border-strong" : lane.lane === "Health AI" ? "text-foreground" : "text-muted"}`}>
                          {c === "—" ? (
                            <>
                              <span aria-hidden="true">—</span>
                              <span className="sr-only">None</span>
                            </>
                          ) : (
                            c
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </Scroller>
          </div>
        </ShowMore>
      </Section>

      {/* ── CARD SORT AND IA ─────────────────────────── */}
      <Section id="card-sort" eyebrow="Card sorting and information architecture" title="Twenty-five features, five places to find them.">
        <CardSort cards={sortCards} groups={sortGroups} />
        <PlacesTree />
        <p className={lead}>
          Home summarises the five places; the closed card sort above tests that grouping. It hasn’t been run with patients yet (see{" "}
          <a href="#validation" className="text-foreground underline decoration-border-strong underline-offset-4 hover:text-accent">
            validation
          </a>
          ).
        </p>
        <ShowMore label="Show where each place lives on each size">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <p className="leading-relaxed text-muted">
              The structure holds from phone to web; only the way in changes. Two things to fix came out of mapping it: the same place has different names on
              different sizes, and on phones Doctors has no tab of its own.
            </p>
            <Scroller label="Navigation by screen size, scrolls sideways">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <caption className="sr-only">Where each place in the app is reached on phone, tablet and web.</caption>
                <thead>
                  <tr className="text-caption text-muted">
                    <th scope="col" className="pb-2 pr-3 font-normal">
                      Place
                    </th>
                    <th scope="col" className="pb-2 pr-3 font-normal">
                      Phone
                    </th>
                    <th scope="col" className="pb-2 pr-3 font-normal">
                      Tablet
                    </th>
                    <th scope="col" className="pb-2 font-normal">
                      Web
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {navMap.map((r) => (
                    <tr key={r.place} className="border-t border-border align-top">
                      <th scope="row" className="py-2.5 pr-3 font-medium">
                        {r.place}
                      </th>
                      <td className="py-2.5 pr-3 text-muted">{r.phone}</td>
                      <td className="py-2.5 pr-3 text-muted">{r.tablet}</td>
                      <td className="py-2.5 text-muted">{r.web}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Scroller>
          </div>
        </ShowMore>
      </Section>

      {/* ── SCREENS ──────────────────────────────────── */}
      <Section
        id="screens"
        eyebrow="End to end"
        title="One fever, from the first question to the follow-up."
        intro={`Seven chapters, ${screenCount} screens. Switch the screen size to see how each step adapts.`}
      >
        <DeviceJourney chapters={journeyChapters} devices={devices} />
        <ShowMore label="Show what happens in each chapter" className="mt-16">
          <ol className="grid gap-5">
            {chapters.map((ch) => (
              <li key={ch.n} className="grid gap-1 sm:grid-cols-[2rem_minmax(0,1fr)] sm:gap-4">
                <span className="font-mono text-xs leading-6 text-accent">{ch.n}</span>
                <div>
                  <h3 className="text-lg">{ch.title}</h3>
                  <p className="mt-1 max-w-[70ch] text-compact leading-relaxed text-muted">{ch.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </ShowMore>
      </Section>

      {/* ── AI DECISIONS ─────────────────────────────── */}
      <Section id="ai" tone="tint" eyebrow="Designing the AI" title="Six decisions about where the AI stops.">
        <TriageScale />
        <ul className="mt-8 grid items-start gap-3 md:grid-cols-2">
          {aiPrinciples.map((p) => (
            <li key={p.title}>
              <ShowMore label={p.title} className="bg-background">
                <p className="text-compact leading-relaxed text-muted">{p.body}</p>
              </ShowMore>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── FOUR LAYOUTS ─────────────────────────────── */}
      <Section id="layouts" eyebrow="Responsive" title="One screen, four layouts.">
        <ul className="grid grid-cols-2 items-end gap-4 md:flex md:gap-5">
          {layoutCompare.map((s) => (
            <li key={s.src} style={{ flex: `${s.width / s.height} 1 0%` }} className="min-w-0">
              <figure className="m-0">
                <div className="overflow-hidden rounded-xl bg-surface ring-1 ring-border">
                  <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 768px) 30vw, 50vw" className="h-auto w-full" />
                </div>
                <figcaption className="mt-2 text-caption text-muted">{codeDevice[s.code[0]]}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className={lead}>
          The Health AI chat on each size. The content is the same; what moves is navigation, the emergency line and where the assessment appears.
        </p>
        <ShowMore label="Show what changes on each size">
          <NumberedGrid items={layoutRules} />
        </ShowMore>
      </Section>

      {/* ── DESIGN SYSTEM ────────────────────────────── */}
      <Section id="system" eyebrow="Design system" title="Calm blue, clear contrast, one typeface.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tokens.map((t) => (
            <li key={t.name} className="overflow-hidden rounded-xl ring-1 ring-border ring-inset">
              <svg aria-hidden="true" viewBox="0 0 10 10" preserveAspectRatio="none" className="block h-16 w-full">
                <rect width="10" height="10" fill={t.hex} />
              </svg>
              <div className="p-3">
                <p className="flex items-baseline justify-between gap-2">
                  <span className="text-compact font-medium">{t.name}</span>
                  <span className="font-mono text-xs text-muted">{t.hex}</span>
                </p>
                <p className="mt-1 text-caption text-muted">{t.use}</p>
                {t.contrast && <p className="mt-1 font-mono text-xs text-accent">{t.contrast}</p>}
              </div>
            </li>
          ))}
        </ul>
        <p className={lead}>Read straight from the screens’ styles. Contrast ratios are measured, not estimated.</p>
        <ShowMore label="Show type, shape, targets and patterns">
          <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {systemFacts.map((f) => (
              <div key={f.term}>
                <dt className="text-caption text-muted">{f.term}</dt>
                <dd className="mt-1 text-compact leading-normal">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </ShowMore>
      </Section>

      {/* ── ACCESSIBILITY ────────────────────────────── */}
      <Section id="accessibility" eyebrow="Accessibility" title={`${a11y.passed} of ${a11y.total} screens pass with no issues.`}>
        <ScreenAudit />
        <p className={lead}>I ran axe-core’s WCAG 2.2 AA rules on every exported screen. The other eight share five small issues, each with a fix.</p>
        <ShowMore label="Show the five issues, their fixes and what’s designed in">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-14">
            <ol className="grid gap-0">
              {a11y.issues.map((it, i) => (
                <li key={it.what} className="grid gap-1 border-t border-border py-4 sm:grid-cols-[2rem_minmax(0,1fr)_7rem] sm:gap-4">
                  <span className="font-mono text-xs leading-6 text-accent">0{i + 1}</span>
                  <div>
                    <p className="text-compact leading-relaxed">{it.what}</p>
                    <p className="mt-1 text-compact leading-relaxed text-muted">
                      <span className="text-foreground">Fix:</span> {it.fix}
                    </p>
                  </div>
                  <p className="font-mono text-xs leading-6 text-muted sm:text-right">{it.screens}</p>
                </li>
              ))}
            </ol>
            <div className="rounded-2xl bg-surface p-6 ring-1 ring-border ring-inset lg:self-start">
              <h3 className="text-lg">Designed in</h3>
              <ul className="mt-3 grid gap-2 text-compact text-muted">
                {a11y.designedIn.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <svg viewBox="0 0 24 24" className="mt-1 h-3.5 w-3.5 shrink-0 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ShowMore>
      </Section>

      {/* ── VALIDATION ───────────────────────────────── */}
      <Section id="validation" eyebrow="Validation plan" title="How I’d prove it works before anyone relies on it.">
        <Scroller label="The five planned studies, scrolls sideways">
          <div className="min-w-[720px]">
            <p className="mb-2 flex justify-between text-caption text-muted">
              <span>Cheapest</span>
              <span>Most involved</span>
            </p>
            <StepChart levels={validation.map((_, i) => i + 1)} max={validation.length}>
              {validation.map((v, i) => (
                <li key={v.method} className="pt-3 pr-3">
                  <p className="font-mono text-xs text-accent">0{i + 1}</p>
                  <h3 className="mt-1 text-compact font-medium leading-snug">{v.method}</h3>
                  <p className="mt-0.5 text-caption text-muted">{v.who}</p>
                </li>
              ))}
            </StepChart>
          </div>
        </Scroller>
        <p className={lead}>None of these studies has been run yet. They are planned in the order they’d run, cheapest first.</p>
        <ShowMore label="Show what each study would answer">
          <ol className="grid gap-0">
            {validation.map((v, i) => (
              <li key={v.method} className="grid gap-2 border-t border-border py-4 first:border-t-0 md:grid-cols-[2rem_minmax(0,3fr)_minmax(0,7fr)] md:gap-6">
                <span className="font-mono text-xs leading-6 text-accent">0{i + 1}</span>
                <p className="text-compact font-medium">{v.method}</p>
                <p className="text-compact leading-relaxed text-muted">{v.answers}</p>
              </li>
            ))}
          </ol>
        </ShowMore>
      </Section>

      {/* ── NEXT ─────────────────────────────────────── */}
      <Section id="next" eyebrow="What I’d do next" title="What mapping the whole journey showed me.">
        <DrawOnView>
          <ul className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            {nextSteps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <Doodle name={nextDoodle[i] ?? "signal"} className="h-12 w-12 shrink-0 text-foreground" i={i} />
                <p className="leading-relaxed">{s}</p>
              </li>
            ))}
          </ul>
        </DrawOnView>
      </Section>

      <CaseCta title="Designing an AI product people need to trust?" />
    </article>
  );
}
