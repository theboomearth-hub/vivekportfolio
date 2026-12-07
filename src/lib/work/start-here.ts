/** The five case studies featured as "Start here" on /work. The order everywhere else is PRIORITY, below. */
export const START_HERE: { slug: string; label: string; status?: string }[] = [
  { slug: "bloom-our-earth", label: "Bloom Our Earth", status: "Live" },
  { slug: "agentic-inventory", label: "MW-Inventory agent" },
  { slug: "ohworks", label: "ohworks", status: "In design" },
  { slug: "constructiviq-construction-cloud", label: "ConstructivIQ" },
  { slug: "design-systems-scale", label: "Design systems" },
];

/** Short names for the sidebar's Work list, which must fit one line in a narrow column. Unlisted slugs fall back to the title. */
export const NAV_LABEL: Record<string, string> = {
  "mw-activate": "pDOOH agentic layer",
  "mw-cinema": "MW Cinema",
  "mw-posterops": "MW PosterOps",
  "ai-strategy": "Agentic UI roadmap",
  "nocode-platform": "Flexbuild.io",
  "ehr-platform": "FlexEHR",
  "construction-ai": "Construction AI",
  "iot-dashboard": "CPCB air quality",
  "ev-bike-platform": "EV bike platform",
  "iiot-smart-factory": "IIoT smart factory",
  "bigdata-analytics": "Big data analytics",
  "ambient-memory": "Ambient Memory",
  takt: "Takt",
  hosamane: "Hosamane",
  healthai: "HealthAI",
  "ott-platform": "ShemarooMe OTT",
};

/** Self-initiated concepts: listed last everywhere, and labelled as concepts. */
export const CONCEPTS = new Set(["ambient-memory", "takt", "hosamane", "healthai"]);

/**
 * Every case study, most detailed first (measured 7 Dec 2026 on the rendered pages: sections, words, screens and
 * controls), with real work ahead of the concepts and the text-only template pages last. Ties: MW-Inventory before
 * ohworks (live prototype); HealthAI, Hosamane and Takt kept in their earlier order. Drives the sidebar's Work list,
 * the top bar's ‹ n / N › and "Next case study".
 */
export const PRIORITY = [
  // Real work with screens
  "ott-platform",
  "agentic-inventory",
  "ohworks",
  "bloom-our-earth",
  // Full concept case studies
  "ambient-memory",
  "healthai",
  "hosamane",
  "takt",
  // Template pages, six sections
  "mw-activate",
  "design-systems-scale",
  "constructiviq-construction-cloud",
  "nocode-platform",
  // Template pages, four sections
  "ai-strategy",
  "ev-bike-platform",
  "mw-cinema",
  "mw-posterops",
  "ehr-platform",
  "construction-ai",
  "iot-dashboard",
  "iiot-smart-factory",
  "bigdata-analytics",
];

/** Every case study in PRIORITY order; a case study not yet ranked goes last, so a new one is never lost. */
export function readingOrder(allSlugs: string[]): string[] {
  const ranked = PRIORITY.filter((s) => allSlugs.includes(s));
  return [...ranked, ...allSlugs.filter((s) => !ranked.includes(s))];
}

/**
 * The first FEATURED_COUNT case studies in PRIORITY have real screens or full concept pages; the rest are text-led
 * and are grouped as "More work" in the menu and on /work.
 */
export const FEATURED_COUNT = 8;

export function isMoreWork(slug: string): boolean {
  const i = PRIORITY.indexOf(slug);
  return i === -1 || i >= FEATURED_COUNT;
}
