import SlideDeck from "@/components/case/ambient-memory/SlideDeck";
import { twoMinute as t, type SlideCard } from "@/lib/work/ambient-memory";

/** The six case-study slides from the Figma file, rebuilt as text so they stay sharp, searchable and readable aloud. */

function Frame({ n, eyebrow, title, children }: { n: number; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <div className="@container flex h-full flex-col rounded-3xl bg-background p-5 ring-1 ring-border ring-inset sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.06em] text-accent">{eyebrow}</p>
        <p className="shrink-0 whitespace-nowrap font-mono text-xs text-muted tabular-nums">{n} / 6</p>
      </div>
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

function Numbers({ items }: { items: { value: string; label: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 @xl:grid-cols-4">
      {items.map((n) => (
        <li key={n.label} className="rounded-2xl bg-surface p-4">
          <p className="text-title font-medium leading-tight tabular-nums">{n.value}</p>
          <p className="mt-2 text-caption text-muted">{n.label}</p>
        </li>
      ))}
    </ul>
  );
}

const grid3 = "grid gap-3 @xl:grid-cols-3";

export default function TwoMinute() {
  const slides = [
    {
      name: "Overview",
      content: (
        <Frame n={1} eyebrow={t.cover.eyebrow} title={t.cover.title}>
          <p className="max-w-[60ch] text-compact text-muted">{t.cover.text}</p>
          <div className="grid gap-3 @xl:grid-cols-[2fr_1fr_1fr]">{t.cover.cards.map((c) => <Card key={c.title} card={c} />)}</div>
          <Numbers items={t.cover.numbers} />
        </Frame>
      ),
    },
    {
      name: "Problem",
      content: (
        <Frame n={2} eyebrow={t.problem.eyebrow} title={t.problem.title}>
          <div className="grid gap-3 @xl:grid-cols-2">
            <Card card={t.problem.found} />
            <Dark label="The insight"><p className="text-subtitle font-medium">{t.problem.insight}</p></Dark>
          </div>
          <div className={grid3}>{t.problem.cards.map((c) => <Card key={c.title} card={c} />)}</div>
        </Frame>
      ),
    },
    {
      name: "Process",
      content: (
        <Frame n={3} eyebrow={t.process.eyebrow} title={t.process.title}>
          <div className="grid grid-cols-2 gap-3 @xl:grid-cols-3 @4xl:grid-cols-5">{t.process.phases.map((c) => <Card key={c.title} card={c} />)}</div>
          <Card card={{ title: "Method in one line", text: t.process.method }} />
        </Frame>
      ),
    },
    {
      name: "Turning point",
      content: (
        <Frame n={4} eyebrow={t.turning.eyebrow} title={t.turning.title}>
          <p className="max-w-[60ch] text-compact text-muted">{t.turning.text}</p>
          <Numbers items={t.turning.numbers} />
          <div className="grid gap-3 @xl:grid-cols-2">{t.turning.cards.map((c) => <Card key={c.title} card={c} />)}</div>
        </Frame>
      ),
    },
    {
      name: "System",
      content: (
        <Frame n={5} eyebrow={t.system.eyebrow} title={t.system.title}>
          <div className={grid3}>{t.system.cards.map((c) => <Card key={c.title} card={c} />)}</div>
          <div className="grid gap-3 @xl:grid-cols-2">
            <Card card={t.system.identity} />
            <Card card={t.system.next} />
          </div>
        </Frame>
      ),
    },
    {
      name: "Next",
      content: (
        <Frame n={6} eyebrow={t.next.eyebrow} title={t.next.title}>
          <div className={grid3}>{t.next.cards.map((c) => <Card key={c.title} card={c} />)}</div>
          <Dark label="Honest limits"><p className="text-compact">{t.next.limits}</p></Dark>
        </Frame>
      ),
    },
  ];

  return <SlideDeck slides={slides} label="Ambient Memory in six slides" />;
}
