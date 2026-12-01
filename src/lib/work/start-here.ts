/**
 * The five case studies a first-time visitor should read, in order: real, shipped work first.
 * Shared by the sidebar ("Start here"), the /work index and the "Next case study" links, so they always agree.
 */
export const START_HERE: { slug: string; label: string; status?: string }[] = [
  { slug: "bloom-our-earth", label: "Bloom Our Earth", status: "Live" },
  { slug: "agentic-inventory", label: "MW-Inventory agent" },
  { slug: "ohworks", label: "ohworks", status: "In design" },
  { slug: "constructiviq-construction-cloud", label: "ConstructivIQ" },
  { slug: "design-systems-scale", label: "Design systems" },
];

/** Self-initiated concepts: listed last everywhere, and labelled as concepts. */
export const CONCEPTS = new Set(["ambient-memory", "takt", "hosamane", "healthai", "ott-platform"]);

/** Every case study in reading order: Start here, then client and shipped work, then concepts. */
export function readingOrder(allSlugs: string[]): string[] {
  const first = START_HERE.map((c) => c.slug).filter((s) => allSlugs.includes(s));
  const rest = allSlugs.filter((s) => !first.includes(s));
  return [...first, ...rest.filter((s) => !CONCEPTS.has(s)), ...rest.filter((s) => CONCEPTS.has(s))];
}
