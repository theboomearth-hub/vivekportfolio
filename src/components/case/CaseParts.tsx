/**
 * Shared building blocks for the long-form case studies (/work/agentic-inventory, /work/healthai).
 * Server components only: plain markup, no state.
 */
import Image from "next/image";
import Link from "next/link";
import DrawOnView from "@/components/sketch/DrawOnView";

export interface CaseImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** Small mono eyebrow used above section titles and on labels. */
export const caseLabel = "font-mono text-xs uppercase tracking-[0.06em] text-muted";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export function BackLink() {
  return (
    <Link href="/work" className="inline-flex items-center gap-1.5 py-2.5 text-sm text-muted hover:text-foreground">
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H5M11 18l-6-6 6-6" />
      </svg>
      All work
    </Link>
  );
}

/** Domain line under the back link, with the status dot. */
export function CaseKicker({ domain, status }: { domain: string; status: string }) {
  return (
    <p className="mt-6 flex flex-wrap items-center gap-x-2 text-caption text-muted">
      <span>{domain}</span>
      <span aria-hidden="true">·</span>
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
        {status}
      </span>
    </p>
  );
}

export function FactList({ facts, className = "mt-10 border-t border-border pt-6" }: { facts: { term: string; detail: string }[]; className?: string }) {
  return (
    <dl className={`grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
      {facts.map((f) => (
        <div key={f.term}>
          <dt className="text-caption text-muted">{f.term}</dt>
          <dd className="mt-1 text-compact leading-normal">{f.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Shot({
  image,
  sizes,
  priority = false,
  caption,
  rounded = "rounded-xl",
}: {
  image: CaseImage;
  sizes: string;
  priority?: boolean;
  caption?: string;
  rounded?: string;
}) {
  return (
    <figure className="m-0">
      {/* Unmasks softly the first time it scrolls into view (DrawOnView, .sk-reveal in globals.css). */}
      <DrawOnView className={`overflow-hidden bg-surface ring-1 ring-border ${rounded}`}>
        <div className="sk-reveal">
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} priority={priority} className="h-auto w-full" />
        </div>
      </DrawOnView>
      {caption && <figcaption className="mt-2 text-caption text-muted">{caption}</figcaption>}
    </figure>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  children,
  intro,
  tone = "plain",
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
  /** "tint" sets the section on the surface colour, to give long pages a rhythm of bands. */
  tone?: "plain" | "tint";
}) {
  return (
    <section id={id} data-toc={eyebrow} aria-labelledby={`${id}-title`} className={`py-20 md:py-24 ${tone === "tint" ? "bg-surface" : "border-t border-border"}`}>
      <div className="container-premium">
        {/* The heading block rises in once, eyebrow first. */}
        <DrawOnView>
          <p className={`sk-fade ${caseLabel}`}>{eyebrow}</p>
          <h2 id={`${id}-title`} className="sk-fade mt-2.5 max-w-[24ch]" style={{ "--sk-i": 1 } as React.CSSProperties}>
            {title}
          </h2>
          {intro && <div className="sk-fade mt-4 max-w-[62ch] text-lg leading-relaxed text-muted" style={{ "--sk-i": 2 } as React.CSSProperties}>{intro}</div>}
        </DrawOnView>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

/** Numbered card list used for principles, stages and similar grids. */
export function NumberedGrid({ items, cols = "md:grid-cols-2 lg:grid-cols-3" }: { items: { title: string; body: React.ReactNode }[]; cols?: string }) {
  return (
    <ol className={`grid gap-x-10 gap-y-10 ${cols}`}>
      {items.map((p, i) => (
        <li key={p.title} className="border-t border-border-strong pt-5">
          <p className="font-mono text-xs tracking-[0.06em] text-accent">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-2 text-lg">{p.title}</h3>
          <div className="mt-2 text-compact leading-relaxed text-muted">{p.body}</div>
        </li>
      ))}
    </ol>
  );
}

export function BulletList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="grid max-w-[70ch] gap-4">
      {items.map((s, i) => (
        <li key={i} className="flex gap-3 text-lg leading-relaxed">
          <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
          <span>{s}</span>
        </li>
      ))}
    </ul>
  );
}

export function CaseCta({ title }: { title: string }) {
  return (
    <section aria-labelledby="cta-title" className="border-t border-border py-24">
      <div className="container-premium">
        <h2 id="cta-title" className="max-w-[20ch] text-display">
          {title}
        </h2>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link href="/contact" className="inline-flex min-h-11 items-center rounded-lg bg-foreground px-5 text-compact font-medium text-background hover:bg-accent">
            Start a conversation
          </Link>
          <Link href="/work" className="inline-flex items-center gap-1.5 py-2.5 font-medium underline decoration-border-strong underline-offset-4 hover:text-accent">
            See all work
          </Link>
        </div>
      </div>
    </section>
  );
}

/** "On this page" index for long case studies. */
export function CaseIndex({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="mt-12 border-t border-border pt-6">
      <p className={caseLabel}>On this page</p>
      <ol className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-compact">
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className="inline-flex min-h-8 items-center gap-1.5 text-muted hover:text-foreground">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              {it.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Detail a reader opens on purpose: a method, a long list, the full write-up. The visual and a one- or two-sentence
 * summary stay above it, so the page reads in a skim; nothing loads hidden or appears on scroll.
 */
export function ShowMore({
  label,
  children,
  tone = "light",
  className = "mt-8",
}: {
  label: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <details className={`group rounded-2xl ring-1 ring-inset ${dark ? "ring-white/15" : "ring-border"} ${className}`}>
      <summary
        className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden ${
          dark ? "hover:bg-white/5" : "hover:bg-surface"
        }`}
      >
        <span>{label}</span>
        <span aria-hidden="true" className={`shrink-0 font-mono text-xs ${dark ? "text-white/60" : "text-muted"}`}>
          <span className="group-open:hidden">Show</span>
          <span className="hidden group-open:inline">Hide</span>
        </span>
      </summary>
      <div className="px-5 pt-2 pb-6">{children}</div>
    </details>
  );
}
