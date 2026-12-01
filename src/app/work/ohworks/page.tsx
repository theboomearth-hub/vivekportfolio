import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";
import { pageMeta } from "@/lib/seo";
import { BackLink, CaseCta, CaseIndex, CaseKicker, FactList, NumberedGrid, Section, Shot, caseLabel } from "@/components/case/CaseParts";
import { ContrastPairs, Swatches } from "@/components/case/TokenSwatches";
import {
  audiences, badges, charter, colours, components, contrastPairs, dashboard, dataModel, entry, facts, hero, measures, phoneScreens, problem, qualities, screens,
  trustRules, urlRules, urlTree,
} from "@/lib/work/ohworks";

// The system's own faces, so the specimens below are set in them.
const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700"], display: "swap" });
// IBM Plex Sans is self-hosted from @fontsource/ibm-plex-sans, not next/font/google: Google now serves it as a
// width-axis variable font, and next/font/google under Turbopack fails to resolve its files on Netlify's build
// servers ("next/font/google queries have exactly one entry"), which once failed the whole deploy.
const sans = localFont({
  src: [
    { path: "../../../../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../../../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = pageMeta({
  title: entry.seoTitle,
  ogTitle: entry.title,
  description: entry.description,
  path: "/work/ohworks",
  type: "article",
  image: { url: hero.src, width: hero.width, height: hero.height, alt: hero.alt },
});

const index = [
  { id: "problem", label: "Problem" },
  { id: "position", label: "Positioning" },
  { id: "ia", label: "Information architecture" },
  { id: "trust", label: "Trust design" },
  { id: "screens", label: "Screens" },
  { id: "system", label: "Design system" },
  { id: "measure", label: "Measures" },
];

/** The ohworks mark, drawn from the system's wordmark: a billboard face on a post, with the survey dot. */
function Mark() {
  return (
    <span className="inline-flex items-center gap-3" aria-label="ohworks wordmark" role="img">
      <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
        <rect x="8" y="8" width="48" height="30" rx="4" fill="#101c30" />
        <rect x="29" y="38" width="6" height="14" fill="#101c30" />
        <rect x="22" y="52" width="20" height="4" rx="2" fill="#101c30" />
        <circle cx="32" cy="23" r="6" fill="#e8561f" />
      </svg>
      <span className={`${display.className} text-[2.5rem] leading-none tracking-[-0.015em] text-[#101c30]`} aria-hidden="true">
        ohworks
      </span>
    </span>
  );
}

const templateNote = "Design-system template, rendered with the system's example data. Owners, prices and counts are examples, and photo slots stay empty until an owner uploads real photos.";

export default function OhworksCase() {
  return (
    <article className="page-top">
      <header className="container-premium">
        <BackLink />
        <CaseKicker domain="Head of Design · ohworks" status="Not yet public" />
        <h1 className="mt-3 max-w-[20ch]">ohworks: every billboard, findable.</h1>
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted">
          <strong className="font-medium text-foreground">ohworks</strong> (OOHworks) is an open listings marketplace for out-of-home advertising: a public, verified
          page for every billboard and screen, where the media owner is always the seller. As Head of Design I defined the positioning, the information architecture,
          the brand identity and the coded design system, with high-trust flows for buyers and owners.
        </p>
        <FactList facts={facts} />
        <div className="mt-12 md:mt-16">
          <Shot image={hero} sizes="(min-width: 1440px) 1200px, 100vw" priority rounded="rounded-2xl" caption={`The Koramangala hub page. ${templateNote}`} />
        </div>
        <CaseIndex items={index} />
      </header>

      <Section id="problem" eyebrow="00 · Problem" title="Out-of-home is hard to find, and harder to trust.">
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
          <p className="mt-3 text-title leading-snug tracking-[-0.02em]">
            How might a buyer find and check any site in a minute, while the owner stays the seller and keeps the client?
          </p>
        </div>
      </Section>

      <Section id="position" tone="tint" eyebrow="01 · Positioning" title="The open map of out-of-home, where the owner is always the seller.">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 [&>*]:min-w-0">
          <div className="flex flex-col gap-4 rounded-2xl bg-foreground p-6 text-background">
            <p className="font-mono text-xs uppercase tracking-[0.06em] opacity-70">The charter: rules the design can&apos;t break</p>
            <ol className="grid gap-3">
              {charter.map((c, i) => (
                <li key={c} className="flex gap-3 text-compact leading-relaxed">
                  <span className="font-mono text-xs opacity-70">{String(i + 1).padStart(2, "0")}</span>
                  {c}
                </li>
              ))}
            </ol>
            <p className="mt-auto text-caption opacity-70">Every feature, price and message is checked against these before it is designed.</p>
          </div>
          <div>
            <h3 className="text-xl">One promise per audience</h3>
            <dl className="mt-5 grid gap-4">
              {audiences.map((a) => (
                <div key={a.who} className="grid gap-1 border-t border-border pt-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
                  <dt className="text-compact font-medium">{a.who}</dt>
                  <dd className="text-compact text-muted">“{a.message}”</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section id="ia" eyebrow="02 · Information architecture" title="One public page per physical face." intro="Several sellers of the same face become several offers on one page. Hubs sit above the faces, and every page has to earn its place in search.">
        <div className="grid gap-14 [&>*]:min-w-0">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 [&>*]:min-w-0">
            <ol className="grid content-start gap-0 overflow-hidden rounded-2xl ring-1 ring-border ring-inset">
              {urlTree.map((u, i) => (
                <li key={u.level} className="grid gap-1 border-b border-border px-5 py-3.5 last:border-0 sm:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] sm:gap-4" style={{ paddingLeft: `${1.25 + Math.min(i, 3) * 0.75}rem` }}>
                  <span className="text-caption text-muted">{u.level}</span>
                  <code className="break-all font-mono text-xs leading-relaxed">{u.path}</code>
                </li>
              ))}
            </ol>
            <ul className="grid content-start gap-3">
              {urlRules.map((r) => (
                <li key={r} className="flex gap-3 text-compact leading-relaxed">
                  <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl">What a listing knows</h3>
            <p className="mt-2 max-w-[60ch] text-compact text-muted">Aligned to industry standards, so agencies can trust and export it.</p>
            <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {dataModel.map((d) => (
                <div key={d.group} className="border-t border-border-strong pt-4">
                  <dt className="text-compact font-medium">{d.group}</dt>
                  <dd className="mt-1 text-compact text-muted">{d.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section id="trust" tone="tint" eyebrow="03 · Trust design" title="Verification is the feature, not listing volume.">
        <div className="grid gap-14 [&>*]:min-w-0">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 [&>*]:min-w-0">
            <div>
              <h3 className="text-xl">Five badges, each one earned</h3>
              <dl className="mt-5 grid gap-4">
                {badges.map((b) => (
                  <div key={b.name} className="border-t border-border pt-3">
                    <dt className="text-compact font-medium">{b.name}</dt>
                    <dd className="mt-0.5 text-compact text-muted">{b.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="grid content-start gap-6">
              <Shot image={components[5]} sizes="(min-width: 1024px) 640px, 100vw" caption="Badges carry a word, and verification badges an icon, so no state is told by colour alone." />
              <Shot image={components[1]} sizes="(min-width: 1024px) 640px, 100vw" caption="The price block: the owner's rate or “Price on request”, the owner it goes to, and the neutrality line." />
            </div>
          </div>
          <NumberedGrid items={trustRules.map((t) => ({ title: t.title, body: t.text }))} cols="md:grid-cols-2 lg:grid-cols-4" />
        </div>
      </Section>

      <Section id="screens" eyebrow="04 · Screens" title="Five templates compose every page." intro={templateNote}>
        <div className="grid gap-6 md:grid-cols-2">
          {screens.map((s) => (
            <Shot key={s.src} image={s} sizes="(min-width: 768px) 600px, 100vw" caption={s.caption} />
          ))}
        </div>
        <div className="mt-6">
          <Shot image={dashboard} sizes="(min-width: 1440px) 1200px, 100vw" caption={dashboard.caption} />
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 [&>*]:min-w-0">
          <ul className="grid grid-cols-2 gap-5">
            {phoneScreens.map((s) => (
              <li key={s.src}>
                <Shot image={s} sizes="(min-width: 1024px) 240px, 50vw" rounded="rounded-[22px]" caption={s.caption} />
              </li>
            ))}
          </ul>
          <div className="grid content-start gap-6">
            <p className="max-w-[52ch] text-compact leading-relaxed text-muted">
              On phones the listing&apos;s side panel becomes a bottom bar, price on the left and “Send enquiry” on the right, and the map collapses to a strip that opens
              full screen. Sticky elements never cover more than a quarter of the screen.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <Shot image={components[3]} sizes="(min-width: 1024px) 320px, 50vw" caption={components[3].caption} />
              <Shot image={components[4]} sizes="(min-width: 1024px) 320px, 50vw" caption={components[4].caption} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="system" tone="tint" eyebrow="05 · Design system" title="A registry, with the warmth of a real street." intro="Precise like a survey sheet, warm through real photos, local language and night light. One theme only, Day: no dark mode, no gradients, no stock photos.">
        <div className="grid gap-14 [&>*]:min-w-0">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 [&>*]:min-w-0">
            <div className="grid gap-4 rounded-2xl bg-[#f6f5f2] p-8 ring-1 ring-border ring-inset">
              <Mark />
              <p className={`${sans.className} text-[15px] text-[#56606f]`}>Every billboard, findable.</p>
            </div>
            <p className="max-w-[56ch] text-compact leading-relaxed text-muted">
              The mark is a map pin whose head is a billboard face, with the survey dot at its centre: a sign at a place. On a physical hoarding it sits above the
              site&apos;s unit ID, so a buyer can find the page from the street.
            </p>
          </div>
          <div>
            <h3 className="text-xl">Five qualities every surface shows</h3>
            <div className="mt-6">
              <NumberedGrid items={qualities.map((q) => ({ title: q.name, body: q.text }))} cols="md:grid-cols-2 lg:grid-cols-5" />
            </div>
          </div>
          <div>
            <h3 className="text-xl">Colour</h3>
            <p className="mt-2 max-w-[60ch] text-compact text-muted">One survey element per view: the accent means “here”. States always carry a word or an icon, never hue alone. Labels on the accent are set in ink: white measured 3.6:1 and failed AA. The template screens above predate this fix and still show white labels.</p>
            <div className="mt-6">
              <Swatches colours={colours} />
            </div>
            <div className="mt-8">
              <ContrastPairs pairs={contrastPairs} />
            </div>
          </div>
          <div>
            <h3 className="text-xl">Type</h3>
            <ul className="mt-6 grid gap-6 lg:grid-cols-3">
              <li className="grid content-start gap-2 border-t border-border pt-4">
                <span className={`${display.className} text-[2rem] leading-none tracking-[-0.015em]`}>Hoardings in Koramangala</span>
                <span className="text-compact">Bricolage Grotesque</span>
                <span className="text-compact text-muted">Titles only. It has character, so it appears a few times a page, not everywhere.</span>
              </li>
              <li className="grid content-start gap-2 border-t border-border pt-4">
                <span className={`${sans.className} text-lg leading-snug`}>Owners list free, set their own price and keep their client.</span>
                <span className="text-compact">IBM Plex Sans</span>
                <span className="text-compact text-muted">All interface and body text. The same family has Devanagari and Arabic faces, so Hindi and Arabic editions look like one product.</span>
              </li>
              <li className="grid content-start gap-2 border-t border-border pt-4">
                <span className={`${mono.className} text-lg tabular-nums`}>12.93421, 77.62156 · OW-8K3X2</span>
                <span className="text-compact">IBM Plex Mono</span>
                <span className="text-compact text-muted">Anything measured or identified: coordinates, unit IDs, permits, sizes and prices, with tabular numerals.</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl">Components</h3>
            <p className="mt-2 max-w-[60ch] text-compact text-muted">A marketplace set, an interface set and an editorial set; the screen templates above are composed from them.</p>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <Shot image={components[0]} sizes="(min-width: 1024px) 600px, 100vw" caption={components[0].caption} />
              <Shot image={components[2]} sizes="(min-width: 1024px) 600px, 100vw" caption={components[2].caption} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="measure" eyebrow="06 · Measures" title="What success will be measured by." intro="Proposed in the strategy, not results: ohworks isn't public yet.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {measures.map((m, i) => (
            <li key={m} className="rounded-2xl bg-surface p-5">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 text-compact">{m}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CaseCta title="Designing a marketplace people have to trust?" />
    </article>
  );
}
