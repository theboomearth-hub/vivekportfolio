import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import { caseStudy } from "@/lib/work/index";
import { snapshot } from "@/lib/work/snapshots";
import { BackLink, CaseCta, CaseKicker, NumberedGrid, Section, ShowMore, caseLabel } from "@/components/case/CaseParts";
import { SnapshotFacts } from "@/components/case/Snapshot";
import AlarmFlood from "@/components/case/takt/AlarmFlood";
import AssetExplorer from "@/components/case/takt/AssetExplorer";
import IADecision from "@/components/case/takt/IADecision";
import LineScene from "@/components/case/takt/LineScene";
import NightTrend from "@/components/case/takt/NightTrend";
import ThreePaths from "@/components/case/takt/ThreePaths";
import ObjectModel from "@/components/case/takt/ObjectModel";
import TreeTest from "@/components/case/takt/TreeTest";
import { BarList, StatTiles } from "@/components/sketch/charts";
import Doodle from "@/components/sketch/Doodle";
import DrawOnView from "@/components/sketch/DrawOnView";
import { CompareMatrix, FlowRows, StepStrip } from "@/components/sketch/flows";
import { Cross, Tick } from "@/components/sketch/glyphs";
import { UnderlineMark } from "@/components/sketch/marks";
import PersonaCard from "@/components/sketch/PersonaCard";
import { Ladder, Pipeline, StackDiagram } from "@/components/sketch/structures";
import {
  conditions, customer, decision, displayLevels, facts, flow, gates, goals, keyNumbers, ladder, landscape, lenses, marketFacts,
  metrics, navModel, naming, nextSteps, nonGoals, objectModel, painPoints, personas, relations, rice, risks, roadmap, roleHomes,
  scenario, sources, standardTiles, standards, validationPlan,
} from "@/lib/work/takt";

const entry = caseStudy("takt")!;
const snap = snapshot("takt")!;
export const metadata: Metadata = pageMeta({
  title: entry.seoTitle,
  ogTitle: entry.title,
  category: "Industry 4.0",
  description: entry.description,
  path: "/work/takt",
  type: "article",
});

const sk = (i: number) => ({ "--sk-i": i }) as React.CSSProperties;
/** Body copy inside a ShowMore. */
const more = "max-w-[62ch] text-compact leading-relaxed text-muted";

function Table({ head, rows, caption }: { head: string[]; rows: (string | number)[][]; caption: string }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0" tabIndex={0} role="region" aria-label={`${caption}, scrolls sideways`}>
      <table className="w-full min-w-[640px] border-collapse text-left text-compact">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-border-strong">{head.map((h) => <th key={h} scope="col" className="py-3 pr-4 text-caption font-normal text-muted">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-border last:border-0">
              {r.map((c, j) => (j === 0 ? <th key={j} scope="row" className="py-3 pr-4 align-top font-medium">{c}</th> : <td key={j} className="py-3 pr-4 align-top text-muted">{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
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

/** Where Takt sits in the ISA-95 levels. The drawing shows names, tags and systems; the one-line texts sit in the ShowMore. */
const stack = [
  { name: "Level 4 · Business", text: "ERP: orders, stock, finance.", tag: "Takt reads", items: ["SAP or similar"], doodle: <Doodle name="receipt" className="h-10 w-10" i={1} /> },
  { name: "Level 3 · Operations", text: "MES, maintenance, quality and the historian.", tag: "Takt reads · drafts work orders", accent: true, items: ["MES", "CMMS", "Historian"], doodle: <Doodle name="system" className="h-10 w-10" i={2} /> },
  { name: "Level 2 · Supervision", text: "SCADA and the operator panels on each line.", tag: "Takt reads", items: ["SCADA", "HMI"], doodle: <Doodle name="windows" className="h-10 w-10" i={3} /> },
  { name: "Level 1 · Control", text: "PLCs, drives and sensors.", tag: "Takt reads, through a gateway", items: ["OPC UA", "MQTT"], doodle: <Doodle name="code" className="h-10 w-10" i={4} /> },
  { name: "Level 0 · The process", text: "Presses, robots, ovens: the physical plant.", tag: "Never touched", doodle: <Doodle name="factory" className="h-10 w-10" /> },
];

const VALIDATION_DOODLE: Record<string, string> = { "Tree test": "approach", "First-click test": "cursor", "Night-shift shadowing": "clock", "Pilot metrics": "data" };
const NEXT_DOODLE = ["windows", "ban", "chat", "team"];

export default function TaktCase() {
  return (
    <article className="page-top">
      <header className="container-premium">
        <BackLink />
        <CaseKicker domain="Industry 4.0" status="Design concept" />
        <h1 className="mt-3 max-w-[20ch]">Takt: one picture of four factories.</h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted">{snap.summary}</p>
        <SnapshotFacts slug="takt" className="mt-6" />
        <div className="mt-10 pb-10"><LineScene /></div>
      </header>

      <Section id="scenario" eyebrow="00 · The thread" title="The night Line 3 stopped." intro="One incident, followed from the first sign to the morning meeting, today and with Takt. Times are a scenario, not a measurement.">
        <p className="-mt-6 mb-10 text-caption text-muted">Kaveri Auto Parts, its plants, people and incident are fictional.</p>
        <h3 className="text-xl">The signal nobody was watching</h3>
        <div className="mt-6"><NightTrend /></div>
        <div className="mt-8">
          <StatTiles cols="sm:grid-cols-3" items={[
            { value: "1 h 51 → 56 min", label: "Downtime", note: "Scenario estimate" },
            { value: "38 → 1", label: "Alarms the operator has to read" },
            { value: "86 → 21 min", label: "From stop to known cause", note: "Scenario estimate" },
          ]} />
        </div>
        <ShowMore label="Show the full timeline">
          <p className={more}>The drift started 34 minutes before the stop. Takt compares each signal with its own normal band, so a creeping change becomes a quiet flag, not another alarm. Every section below designs one part of the right-hand column.</p>
          <div className="mt-6"><FlowRows head={["Time", "Today", "With Takt"]} rows={scenario} emphasis={2} /></div>
        </ShowMore>
      </Section>

      <Section id="problem" tone="tint" eyebrow="01 · Problem and opportunity" title="Four plants, six systems, no shared names.">
        <DrawOnView className="grid grid-cols-2 gap-4 lg:grid-cols-4 [&>*]:min-w-0">
          {painPoints.map((p, i) => (
            <div key={p.title} className="sk-fade flex flex-col gap-3 rounded-2xl bg-background p-5 ring-1 ring-border ring-inset" style={sk(i)}>
              <Doodle name={p.doodle} className="h-12 w-12 text-foreground" i={i} />
              <h3 className="text-lg leading-snug">{p.title}</h3>
            </div>
          ))}
        </DrawOnView>
        <DrawOnView className="mt-12 max-w-[44ch]">
          <p className={caseLabel}>Design question</p>
          <p className="mt-3 text-title leading-snug tracking-[-0.02em]">
            How might one model of four plants let anyone on any shift find, understand and act on what&apos;s happening,{" "}
            <span className="relative inline-block">in words they already use?<UnderlineMark className="absolute -bottom-2 left-0 h-3 w-full" i={4} /></span>
          </p>
        </DrawOnView>
        <ShowMore label="Show problems and market">
          <ul className="grid max-w-[62ch] gap-3 text-compact">
            {painPoints.map((p) => <li key={p.title}><span className="font-medium">{p.title}.</span> <span className="text-muted">{p.text}</span></li>)}
          </ul>
          <p className={`mt-8 ${caseLabel}`}>Why it&apos;s worth solving</p>
          <div className="mt-4"><StatTiles items={marketFacts} /></div>
          <p className="mt-3 text-caption text-muted">Industry figures are sourced at the end of the page.</p>
          <div className="mt-8"><Facts items={customer} /></div>
        </ShowMore>
      </Section>

      <Section id="framing" eyebrow="02 · Product framing" title="Read, link and explain. Never control.">
        <h3 className="text-xl">Where it sits</h3>
        <div className="mt-6">
          <StackDiagram layers={stack.map((l) => ({ ...l, text: "" }))} />
        </div>
        <DrawOnView className="mt-8 max-w-[52ch]">
          <p className={caseLabel}>The rule</p>
          <p className="mt-3 text-subtitle leading-snug tracking-[-0.015em]">Takt reads every level, writes only drafted work orders at level 3 after a person approves, and writes nothing below.</p>
        </DrawOnView>
        <ShowMore label="Show goals, metrics, landscape">
          <p className={more}>Takt doesn&apos;t replace the historian, MES or ERP. It is the layer that names, links and explains what they already hold.</p>
          <ul className="mt-4 grid max-w-[62ch] gap-1.5 text-compact">
            {stack.map((l) => <li key={l.name}><span className="font-medium">{l.name}:</span> <span className="text-muted">{l.text}</span></li>)}
          </ul>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="grid content-start gap-3 rounded-2xl bg-accent-light/40 p-6">
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-accent">Goals</p>
              <ul className="grid gap-2.5">{goals.map((g, i) => <li key={g} className="flex gap-3 text-compact"><Tick className="h-5 w-5 shrink-0 text-accent" i={i} />{g}</li>)}</ul>
            </div>
            <div className="grid content-start gap-3 rounded-2xl bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted">Not goals</p>
              <ul className="grid gap-2.5">{nonGoals.map((g, i) => <li key={g} className="flex gap-3 text-compact text-muted"><Cross className="h-5 w-5 shrink-0" i={i + 2} />{g}</li>)}</ul>
            </div>
          </div>
          <h3 className="mt-10 text-xl">How we&apos;d know it works</h3>
          <p className={`mt-2 ${more}`}>One north star the business feels, inputs the team can move, and guardrails that stop Takt adding noise. Targets are hypotheses for a one-plant pilot.</p>
          <div className="mt-6"><Table caption="Success metrics" head={["Metric", "Kind", "Pilot target", "Why this one"]} rows={metrics.map((m) => [m.name, m.kind, m.target, m.why])} /></div>
          <h3 className="mt-10 text-xl">Against what&apos;s out there</h3>
          <div className="mt-6"><CompareMatrix columns={landscape.columns} rows={landscape.rows} caption="My reading of each category of product, not a review of any vendor" /></div>
        </ShowMore>
      </Section>

      <Section id="people" tone="tint" eyebrow="03 · People" title="Six roles, one machine, six different questions.">
        <DrawOnView className="grid grid-cols-3 gap-3 lg:grid-cols-6 [&>*]:min-w-0">
          {personas.map((p, i) => (
            <figure key={p.name} className="sk-fade m-0 grid content-start gap-2" style={sk(i)}>
              <div className="flex h-36 items-end justify-center overflow-hidden rounded-2xl bg-background px-2 pt-3 ring-1 ring-border ring-inset">
                <Image src={p.figures[0].src} alt={p.figures[0].alt} width={850} height={1200} unoptimized className="h-32 w-auto" />
              </div>
              <figcaption>
                <p className="text-compact font-medium">{p.name}</p>
                <p className="text-caption leading-snug text-muted">{p.role}</p>
              </figcaption>
            </figure>
          ))}
        </DrawOnView>
        <p className="mt-4 text-caption text-muted">Proto-personas from desk research and two years of designing IIoT products. Assumptions until night-shift interviews replace them.</p>
        <ShowMore label="Show the six proto-personas">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {personas.map((p, i) => <PersonaCard key={p.name} persona={p} i={i} />)}
          </div>
          <p className={`mt-10 ${caseLabel}`}>Designing for the floor, not the office</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
            {conditions.map((c, i) => (
              <div key={c.title} className="flex flex-col gap-2.5 rounded-2xl bg-background p-5 ring-1 ring-border ring-inset">
                <Doodle name={c.doodle} className="h-10 w-10 text-foreground" i={i} />
                <h4 className="text-lg">{c.title}</h4>
                <p className="text-compact text-muted">{c.text}</p>
              </div>
            ))}
          </div>
        </ShowMore>
      </Section>

      <Section id="research" eyebrow="04 · Research" title="Four standards the floor already runs on." intro="Desk research: the industry standards that plants, integrators and auditors already use. Takt follows them rather than inventing its own words.">
        <DrawOnView className="grid grid-cols-2 gap-4 lg:grid-cols-4 [&>*]:min-w-0">
          {standardTiles.map((s, i) => (
            <div key={s.name} className="sk-fade flex flex-col gap-3 rounded-2xl bg-surface p-5" style={sk(i)}>
              <Doodle name={s.doodle} className="h-12 w-12 text-foreground" i={i} />
              <p className="font-mono text-sm text-accent">{s.name}</p>
              <p className="text-lg leading-snug">{s.gives}</p>
            </div>
          ))}
        </DrawOnView>
        <ShowMore label="Show what each standard changes">
          <FlowRows head={["Standard", "What it says", "What it changes in Takt"]} rows={standards} emphasis={2} />
        </ShowMore>
      </Section>

      <Section id="ia" tone="tint" eyebrow="05 · Information architecture" title="One robot, five ways to look for it." intro="The same machine belongs to several hierarchies at once, and every role thinks in a different one.">
        <h3 className="text-xl">What exists, and how it connects</h3>
        <div className="mt-6"><ObjectModel groups={objectModel} relations={relations} /></div>

        <div className="mt-16">
          <h3 className="text-xl">One robot, three paths</h3>
          <div className="mt-6"><ThreePaths /></div>
          <ShowMore label="Show all five lenses">
            <p className={more}>The hard part of a factory platform isn&apos;t the charts: it&apos;s the hierarchies. Operators walk to it, quality engineers reach it through the process, maintenance through its type. Three trails, one object at the end, never a copy.</p>
            <div className="mt-6"><FlowRows head={["Lens", "Who thinks this way", "WR-04 in this lens", "Why it matters"]} rows={lenses.map((l) => [l.name, l.who, l.path, l.why])} emphasis={2} /></div>
          </ShowMore>
        </div>

        <div className="mt-16">
          <h3 className="text-xl">The decision</h3>
          <div className="mt-6"><IADecision context={decision.context} options={decision.options} choice={decision.choice} result={decision.result} /></div>
        </div>

        <div className="mt-16">
          <h3 className="text-xl">Try the plant model</h3>
          <div className="mt-6"><AssetExplorer /></div>
        </div>

        <div className="mt-16">
          <h3 className="text-xl">One name per signal</h3>
          <DrawOnView className="mt-6 grid grid-cols-3 gap-2 lg:grid-cols-6">
            {naming.map((n, i) => (
              <div key={n.part} className="sk-fade grid gap-1.5 rounded-xl bg-background p-4 ring-1 ring-border ring-inset" style={sk(i)}>
                <p className={`font-mono text-lg ${n.part === "AX2M" || n.part === "VIB_RMS" ? "text-accent" : ""}`}>{n.part}</p>
                <p className="text-sm font-medium">{n.means}</p>
              </div>
            ))}
          </DrawOnView>
          <p className="mt-3 font-mono text-sm text-muted [overflow-wrap:anywhere]">PUN.<wbr />BDY.<wbr />L3.<wbr />WR04.<wbr />AX2M.<wbr />VIB_RMS · kaveri/<wbr />pune/<wbr />body-shop/<wbr />line-3/<wbr />wr-04/<wbr />axis-2-servo-motor/<wbr />vib-rms</p>
        </div>

        <div className="mt-16">
          <h3 className="text-xl">Screens follow ISA-101&apos;s four levels</h3>
          <div className="mt-6"><StackDiagram layers={displayLevels.map((d, i) => ({ name: d.name, text: "", items: d.items, accent: i === 3 }))} /></div>
        </div>

        <ShowMore label="Show naming, menus, role homes">
          <p className={more}>Switch the view and the tree re-sorts; open a machine and its three paths stay side by side. Search works on names, codes and lines, the way people actually ask.</p>
          <p className={`mt-4 ${more}`}>Every signal gets a dotted name that people can read and a path in the plant&apos;s unified namespace that systems can subscribe to. Both come from the hierarchy, so neither is typed by hand.</p>
          <ul className="mt-4 grid max-w-[62ch] gap-1.5 text-compact">
            {naming.map((n) => <li key={n.part}><span className="font-mono">{n.part}</span> <span className="text-muted">· {n.means}: {n.rule}</span></li>)}
          </ul>
          <h3 className="mt-10 text-xl">ISA-101&apos;s four levels, in Takt</h3>
          <ul className="mt-4 grid max-w-[62ch] gap-1.5 text-compact">
            {displayLevels.map((d) => <li key={d.name}><span className="font-medium">{d.name}:</span> <span className="text-muted">{d.text}</span></li>)}
          </ul>
          <h3 className="mt-10 text-xl">Navigation in three layers</h3>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {navModel.map((n) => (
              <div key={n.level} className="grid content-start gap-2 rounded-2xl bg-background p-5 ring-1 ring-border ring-inset">
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-accent">{n.level}</p>
                <p className="text-compact">{n.text}</p>
                <ul className="flex flex-wrap gap-1.5">{n.items.map((it) => <li key={it} className="rounded-md bg-surface px-2 py-1 text-caption">{it}</li>)}</ul>
              </div>
            ))}
          </div>
          <h3 className="mt-10 text-xl">A home for each role</h3>
          <p className={`mt-2 ${more}`}>Same model, different front door: each home opens on the question that role asks first.</p>
          <div className="mt-6"><Table caption="Role homes" head={["Role", "Home", "The first question it answers"]} rows={roleHomes} /></div>
        </ShowMore>
      </Section>

      <Section id="tree-test" eyebrow="06 · Tree test" title="Does location-first beat department-first?" intro="Try it: both structures, in a random order.">
        <TreeTest />
      </Section>

      <Section id="flow" tone="tint" eyebrow="07 · End to end" title="From a creeping vibration to the morning meeting.">
        <Pipeline stages={flow} />
        <div className="mt-16">
          <h3 className="text-xl">38 alarms, one incident</h3>
          <div className="mt-6"><AlarmFlood /></div>
        </div>
        <div className="mt-16">
          <h3 className="text-xl">How far the copilot goes</h3>
          <p className="mt-2 max-w-[62ch] text-compact text-muted">It explains and drafts freely, acts only after a named person approves, and never touches the machine.</p>
          <div className="mt-6"><Ladder rungs={ladder.map((r) => ({ ...r, note: "" }))} /></div>
          <ShowMore label="Show each rung">
            <ul className="grid max-w-[62ch] gap-1.5 text-compact">
              {ladder.map((r) => <li key={r.level}><span className="font-medium">{r.level}:</span> <span className="text-muted">{r.note}</span></li>)}
            </ul>
            <p className={`mt-4 ${more}`}>On a plant floor, the last rung is not negotiable.</p>
          </ShowMore>
        </div>
      </Section>

      <Section id="roadmap" eyebrow="08 · Priorities and roadmap" title="Names first, prediction last.">
        <h3 className="text-xl">RICE, for a one-plant pilot</h3>
        <div className="mt-6 max-w-[48rem]">
          <BarList items={rice.map((r) => ({ label: r.feature, value: r.score }))} highlight={[0]} caption="Estimates, not data: the point is the order they produce." />
        </div>
        <div className="mt-16">
          <h3 className="text-xl">Three releases, each with a gate</h3>
          <div className="mt-6"><Pipeline stages={roadmap} /></div>
        </div>
        <ShowMore label="Show inputs, gates, risks">
          <p className={more}>Reach in people per quarter, impact from 0.25 to 3, confidence in percent, effort in person-months. The copilot scores low on confidence, not value: it&apos;s only as good as the model and the names under it. So it ships second.</p>
          <div className="mt-6"><Table caption="RICE scores" head={["Feature", "Reach", "Impact", "Confidence", "Effort", "Score"]} rows={rice.map((r) => [r.feature, r.reach, r.impact, `${r.confidence}%`, r.effort, r.score])} /></div>
          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {gates.map((g, i) => (
              <li key={g} className="grid content-start gap-2 rounded-2xl bg-surface p-5">
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-accent">{["Gate 1", "Gate 2", "Kill criterion"][i]}</p>
                <p className="text-compact">{g}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 text-xl">Risks, and what we do about them</h3>
          <div className="mt-6"><Table caption="Risks and mitigations" head={["Risk", "Mitigation"]} rows={risks} /></div>
        </ShowMore>
      </Section>

      <Section id="validate" tone="tint" eyebrow="09 · Validation" title="How we'd know, before and after the pilot.">
        <DrawOnView className="grid grid-cols-2 gap-4 lg:grid-cols-4 [&>*]:min-w-0">
          {validationPlan.map((v, i) => (
            <div key={v.title} className="sk-fade flex flex-col gap-3 rounded-2xl bg-background p-5 ring-1 ring-border ring-inset" style={sk(i)}>
              <Doodle name={VALIDATION_DOODLE[v.title] ?? "approach"} className="h-12 w-12 text-foreground" i={i} />
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="text-lg leading-snug">{v.title}</h3>
            </div>
          ))}
        </DrawOnView>
        <ShowMore label="Show the pass marks">
          <NumberedGrid items={validationPlan.map((v) => ({ title: v.title, body: v.body }))} cols="md:grid-cols-2" />
        </ShowMore>
      </Section>

      <Section id="next" eyebrow="10 · Next" title="What comes after the architecture.">
        <StepStrip steps={nextSteps.map((s, i) => ({ label: s.label, title: s.title, doodle: <Doodle name={NEXT_DOODLE[i]} className="h-12 w-12" i={i} /> }))} />
        <ShowMore label="Show the steps, sources and role">
          <ul className="grid max-w-[62ch] gap-2 text-compact">
            {nextSteps.map((s) => <li key={s.label}><span className="font-medium">{s.title}.</span> <span className="text-muted">{s.text}</span></li>)}
          </ul>
          <p className={`mt-8 ${caseLabel}`}>Sources</p>
          <ul className="mt-3 grid gap-2 text-compact">
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline decoration-border-strong underline-offset-4 hover:text-accent">{s.label}</a>
              </li>
            ))}
          </ul>
          <p className={`mt-8 ${caseLabel}`}>Role, scope and numbers</p>
          <div className="mt-3"><Facts items={facts} /></div>
          <div className="mt-8"><StatTiles items={keyNumbers} /></div>
        </ShowMore>
      </Section>

      <CaseCta title="Have a factory full of data and no shared names?" />
    </article>
  );
}
