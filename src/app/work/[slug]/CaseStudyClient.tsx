import Link from "next/link";
import { Section } from "@/components/Section";
import { ShowMore } from "@/components/case/CaseParts";
import { SnapshotFacts } from "@/components/case/Snapshot";
import Doodle from "@/components/sketch/Doodle";
import { StepStrip } from "@/components/sketch/flows";
import { Tick } from "@/components/sketch/glyphs";
import { DecisionTree } from "@/components/sketch/structures";
import { projectData } from "@/lib/work/project-data";
import { snapshot } from "@/lib/work/snapshots";

/*
 * The template for case studies that have no screens yet. Visual first and short to read: the 30-second version
 * (one sentence, chips, résumé numbers), the case as problem → approach → result, the approach drawn as a flow,
 * the features as cards and the results as ticks. The full write-up, the decision records and the hindsight stay
 * on the page behind "Show" buttons, so nothing is lost and nothing loads hidden on scroll.
 */

/** The first sentence; when it runs long, the clause before the first dash or semicolon. */
function lead(text: string, maxWords = 24): string {
  const first = text.split(/(?<=[.!?])\s/)[0].trim();
  if (first.split(/\s+/).length <= maxWords) return first;
  const clause = first.split(/\s[—–]\s|;\s/)[0].trim();
  if (clause.split(/\s+/).length <= maxWords) return clause.replace(/[,:]$/, "") + ".";
  return first.split(/\s+/).slice(0, maxWords).join(" ") + "…";
}

/** The part of a line before " — ". */
const head = (text: string) => text.split(/\s[—–]\s/)[0].trim();

/** Hand-drawn marks for the feature cards, in turn. */
const MARKS = ["layers", "system", "shield", "data", "access", "clock", "code", "chat"];

const eyebrow = "font-mono text-xs uppercase tracking-[0.06em] text-accent";

/** The approach as a flow of short steps, wrapping to the column's width. */
function FlowSteps({ steps }: { steps: string[] }) {
  return (
    <div className="@container">
      <ol className="grid gap-3 @lg:grid-cols-2 @3xl:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s} className="relative flex min-h-24 items-start gap-3 rounded-2xl bg-surface p-4 ring-1 ring-border ring-inset">
            <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground font-mono text-xs text-background">
              {i + 1}
            </span>
            <p className="pt-1 text-compact leading-snug font-medium">{s}</p>
            {i < steps.length - 1 && (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="absolute right-3 bottom-3 h-4 w-4 text-muted" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function CaseStudyClient({ slug }: { slug: string }) {
  const project = projectData[slug];
  const snap = snapshot(slug);

  if (!project) {
    return (
      <div className="min-h-screen page-top text-center">
        <h1 className="mb-4">Project not found</h1>
        <Link href="/" className="text-accent hover:underline">
          Back to home
        </Link>
      </div>
    );
  }

  const steps = snap?.steps ?? project.approach.map((a) => lead(head(a), 8));

  return (
    <div className="min-h-screen page-top">
      {/* The 30-second version */}
      <Section first>
        <Link href="/work" className="mb-6 inline-flex items-center gap-2 py-2.5 text-sm text-muted transition-colors hover:text-foreground">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M13 8H3M3 8L7 4M3 8L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All work
        </Link>
        <div className="max-w-4xl">
          <p className={`${eyebrow} mb-4`}>{project.category}</p>
          <h1 className="mb-6">{project.title}</h1>
          <p className="max-w-[60ch] text-lg leading-relaxed text-muted">{snap?.summary ?? lead(project.heroDesc, 40)}</p>
          <SnapshotFacts slug={slug} className="mt-8" />
        </div>
      </Section>

      {/* The case at a glance: challenge → approach → impact */}
      <Section className="!pt-0">
        <StepStrip
          steps={[
            { label: "The problem", title: lead(project.challenge), doodle: <Doodle name="tangle" className="h-12 w-12" />, href: "#approach" },
            { label: `The approach · ${steps.length} steps`, title: steps[0], doodle: <Doodle name="approach" className="h-12 w-12" i={1} />, href: "#approach" },
            { label: "The result", title: lead(head(project.impact[0]), 16), doodle: <Doodle name="rise" className="h-12 w-12" i={2} />, href: "#impact" },
          ]}
        />
      </Section>

      {/* The approach, drawn as a flow */}
      <Section id="approach">
        <p className={eyebrow}>How it was done</p>
        <h2 className="mt-2.5 mb-8 max-w-[24ch]">{steps.length} steps, from the problem to the design.</h2>
        <FlowSteps steps={steps} />
        <ShowMore label="Show the problem and every step in full">
          <p className="max-w-[65ch] leading-relaxed text-foreground/80">{project.challenge}</p>
          <ol className="mt-6 grid max-w-[70ch] gap-3">
            {project.approach.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="mt-0.5 shrink-0 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <p className="leading-relaxed text-foreground/75">{step}</p>
              </li>
            ))}
          </ol>
        </ShowMore>
      </Section>

      {/* What it includes */}
      <Section>
        <p className={eyebrow}>What it includes</p>
        <h2 className="mt-2.5 mb-8 max-w-[24ch]">{project.features.length} parts of the product.</h2>
        <div className="@container">
          <ul className="grid gap-4 @lg:grid-cols-2 @4xl:grid-cols-3 [&>*]:min-w-0">
            {project.features.map((feat, i) => (
              <li key={feat.title} className="flex flex-col gap-3 rounded-2xl bg-surface p-5 ring-1 ring-border ring-inset">
                <Doodle name={MARKS[i % MARKS.length]} className="h-10 w-10 text-foreground" i={i} />
                <h3 className="text-base">{feat.title}</h3>
                <p className="text-compact leading-relaxed text-muted">{feat.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* The result */}
      <Section id="impact">
        <p className={eyebrow}>The result</p>
        <h2 className="mt-2.5 mb-8 max-w-[24ch]">What changed.</h2>
        <ul className="grid max-w-4xl gap-3 sm:grid-cols-2">
          {project.impact.map((item) => (
            <li key={item} className="flex gap-3 rounded-xl bg-surface p-4 ring-1 ring-border ring-inset">
              <Tick className="h-5 w-5 shrink-0 text-accent" />
              <p className="text-compact leading-relaxed text-foreground/80">{head(item)}</p>
            </li>
          ))}
        </ul>
        {project.impact.some((item) => head(item) !== item) && (
          <ShowMore label="Show the detail behind each result">
            <ul className="grid max-w-[70ch] gap-3">
              {project.impact.map((item) => (
                <li key={item} className="text-compact leading-relaxed text-foreground/75">
                  {item}
                </li>
              ))}
            </ul>
          </ShowMore>
        )}
      </Section>

      {/* Decision records and hindsight, when the case study has them */}
      {(project.decisions || project.retro) && (
        <Section>
          <p className={eyebrow}>Decisions and hindsight</p>
          <h2 className="mt-2.5 mb-6 max-w-[24ch]">The calls that shaped it.</h2>
          {project.decisions && (
            <ol className="flex flex-wrap gap-2">
              {project.decisions.map((d, i) => (
                <li key={d.title} className="rounded-full bg-surface px-3.5 py-2 text-caption ring-1 ring-border ring-inset">
                  <span className="mr-1.5 font-mono text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {d.title}
                </li>
              ))}
            </ol>
          )}
          {project.decisions && (
            <ShowMore label={`Show the ${project.decisions.length} decision records`}>
              <div className="grid gap-6">
                {project.decisions.map((d, i) => (
                  <div key={d.title} className="rounded-2xl bg-surface ring-1 ring-border ring-inset">
                    <div className="flex items-start gap-4 p-5">
                      <span className="mt-1 shrink-0 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="text-lg">{d.title}</h3>
                    </div>
                    <div className="px-5 pb-5">
                      <DecisionTree context={d.context} options={d.options} choice={d.choice} result={d.result} />
                    </div>
                    <p className="border-t border-border px-5 py-3.5 text-sm leading-relaxed text-muted">
                      <span className="mr-1 font-mono text-xs tracking-[0.06em] text-accent uppercase">Principle</span> {d.principle}
                    </p>
                  </div>
                ))}
              </div>
            </ShowMore>
          )}
          {project.retro && (
            <ShowMore label="Show what I'd do differently" className="mt-4">
              <ul className="grid max-w-[70ch] gap-3">
                {project.retro.map((item) => (
                  <li key={item} className="text-compact leading-relaxed text-foreground/75">
                    {item}
                  </li>
                ))}
              </ul>
            </ShowMore>
          )}
        </Section>
      )}
    </div>
  );
}
