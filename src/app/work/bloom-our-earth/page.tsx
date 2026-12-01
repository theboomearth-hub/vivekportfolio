import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import { pageMeta } from "@/lib/seo";
import { BackLink, CaseCta, CaseIndex, CaseKicker, FactList, Section, Shot, caseLabel } from "@/components/case/CaseParts";
import { ContrastPairs, Swatches } from "@/components/case/TokenSwatches";
import { StepStrip } from "@/components/sketch/flows";
import {
  LIVE_URL, colours, contrastPairs, decisions, densities, desktopShots, entry, facts, hero, phoneShots, pilotSteps, problem, stack, trust, typeFaces,
} from "@/lib/work/bloom-our-earth";

const caveat = Caveat({ subsets: ["latin"], weight: ["500"], display: "swap" });

export const metadata: Metadata = pageMeta({
  title: entry.seoTitle,
  ogTitle: entry.title,
  description: entry.description,
  path: "/work/bloom-our-earth",
  type: "article",
  image: { url: hero.src, width: hero.width, height: hero.height, alt: hero.alt },
});

const index = [
  { id: "problem", label: "Problem" },
  { id: "decisions", label: "Key decisions" },
  { id: "pilot", label: "How a pilot runs" },
  { id: "screens", label: "Screens" },
  { id: "system", label: "Design system" },
  { id: "build", label: "Build and trust" },
  { id: "results", label: "Results" },
];

function LiveLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={LIVE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-compact font-medium text-background hover:bg-accent ${className}`}
    >
      Visit the live site
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17L17 7M8 7h9v9" />
      </svg>
      <span className="sr-only">(opens bloomourearth.com in a new tab)</span>
    </a>
  );
}

export default function BloomOurEarthCase() {
  return (
    <article className="pt-28 md:pt-36">
      <header className="container-premium">
        <BackLink />
        <CaseKicker domain="Head of Design · Bloom Our Earth" status="Live product" />
        <h1 className="mt-3 max-w-[20ch]">Bloom Our Earth: proof behind every number.</h1>
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted">
          <strong className="font-medium text-foreground">Bloom Our Earth</strong> runs weekly wellbeing, community and climate programmes for employers, starting in Malaysia.
          It counts the people who keep taking part, and keeps one impact record that never mixes estimates with verified results. As Head of Design I led the product
          strategy, the UX and the design system, and built the React front end.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <LiveLink />
          <p className="text-caption text-muted">bloomourearth.com · every screen on this page is a capture of the live site</p>
        </div>
        <FactList facts={facts} />
        <div className="mt-12 md:mt-16">
          <Shot
            image={hero}
            sizes="(min-width: 1440px) 1200px, 100vw"
            priority
            rounded="rounded-2xl"
            caption="The live home page. Product illustrations on the public site are labelled “Sample layout”, so none is mistaken for a client's real data."
          />
        </div>
        <CaseIndex items={index} />
      </header>

      <Section id="problem" eyebrow="00 · Problem" title="Workplace programmes count sign-ups, then claim too much.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
          {problem.map((p, i) => (
            <li key={p.title} className="flex flex-col gap-3 rounded-2xl bg-surface p-5">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lg">{p.title}</h3>
              <p className="text-compact text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 max-w-[44ch]">
          <p className={caseLabel}>Design question</p>
          <p className="mt-3 text-[clamp(1.4rem,2.6vw,1.9rem)] leading-snug tracking-[-0.02em]">
            How might a company run a programme its people keep doing, and report it without ever saying more than the evidence?
          </p>
        </div>
      </Section>

      <Section id="decisions" tone="tint" eyebrow="01 · Key decisions" title="Six decisions that shaped the product." intro="Each one is visible on the live site. The reasoning is the product's own, as it explains itself to employers and their people.">
        <ol className="grid gap-16 md:gap-20">
          {decisions.map((d, i) => {
            const isPhone = d.image && d.image.height > d.image.width;
            return (
              <li key={d.title} className={`grid items-center gap-8 lg:gap-14 ${isPhone ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"} [&>*]:min-w-0`}>
                <div className={i % 2 === 1 && !isPhone ? "lg:order-2" : ""}>
                  <p className="font-mono text-xs tracking-[0.06em] text-accent">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-[clamp(1.3rem,2.2vw,1.6rem)] leading-snug">{d.title}</h3>
                  <p className="mt-4 text-compact leading-relaxed">{d.choice}</p>
                  <p className="mt-3 text-compact leading-relaxed text-muted">
                    <span className="font-medium text-foreground">Why: </span>
                    {d.why}
                  </p>
                </div>
                {d.image && (
                  <div className={isPhone ? "mx-auto w-full max-w-[300px]" : ""}>
                    <Shot image={d.image} sizes={isPhone ? "300px" : "(min-width: 1024px) 680px, 100vw"} rounded={isPhone ? "rounded-[28px]" : "rounded-xl"} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </Section>

      <Section id="pilot" eyebrow="02 · How a pilot runs" title="Fund, participate, verify, report." intro="Every pilot starts by agreeing the scorecard and the rewards cap. There is no automatic renewal: at the end, the employer decides on the evidence.">
        <StepStrip steps={pilotSteps} />
      </Section>

      <Section id="screens" tone="tint" eyebrow="03 · Screens" title="Desktop and phone, from the live site.">
        <div className="grid gap-6 md:grid-cols-2">
          {desktopShots.map((s) => (
            <Shot key={s.src} image={s} sizes="(min-width: 768px) 600px, 100vw" caption={s.caption} />
          ))}
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {phoneShots.map((s) => (
            <li key={s.src}>
              <Shot image={s} sizes="(min-width: 1024px) 280px, 50vw" rounded="rounded-[22px]" caption={s.caption} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="system" eyebrow="04 · Design system" title="Calm greens, honest labels, two densities." intro="Tokens as the live site ships them. Contrast ratios are worked out from the hex values on this page.">
        <div className="grid gap-14 [&>*]:min-w-0">
          <div>
            <h3 className="text-xl">Colour</h3>
            <div className="mt-6">
              <Swatches colours={colours} />
            </div>
            <div className="mt-8">
              <ContrastPairs pairs={contrastPairs} />
            </div>
          </div>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 [&>*]:min-w-0">
            <div>
              <h3 className="text-xl">Type</h3>
              <ul className="mt-6 grid gap-6">
                {typeFaces.map((t) => (
                  <li key={t.name} className="grid gap-1 border-t border-border pt-4">
                    <span
                      className={`text-2xl ${t.name === "JetBrains Mono" ? "font-mono" : t.name === "Caveat" ? caveat.className : "font-medium"}`}
                    >
                      {t.name === "JetBrains Mono" ? "8 of 12 weeks · 0.740 kg" : t.name === "Caveat" ? "Bloom within." : "Proof behind every number."}
                    </span>
                    <span className="text-compact">{t.name}</span>
                    <span className="text-compact text-muted">{t.use}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl">Two densities, one set of tokens</h3>
              <p className="mt-2 text-compact leading-relaxed text-muted">
                The public site is soft and generous. The signed-in app, where people work, is tight and quiet. Both come from the same tokens.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {densities.map((d) => (
                  <div key={d.name} className="rounded-2xl bg-surface p-5">
                    <p className={caseLabel}>{d.name}</p>
                    <ul className="mt-3 grid gap-2 text-compact">
                      {d.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="build" tone="tint" eyebrow="05 · Build and trust" title="Designed, built and shipped.">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 [&>*]:min-w-0">
          <dl className="grid content-start gap-5">
            {stack.map((s) => (
              <div key={s.term} className="border-t border-border pt-4">
                <dt className="text-caption text-muted">{s.term}</dt>
                <dd className="mt-1 text-compact leading-relaxed">{s.detail}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-2xl bg-background p-6 ring-1 ring-border ring-inset">
            <p className={caseLabel}>Trust, built into the product</p>
            <ul className="mt-4 grid gap-3">
              {trust.map((t) => (
                <li key={t} className="flex gap-3 text-compact leading-relaxed">
                  <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="results" eyebrow="06 · Results" title="No numbers yet, on purpose.">
        <p className="max-w-[62ch] text-lg leading-relaxed text-muted">
          Pilots are starting now. Bloom publishes results only with each client&apos;s written permission, once their pilot has run, so this page will add outcomes
          when there are real ones to report.
        </p>
        <div className="mt-8">
          <LiveLink />
        </div>
      </Section>

      <CaseCta title="Building a product that has to be trusted with its numbers?" />
    </article>
  );
}
