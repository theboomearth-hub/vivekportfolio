import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import LineScene from "@/components/case/takt/LineScene";
import Doodle from "@/components/sketch/Doodle";
import { caseStudyIndex } from "@/lib/work/index";
import { snapshot } from "@/lib/work/snapshots";
import { CONCEPTS, NAV_LABEL, isMoreWork, readingOrder } from "@/lib/work/start-here";

/*
 * /work: the case studies as pictures, in reading order (start-here.ts). Of the first FEATURED_COUNT, real work gets a
 * full-width card and concepts a half-width one, under their own heading; the rest are a short "More work" list.
 * Every word comes from snapshots.ts, so a summary, role and dates are written once. Sized by the main column
 * (container queries), not the screen: the menu and the agent share the row.
 */

/* Real screenshots, the heroes in src/lib/work/*.ts. Decorative here: the card's title says what it is. */
const covers: Record<string, { src: string; width: number; height: number }> = {
  "ott-platform": { src: "/work/ott-platform/cover.jpg", width: 2000, height: 1250 },
  "agentic-inventory": { src: "/work/agentic-inventory/product-frame.jpg", width: 2000, height: 1250 },
  ohworks: { src: "/work/ohworks/cover.jpg", width: 1600, height: 1000 },
  "bloom-our-earth": { src: "/work/bloom-our-earth/cover.jpg", width: 1600, height: 1000 },
  "ambient-memory": { src: "/work/ambient-memory/cover.jpg", width: 2000, height: 1250 },
  healthai: { src: "/work/healthai/hero.jpg", width: 2000, height: 1250 },
  hosamane: { src: "/work/hosamane/hero.jpg", width: 2000, height: 1250 },
};

/*
 * No screenshot yet: the case study's own hero drawing (a 4:1 strip), cropped to its right end at 16:10. Its wrapper
 * hides it below 640px of viewport and draws a frame; both are overridden here, the card has its own.
 */
const drawings: Record<string, ReactNode> = {
  takt: <LineScene />,
};

const titles = new Map(caseStudyIndex.map((c) => [c.slug, c.title]));
const order = readingOrder(caseStudyIndex.map((c) => c.slug));
const featured = order.filter((slug) => !isMoreWork(slug));
const realWork = featured.filter((slug) => !CONCEPTS.has(slug));
const concepts = featured.filter((slug) => CONCEPTS.has(slug));
const more = order.filter((slug) => isMoreWork(slug));

/** The short name the menu uses; otherwise the title up to its tagline. */
function name(slug: string) {
  return NAV_LABEL[slug] ?? (titles.get(slug) ?? slug).split(/: | — /)[0];
}

/** Shown by the title, so a concept or an unreleased product is never mistaken for live work. */
function status(slug: string, when?: string) {
  if (CONCEPTS.has(slug)) return "Concept";
  if (when === "Live" || when === "Not yet public") return when;
  return undefined;
}

/**
 * Role, company and dates, without repeating the status by the title. Each part keeps its dot and stays on one line
 * when it fits, so a line never starts with "·" or splits "2025 – present".
 */
function meta(slug: string): ReactNode {
  const s = snapshot(slug);
  if (!s) return null;
  const tag = status(slug, s.when)?.toLowerCase();
  const when = s.when
    .split(" · ")
    .filter((part) => part.toLowerCase() !== tag)
    .join(" · ");
  const parts = [s.role, s.where !== name(slug) && s.where, when].filter((part): part is string => Boolean(part));
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="inline-block">
        {part}
        {i < parts.length - 1 && "\u00a0·"}
      </span>
    </Fragment>
  ));
}

function Visual({ slug, size }: { slug: string; size: "full" | "half" }) {
  const cover = covers[slug];
  const drawing = drawings[slug];
  const first = slug === featured[0];

  return (
    <div className="relative overflow-hidden rounded-2xl bg-surface ring-1 ring-border ring-inset">
      {cover ? (
        <Image
          src={cover.src}
          width={cover.width}
          height={cover.height}
          alt=""
          sizes={size === "full" ? "(min-width: 1024px) 1020px, 100vw" : "(min-width: 1024px) 575px, 100vw"}
          loading={first ? "eager" : undefined}
          fetchPriority={first ? "high" : undefined}
          className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.22,.61,.36,1)] group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      ) : drawing ? (
        <div aria-hidden="true" className="relative aspect-[16/10]">
          <div className="absolute inset-y-0 right-0 w-[250%] [&>div]:block! [&>div]:rounded-none! [&>div]:ring-0!">{drawing}</div>
        </div>
      ) : (
        <div aria-hidden="true" className="grid aspect-[16/10] place-items-center">
          <Doodle name="system" className="h-16 w-16 text-muted" />
        </div>
      )}
    </div>
  );
}

/** A picture-led card; the whole card is one link, named by its title and described by the rest. */
function Card({ slug, size, heading: Heading }: { slug: string; size: "full" | "half"; heading: "h2" | "h3" }) {
  const s = snapshot(slug);
  const tag = status(slug, s?.when);
  const describedBy = [tag && `wk-${slug}-status`, s && `wk-${slug}-summary`, `wk-${slug}-meta`].filter(Boolean).join(" ");

  return (
    <li>
      <Link href={`/work/${slug}`} aria-labelledby={`wk-${slug}-title`} aria-describedby={describedBy} className="group grid content-start gap-4">
        <Visual slug={slug} size={size} />
        <div className="grid gap-1.5">
          {/* The status sits by the title, not on the picture, where it would cover the product's logo. */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Heading
              id={`wk-${slug}-title`}
              className={`font-medium leading-snug tracking-[-0.02em] transition-colors group-hover:text-accent ${size === "full" ? "text-2xl" : "text-xl"}`}
            >
              {name(slug)}
            </Heading>
            {tag && (
              <span id={`wk-${slug}-status`} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption leading-none ring-1 ring-border-strong ring-inset">
                {tag === "Live" && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />}
                {tag}
              </span>
            )}
          </div>
          {s && (
            <p id={`wk-${slug}-summary`} className="line-clamp-2 max-w-[72ch] text-compact text-muted">
              {s.summary}
            </p>
          )}
          <p id={`wk-${slug}-meta`} className="text-caption text-muted">
            {meta(slug)}
          </p>
        </div>
      </Link>
    </li>
  );
}

const sectionTitle = "text-subtitle font-medium";

export default function WorkIndex() {
  return (
    <div className="page-top pb-20 md:pb-24">
      <div className="container-premium @container">
        <h1>Case studies</h1>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted">
          Concepts are labelled; the{" "}
          <Link href="/portfolio" className="text-foreground underline decoration-border-strong underline-offset-4 hover:text-accent">
            design gallery
          </Link>{" "}
          has more screens.
        </p>

        {/* Real work: one card per row, two once the column is 1024px wide. Each card's title is an h2. */}
        <ul aria-label="Real work" className="mt-10 grid gap-x-8 gap-y-14 @5xl:grid-cols-2">
          {realWork.map((slug) => (
            <Card key={slug} slug={slug} size="full" heading="h2" />
          ))}
        </ul>

        {concepts.length > 0 && (
          <section aria-labelledby="wk-concepts" className="mt-20">
            <h2 id="wk-concepts" className={sectionTitle}>
              Concepts
            </h2>
            <ul className="mt-6 grid gap-x-6 gap-y-12 @2xl:grid-cols-2">
              {concepts.map((slug) => (
                <Card key={slug} slug={slug} size="half" heading="h3" />
              ))}
            </ul>
          </section>
        )}

        {more.length > 0 && (
          <section aria-labelledby="wk-more" className="mt-20">
            <h2 id="wk-more" className={sectionTitle}>
              More work
            </h2>
            <ul className="mt-4 grid gap-x-8 @2xl:grid-cols-2 @6xl:grid-cols-3">
              {more.map((slug) => (
                <li key={slug} className="border-t border-border">
                  <Link href={`/work/${slug}`} aria-labelledby={`wk-${slug}-title`} aria-describedby={`wk-${slug}-meta`} className="group grid gap-0.5 py-3.5">
                    <h3 id={`wk-${slug}-title`} className="text-compact font-medium transition-colors group-hover:text-accent">
                      {name(slug)}
                    </h3>
                    <p id={`wk-${slug}-meta`} className="text-caption text-muted">
                      {meta(slug)}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
