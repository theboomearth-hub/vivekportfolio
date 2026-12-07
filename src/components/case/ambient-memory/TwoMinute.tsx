import Image from "next/image";
import SlideDeck from "@/components/case/ambient-memory/SlideDeck";
import { ShowMore, caseLabel, type CaseImage } from "@/components/case/CaseParts";
import Doodle from "@/components/sketch/Doodle";
import { chapters, cover, painPoints, twoMinute as t, v1Today, v2Today, type SlideCard } from "@/lib/work/ambient-memory";

/**
 * The six case-study slides from the Figma file, rebuilt so they stay sharp, searchable and readable aloud.
 * Each slide leads with a picture or numbers; the slide's written notes sit in one disclosure under the deck.
 */

/** One slide. The deck names each slide and its place ("1 of 6"), so the frame carries only the eyebrow and title. */
function Frame({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <div className="@container flex h-full flex-col rounded-3xl bg-background p-5 ring-1 ring-border ring-inset sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.06em] text-accent">{eyebrow}</p>
      <h3 className="mt-4 max-w-[24ch] text-title font-medium">{title}</h3>
      <div className="mt-6 flex flex-1 flex-col gap-4">{children}</div>
    </div>
  );
}

function Card({ card }: { card: SlideCard }) {
  return (
    <div className="rounded-2xl bg-surface p-4 sm:p-5">
      <p className="text-compact font-medium">{card.title}</p>
      {card.text && <p className="mt-1.5 text-caption text-muted">{card.text}</p>}
      {card.items && (
        <ul className="mt-2 grid gap-1.5">
          {card.items.map((it) => (
            <li key={it} className="flex gap-2.5 text-caption text-muted">
              <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {it}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Dark({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-foreground p-5 text-background">
      <p className="font-mono text-xs uppercase tracking-[0.06em] opacity-70">{label}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Numbers({ items, cols = "grid-cols-2 @xl:grid-cols-4" }: { items: { value: string; label: string }[]; cols?: string }) {
  return (
    <ul className={`grid gap-3 ${cols}`}>
      {items.map((n) => (
        <li key={n.label} className="rounded-2xl bg-surface p-4">
          <p className="text-title font-medium leading-tight tabular-nums">{n.value}</p>
          <p className="mt-2 text-caption text-muted">{n.label}</p>
        </li>
      ))}
    </ul>
  );
}

function Pic({ image, sizes, caption }: { image: CaseImage; sizes: string; caption?: string }) {
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-2xl bg-surface ring-1 ring-border">
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} className="h-auto w-full" />
      </div>
      {caption && <figcaption className="mt-2 text-caption text-muted">{caption}</figcaption>}
    </figure>
  );
}

/** Today, the first of the 35 screens, in both themes. */
const today = { light: chapters[0].screens.light[0], dark: chapters[0].screens.dark[0] };

const next = [
  { doodle: "team", card: t.next.cards[0] },
  { doodle: "shield", card: t.next.cards[1] },
  { doodle: "rise", card: t.next.cards[2] },
];

/** What each slide says in words, for the notes under the deck. */
const notes: { name: string; cards: SlideCard[] }[] = [
  { name: "Overview", cards: [{ title: "In one line", text: t.cover.text }, ...t.cover.cards] },
  { name: "Problem", cards: [t.problem.found, ...t.problem.cards] },
  { name: "Process", cards: [{ title: "Method in one line", text: t.process.method }] },
  { name: "Turning point", cards: [{ title: "What changed", text: t.turning.text }, ...t.turning.cards] },
  { name: "System", cards: [...t.system.cards, t.system.next] },
  { name: "Next", cards: t.next.cards },
];

export default function TwoMinute() {
  const slides = [
    {
      name: "Overview",
      content: (
        <Frame eyebrow={t.cover.eyebrow} title={t.cover.title}>
          <div className="grid gap-5 @xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] @xl:items-center">
            <Numbers items={t.cover.numbers} cols="grid-cols-2" />
            <Pic image={cover} sizes="(min-width: 1280px) 560px, 80vw" />
          </div>
        </Frame>
      ),
    },
    {
      name: "Problem",
      content: (
        <Frame eyebrow={t.problem.eyebrow} title={t.problem.title}>
          <ul className="grid grid-cols-2 gap-3 @3xl:grid-cols-4">
            {painPoints.map((p, i) => (
              <li key={p.title} className="flex flex-col gap-3 rounded-2xl bg-surface p-4">
                <Doodle name={p.doodle} className="h-12 w-12 text-foreground" i={i} />
                <p className="text-compact font-medium">{p.title}</p>
              </li>
            ))}
          </ul>
          <Dark label="The insight"><p className="text-subtitle font-medium">{t.problem.insight}</p></Dark>
        </Frame>
      ),
    },
    {
      name: "Process",
      content: (
        <Frame eyebrow={t.process.eyebrow} title={t.process.title}>
          <div className="grid grid-cols-2 gap-3 @xl:grid-cols-3 @4xl:grid-cols-5">{t.process.phases.map((c) => <Card key={c.title} card={c} />)}</div>
        </Frame>
      ),
    },
    {
      name: "Turning point",
      content: (
        <Frame eyebrow={t.turning.eyebrow} title={t.turning.title}>
          <div className="grid gap-5 @xl:grid-cols-[minmax(0,1fr)_minmax(0,16rem)] @xl:items-start">
            <Numbers items={t.turning.numbers} cols="grid-cols-2" />
            <div className="grid grid-cols-2 gap-3">
              <Pic image={v1Today} sizes="(min-width: 1024px) 170px, 40vw" caption="v1 draft" />
              <Pic image={v2Today} sizes="(min-width: 1024px) 170px, 40vw" caption="v2" />
            </div>
          </div>
        </Frame>
      ),
    },
    {
      name: "System",
      content: (
        <Frame eyebrow={t.system.eyebrow} title={t.system.title}>
          <div className="grid gap-5 @xl:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] @xl:items-center">
            <div className="grid grid-cols-2 gap-3">
              <Pic image={today.light} sizes="(min-width: 1024px) 170px, 40vw" caption="Light" />
              <Pic image={today.dark} sizes="(min-width: 1024px) 170px, 40vw" caption="Dark" />
            </div>
            <Card card={t.system.identity} />
          </div>
        </Frame>
      ),
    },
    {
      name: "Next",
      content: (
        <Frame eyebrow={t.next.eyebrow} title={t.next.title}>
          <ul className="grid gap-3 @xl:grid-cols-3">
            {next.map(({ doodle, card }, i) => (
              <li key={card.title} className="flex items-center gap-4 rounded-2xl bg-surface p-4">
                <Doodle name={doodle} className="h-12 w-12 shrink-0 text-foreground" i={i} />
                <p className="text-compact font-medium">{card.title}</p>
              </li>
            ))}
          </ul>
          <Dark label="Honest limits"><p className="text-compact">{t.next.limits}</p></Dark>
        </Frame>
      ),
    },
  ];

  return (
    <>
      <SlideDeck slides={slides} label="Ambient Memory in six slides" />
      <ShowMore label="Show the notes for each slide">
        <ol className="grid gap-8 md:grid-cols-2">
          {notes.map((s, i) => (
            <li key={s.name}>
              <p className={caseLabel}>{i + 1} · {s.name}</p>
              <div className="mt-3 grid gap-3">{s.cards.map((c) => <Card key={c.title} card={c} />)}</div>
            </li>
          ))}
        </ol>
      </ShowMore>
    </>
  );
}
