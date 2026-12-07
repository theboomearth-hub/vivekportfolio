import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { caseStudy } from "@/lib/work/index";
import { snapshot } from "@/lib/work/snapshots";
import Image from "next/image";
import Link from "next/link";
import { BackLink, CaseCta, CaseKicker, Section, ShowMore, caseLabel } from "@/components/case/CaseParts";
import { SnapshotFacts } from "@/components/case/Snapshot";
import DeviceJourney from "@/components/case/DeviceJourney";
import AgentSystem from "@/components/sketch/AgentSystem";
import { BarList, Proportion, StatTiles } from "@/components/sketch/charts";
import Doodle from "@/components/sketch/Doodle";
import DrawOnView from "@/components/sketch/DrawOnView";
import { CompareMatrix, FlowRows, StepStrip } from "@/components/sketch/flows";
import { Cross, Half, Spark, Tick } from "@/components/sketch/glyphs";
import { UnderlineMark } from "@/components/sketch/marks";
import PersonaCard from "@/components/sketch/PersonaCard";
import { JourneyMap, Ladder } from "@/components/sketch/structures";
import {
  antiPersona, chapters, cityFacts, devices, facts, hero, journey, keyNumbers, ladder, matrix, neverList, nextSteps, painPoints,
  paradigmScores, personas, psychology, reviewThemes, systemSteps, validation, verdicts, wireCompare,
} from "@/lib/work/hosamane";

const entry = caseStudy("hosamane")!;
const snap = snapshot("hosamane")!;
export const metadata: Metadata = pageMeta({
  title: entry.seoTitle,
  ogTitle: entry.title,
  description: entry.description,
  path: "/work/hosamane",
  type: "article",
  image: { url: hero.src, width: hero.width, height: hero.height, alt: hero.alt },
});

const sk = (i: number) => ({ "--sk-i": i }) as React.CSSProperties;
/** Body copy inside a ShowMore. */
const more = "max-w-[62ch] text-compact leading-relaxed text-muted";
const link = "text-foreground underline decoration-border-strong underline-offset-4 hover:text-accent";

/** Verdict stamp for a hypothesis: supported, partly, or added from the evidence. */
function Verdict({ verdict, i }: { verdict: string; i: number }) {
  const v = verdict.toLowerCase();
  const glyph = v.startsWith("added") ? <Spark className="h-5 w-5 text-accent" i={i} /> : v.startsWith("partly") || v.includes("inference") ? <Half className="h-5 w-5 text-muted" i={i} /> : <Tick className="h-5 w-5 text-foreground" i={i} />;
  return <span className="flex items-center gap-2 text-caption text-muted">{glyph}{verdict}</span>;
}

/** A plain term and detail list, for the facts kept inside a ShowMore. */
function Facts({ items }: { items: { term: string; detail: string }[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
      {items.map((f) => (
        <div key={f.term} className="border-t border-border pt-3">
          <dt className="text-caption text-muted">{f.term}</dt>
          <dd className="mt-1 text-compact">{f.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

const safeguards = [
  { doodle: "code", title: "Approvals the agent can't fake", text: "The server signs a short-lived token for that exact action when you tap. The model never sees the secret." },
  { doodle: "receipt", title: "Facts only from tools", text: "A reply with a figure no tool returned goes back for one rewrite, and the tests trace every figure." },
  { doodle: "prd", title: "Memory you can see", text: "The brief is a set of chips, each marked “you said” or “I assumed”, and you can remove any." },
];

const palette = [["#0F5F6B", "Primary"], ["#15181B", "Ink"], ["#FBFAF7", "Canvas"], ["#F3F0EA", "Surface"], ["#1D6F45", "Passed"], ["#8F5205", "Flag"], ["#B42318", "Never"]];

export default function HosamaneCase() {
  return (
    <article className="page-top">
      <header className="container-premium">
        <BackLink />
        <CaseKicker domain="Agentic AI" status="Design concept" />
        <h1 className="mt-3 max-w-[20ch]">Hosamane: an agent that does a good broker&apos;s legwork.</h1>
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted">{snap.summary}</p>
        <SnapshotFacts slug="hosamane" className="mt-6" />
        <div className="mt-8">
          <Link href="/hosamane" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-compact font-medium text-background hover:bg-accent">
            Try Hosamane
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
        </div>
        <figure className="mt-10">
          <div className="overflow-hidden rounded-2xl bg-surface shadow-[0_0_0_1px_var(--color-border),0_30px_80px_-40px_rgb(15_15_16/0.35)]">
            <Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} sizes="(min-width: 1440px) 1200px, 100vw" priority className="h-auto w-full" />
          </div>
          <figcaption className="mt-3 text-caption text-muted">
            Captured from the working prototype, which runs right here with 60 fictional listings. Listings, owners and builders are fictional; owners&apos; replies are simulated and nothing is sent to anyone.
          </figcaption>
        </figure>
        <ShowMore label="Show role, scope and numbers">
          <p className={more}>
            <span className="font-medium text-foreground">Hosamane</span> (Kannada for “new home”) is an agentic-first home search for Bengaluru. Describe your life once: the
            agent searches, checks, costs and asks owners, and never contacts anyone without your tap. I took it from desk research to a working agent.
          </p>
          <div className="mt-6"><Facts items={facts} /></div>
          <div className="mt-8"><StatTiles items={keyNumbers} /></div>
        </ShowMore>
      </header>

      <Section id="signal" eyebrow="00 · Signal and framing" title="Finding a home means trusting listings you can't check.">
        <DrawOnView className="grid grid-cols-2 gap-4 lg:grid-cols-4 [&>*]:min-w-0">
          {painPoints.map((p, i) => (
            <div key={p.title} className="sk-fade flex flex-col gap-3 rounded-2xl bg-surface p-5" style={sk(i)}>
              <Doodle name={p.doodle} className="h-12 w-12 text-foreground" i={i} />
              <h3 className="text-lg leading-snug">{p.title}</h3>
            </div>
          ))}
        </DrawOnView>
        <DrawOnView className="mt-10 max-w-[44ch]">
          <p className={caseLabel}>Design question</p>
          <p className="mt-3 text-[clamp(1.4rem,2.6vw,1.9rem)] leading-snug tracking-[-0.02em]">
            How might an agent do a good broker&apos;s legwork while you stay in control of{" "}
            <span className="relative inline-block">every commitment?<UnderlineMark className="absolute -bottom-2 left-0 h-3 w-full" i={4} /></span>
          </p>
        </DrawOnView>
        <ShowMore label="Show the four problems">
          <ul className="grid max-w-[62ch] gap-3 text-compact">
            {painPoints.map((p) => <li key={p.title}><span className="font-medium">{p.title}.</span> <span className="text-muted">{p.text}</span></li>)}
          </ul>
        </ShowMore>
      </Section>

      <Section id="brief" tone="tint" eyebrow="01 · Brief" title="Eight hypotheses, and what the evidence said." intro="Written before any research, with kill criteria. Anything not measured is labelled an assumption.">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] [&>*]:min-w-0">
          <DrawOnView className="grid gap-3 sm:grid-cols-2">
            {verdicts.map((v, i) => (
              <div key={v.h} className="sk-fade flex flex-col gap-2 rounded-2xl bg-background p-4 ring-1 ring-border ring-inset" style={sk(i)}>
                <p className="font-mono text-xs text-accent">{v.h}</p>
                <p className="text-compact">{v.text}</p>
                <Verdict verdict={v.verdict} i={i} />
              </div>
            ))}
          </DrawOnView>
          <DrawOnView className="flex flex-col gap-4 rounded-2xl bg-foreground p-6 text-background">
            <p className="font-mono text-xs uppercase tracking-[0.06em] opacity-70">The agent never</p>
            <ul className="grid gap-3">
              {neverList.map((n, i) => (
                <li key={n} className="flex gap-3 text-compact">
                  <Cross className="h-5 w-5 shrink-0 text-background" i={i} />
                  {n}
                </li>
              ))}
            </ul>
            <Doodle name="ban" className="mt-auto h-24 w-24 self-end text-background opacity-80" i={3} />
            <p className="text-caption opacity-70">Set before any design work, and enforced in the prototype&apos;s code.</p>
          </DrawOnView>
        </div>
      </Section>

      <Section id="research" eyebrow="02 · Research" title="300 reviews, 8 platforms, 15 Bengaluru questions.">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 [&>*]:min-w-0">
          <div>
            <h3 className="text-xl">What searchers complain about</h3>
            <div className="mt-6">
              <BarList
                items={reviewThemes.map((r) => ({ label: r.theme, value: r.pct, display: `${r.n} · ${r.pct}%` }))}
                max={100}
                highlight={[0, 1]}
                caption="128 searchers in a random sample of 300 India App Store reviews from 2024 on, across five apps. A review can have several themes."
              />
            </div>
          </div>
          <div className="grid content-start gap-4 rounded-2xl bg-surface p-6">
            <p className={caseLabel}>The finding that shaped the agent</p>
            <p className="text-[clamp(1.4rem,2.4vw,1.8rem)] leading-tight tracking-[-0.02em]">51 reviews mention a paid “relationship manager”. 43 are negative.</p>
            <Proportion part={43} whole={51} label="reviews of paid relationship managers are negative" />
            <p className="text-compact text-muted">So the agent shows everything it does, and asks before it acts.</p>
          </div>
        </div>
        <ShowMore label="Show method, rivals, city facts">
          <p className={more}>App Store reviews coded against a written codebook, three portals reviewed, 101 dated sources, and eleven key claims checked against their sources. People already pay for someone to do the legwork, and it fails on invisible work.</p>
          <h3 className="mt-10 text-xl">What exists, and what doesn&apos;t</h3>
          <div className="mt-6">
            <CompareMatrix columns={["India (5 platforms)", "Global references", "Hosamane"]} rows={matrix} caption="Competitor capabilities against Hosamane's design" />
          </div>
          <h3 className="mt-10 text-xl">Bengaluru facts that shaped the design</h3>
          <div className="mt-6">
            <StatTiles items={cityFacts.map((f) => ({ value: f.figure, label: f.text }))} cols="sm:grid-cols-2 lg:grid-cols-3" />
          </div>
          <p className="mt-4 text-caption text-muted">Sources: Karnataka Stamps and Registration, Karnataka RERA, RBI, Anarock, TomTom and Bengaluru Traffic Police, and reporting in Asianet and Business Today, all dated in the project&apos;s research file.</p>
        </ShowMore>
      </Section>

      <Section id="people" tone="tint" eyebrow="02 · Research · people" title="Who it's for, and who it must not serve." intro="Three proto-personas built from the reviews and market facts above. They are assumptions until interviews replace them.">
        <DrawOnView className="grid grid-cols-3 gap-3 sm:gap-5 [&>*]:min-w-0">
          {personas.map((p, i) => (
            <figure key={p.name} className="sk-fade m-0 grid content-start gap-2" style={sk(i)}>
              <div className="flex h-40 items-end justify-center overflow-hidden rounded-2xl bg-background px-2 pt-3 ring-1 ring-border ring-inset sm:h-52">
                {p.figures.map((f, n) => (
                  <Image key={f.src} src={f.src} alt={f.alt} width={850} height={1200} unoptimized className={`h-36 w-auto sm:h-48 ${n > 0 ? "-ml-10" : ""}`} />
                ))}
              </div>
              <figcaption>
                <p className="text-compact font-medium">{p.name}</p>
                <p className="text-caption text-muted">{p.role}</p>
              </figcaption>
            </figure>
          ))}
        </DrawOnView>
        <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-2xl border border-dashed border-border-strong bg-background p-4 text-compact">
          <span className="font-mono text-xs uppercase tracking-[0.06em] text-muted">Anti-persona</span>
          <span className="font-medium">{antiPersona.name}</span>
        </p>
        <ShowMore label="Show the three proto-personas">
          <div className="grid gap-5 md:grid-cols-3 [&>*]:min-w-0">
            {personas.map((p, i) => <PersonaCard key={p.name} persona={p} i={i * 3} />)}
          </div>
          <p className={`mt-6 ${more}`}><span className="font-medium text-foreground">{antiPersona.name}.</span> {antiPersona.text}</p>
        </ShowMore>
      </Section>

      <Section id="journey" eyebrow="02 · Research · today's journey" title="Seven steps, and where each one hurts." intro="Rohan's search as it works today, from the evidence.">
        <JourneyMap stages={journey.map((j) => ({ ...j, today: "" }))} />
        <ShowMore label="Show each step today">
          <p className={more}>Each step leaves an opening the agent is designed for.</p>
          <ul className="mt-4 grid max-w-[62ch] gap-2 text-compact">
            {journey.map((j) => <li key={j.stage}><span className="font-medium">{j.stage}:</span> <span className="text-muted">{j.today}</span></li>)}
          </ul>
        </ShowMore>
      </Section>

      <Section id="psychology" tone="tint" eyebrow="03 · Psychology mapping" title="Findings become constraints.">
        <FlowRows head={["Finding", "Principle", "Decision"]} rows={psychology.map((p) => [p.finding, p.principle, p.decision])} emphasis={2} />
      </Section>

      <Section id="architecture" eyebrow="04 · Paradigm gate and architecture" title="Agentic-first, but only with receipts and approvals." intro="Agentic-first won on effort, vague needs and shortlisting, and holds on trust only because every fact has a source and nothing contacts a person without approval.">
        <div className="grid gap-16 [&>*]:min-w-0">
          <div>
            <h3 className="text-xl">One turn of the agent</h3>
            <div className="mt-6 rounded-2xl bg-surface p-5 md:p-8">
              <AgentSystem steps={systemSteps} caption="Claude only chooses tools and words the reply. Everything that keeps people safe runs in code, every time." />
            </div>
          </div>
          <div>
            <h3 className="text-xl">What the agent may do</h3>
            <p className="mt-2 max-w-[60ch] text-compact text-muted">19 typed tools, by how much they need from you.</p>
            <div className="mt-6"><Ladder rungs={ladder.map((r) => ({ ...r, note: r.tone === "never" ? "No tool exists." : "" }))} /></div>
          </div>
          <div className="max-w-[40rem]">
            <h3 className="text-xl">Four paradigms, scored</h3>
            <div className="mt-6">
              <BarList items={paradigmScores.map((p) => ({ label: p.name, value: p.score, display: `${p.score} / 30` }))} max={30} highlight={[3]} caption="Six criteria from the research, 5 points each. Design judgements, not measurements." />
            </div>
          </div>
        </div>
        <ShowMore label="Show rungs and safeguards">
          <p className={more}>Tools that pay, sign, take ID documents, reveal phone numbers or export in bulk don&apos;t exist.</p>
          <ul className="mt-4 grid max-w-[62ch] gap-1.5 text-compact">
            {ladder.map((r) => <li key={r.level}><span className="font-medium">{r.level}:</span> <span className="text-muted">{r.note}</span></li>)}
          </ul>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {safeguards.map((c, i) => (
              <div key={c.title} className="flex flex-col gap-3 rounded-2xl bg-surface p-5">
                <Doodle name={c.doodle} className="h-10 w-10 shrink-0 text-foreground" i={i} />
                <h4 className="text-lg">{c.title}</h4>
                <p className="text-compact text-muted">{c.text}</p>
              </div>
            ))}
          </div>
        </ShowMore>
      </Section>

      <Section id="screens" tone="tint" eyebrow="05 · Interface" title="Two journeys, four screen sizes." intro="Rohan renting with a flatmate; Meera and Karthik buying their first home.">
        <DeviceJourney chapters={chapters.map((c) => ({ ...c, body: "" }))} devices={devices} />
        <p className="mt-10 text-caption text-muted">Every screen is a capture of the working prototype, made with the scripted planner so the screens repeat exactly. <Link href="/hosamane" className={link}>Try the live agent</Link> to see it with Claude.</p>
        <ShowMore label="Show each chapter's story">
          <ol className="grid max-w-[62ch] gap-4 text-compact">
            {chapters.map((c) => (
              <li key={c.n}>
                <p className="font-medium">{c.n} · {c.title}</p>
                <p className="mt-1 text-muted">{c.body}</p>
              </li>
            ))}
          </ol>
        </ShowMore>
      </Section>

      <Section id="system" eyebrow="05 · Wireframes and design system" title="Same build, two levels of finish." intro="The wireframes are the same screens with a greyscale theme switched on, so the comparison is honest.">
        <ul className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {wireCompare.map((w) => (
            <li key={w.step} className="grid gap-2">
              <p className="text-caption text-muted">{w.label}</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="overflow-hidden rounded-[14px] ring-1 ring-border"><Image src={w.wire.src} alt={w.wire.alt} width={w.wire.width} height={w.wire.height} sizes="(min-width: 1024px) 140px, 25vw" className="h-auto w-full" /></div>
                <div className="overflow-hidden rounded-[14px] ring-1 ring-border"><Image src={w.final.src} alt={w.final.alt} width={w.final.width} height={w.final.height} sizes="(min-width: 1024px) 140px, 25vw" className="h-auto w-full" /></div>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <h3 className="text-xl">Calm ledger</h3>
          <ul className="mt-4 flex flex-wrap gap-3">
            {palette.map(([hex, name]) => (
              <li key={hex} className="grid gap-1 text-caption text-muted"><span aria-hidden="true" className="block h-12 w-16 rounded-lg ring-1 ring-border" style={{ background: hex }} />{name}<span className="font-mono text-xs">{hex}</span></li>
            ))}
          </ul>
        </div>
        <ShowMore label="Show colour and type">
          <p className={more}>Deep teal and warm sand, distinct from the red, blue and purple portals, and unhurried where they use urgency. Every text pair is 5.3:1 or better; control borders are 4.0:1.</p>
          <h3 className="mt-8 text-xl">Poppins, by Indian Type Foundry</h3>
          <p className={`mt-2 ${more}`}>A geometric sans from an Ahmedabad foundry, with Latin and Devanagari, so Hindi replies can share the family. Kannada will need a companion face. Three weights: regular, medium and semibold.</p>
        </ShowMore>
      </Section>

      <Section id="validate" tone="tint" eyebrow="06 · Validate" title={`${validation.evals.passed} of ${validation.evals.total} agent tests, ${validation.a11y.clean} of ${validation.a11y.total} accessible states.`} intro="Measured on the prototype, with a scripted planner as the baseline.">
        <StatTiles items={validation.tiles} />
        <ShowMore label="Show test groups and catches">
          <p className={more}>{validation.evals.model.name} plans each turn; guardrails, approvals and output checks stay in code. The scripted planner runs the same tests.</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 [&>*]:min-w-0">
            <div>
              <h3 className="text-xl">Each group, both planners</h3>
              <table className="mt-5 w-full border-collapse text-left text-compact">
                <caption className="sr-only">Agent test results by group</caption>
                <thead><tr className="border-b border-border"><th scope="col" className="py-2.5 pr-4 text-caption font-normal text-muted">Group</th><th scope="col" className="py-2.5 pr-4 text-caption font-normal text-muted">Scripted</th><th scope="col" className="py-2.5 text-caption font-normal text-accent">Claude</th></tr></thead>
                <tbody>
                  {validation.evals.groups.map((g) => (
                    <tr key={g.name} className="border-b border-border last:border-0">
                      <th scope="row" className="py-2.5 pr-4 align-top font-medium">{g.name}</th>
                      <td className="py-2.5 pr-4 align-top whitespace-nowrap tabular-nums text-muted">{g.scripted}</td>
                      <td className="py-2.5 align-top whitespace-nowrap tabular-nums">{g.model}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-caption text-muted">{validation.evals.model.runs} consecutive runs with Claude, same results each time. Top-5 results meeting every hard constraint: {validation.evals.top5}.</p>
            </div>
            <div>
              <h3 className="text-xl">What the tests caught</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {validation.caught.map((c, i) => (
                  <div key={c.title} className="flex flex-col gap-2 rounded-2xl bg-background p-5 ring-1 ring-border ring-inset">
                    <Doodle name={c.doodle} className="h-9 w-9 text-foreground" i={i} />
                    <h4 className="text-[1.0625rem]">{c.title}</h4>
                    <p className="text-compact text-muted">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ShowMore>
      </Section>

      <Section id="next" eyebrow="What I'd do next" title="Put it in front of people." intro="A fast-track use case: no interviews or usability tests yet. These are planned, not run.">
        <StepStrip steps={nextSteps.map((s) => ({ label: s.label, title: s.title, doodle: <Doodle name={s.doodle} className="h-12 w-12" /> }))} />
        <ShowMore label="Show what each step covers">
          <ul className="grid max-w-[62ch] gap-2 text-compact">
            {nextSteps.map((s) => <li key={s.title}><span className="font-medium">{s.title}.</span> <span className="text-muted">{s.text}</span></li>)}
          </ul>
        </ShowMore>
        <p className="mt-10 text-compact text-muted">Related: <Link href="/process" className={link}>the process this follows</Link> · <Link href="/work/agentic-inventory" className={link}>MW-Inventory, another agent I designed and built</Link></p>
      </Section>

      <CaseCta title="Designing an agent people need to trust?" />
    </article>
  );
}
