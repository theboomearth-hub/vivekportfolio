/**
 * Homepage content (Nov 2026 "Calm + agentic" redesign).
 *
 * Every number here is taken from the matching case study in
 * src/lib/work/project-data.ts — keep them in sync when a case study changes.
 * Plain data (no JSX), so both the server page and the client agent can import it.
 */

export type CardId = "nocode" | "ehr" | "civ" | "ds";
export type RoleKey = "recruiter" | "hiring" | "founder" | "designer";
export type Sketch = "agentic" | "builder" | "timeline" | "gantt" | "tokens";

export interface Metric {
  value: string;
  label: string;
  /** Render as "label value" (e.g. "NPS 32 → 71") instead of "value label". */
  labelFirst?: boolean;
}

export const credentials = [
  { term: "Currently", detail: "Leading UI, UX and product design across Moving Walls’ 7-product DOOH portfolio" },
  { term: "Previously", detail: "ConstructivIQ, Slate Technologies, Quinnox, Microland and Knowledge Lens" },
];

/**
 * Flagship: the MW-Inventory agent use case (designed and built solo, live prototype).
 * Figures are product facts, not outcomes — there is no usage data for a prototype.
 * The previous flagship (the NDA agentic DSP, mw-activate) is in the "Also" row.
 */
export const flagship = {
  slug: "agentic-inventory",
  domain: "Agentic AI · Design and build",
  status: "Live prototype",
  title: "An agent that takes a DOOH campaign from search to debrief",
  desc: "MW-Inventory, designed and built end to end: planners ask in plain language, and the agent calls typed tools and answers with interactive views for every stage of the campaign.",
  image: {
    src: "/work/agentic-inventory/product-frame.jpg",
    width: 2000,
    height: 1250,
    alt: "MW-Inventory desktop app showing an AI-built media plan for $5,000 a day across six screens and three cities.",
  },
  figures: [
    { value: "18", label: "agent tools across the campaign" },
    { value: "6", label: "stages in one conversation" },
    { value: "Solo", label: "design and engineering" },
  ],
  /** The same story as `summary`, short enough to read at a glance (shown as a three-step strip). */
  steps: [
    { label: "Problem", title: "Six tools to plan one campaign", doodle: "windows" },
    { label: "Approach", title: "One conversation, 18 typed tools", doodle: "chat" },
    { label: "Result", title: "Search to debrief, in a working prototype", doodle: "rise" },
  ],
  summary: [
    "Problem: planning one DOOH campaign meant juggling inventory sheets, maps, audience data, rate cards, proposals and pacing reports across tools.",
    "Approach: one conversation backed by 18 typed tools. Every answer renders as an interactive view with next steps, and booking stays an explicit step the planner takes.",
    "Result: a working prototype I designed and built end to end, covering search, planning, proposals, booking, pacing and debriefs.",
  ],
};

/**
 * The two products where he is Head of Design, shown first in the hero and in Selected work.
 * Only Bloom Our Earth is public; ohworks is labelled as not yet public (its screens are design-system templates).
 */
export const headOfDesign = [
  {
    slug: "bloom-our-earth",
    name: "Bloom Our Earth",
    status: "Live",
    domain: "Head of Design · Live product",
    title: "A live wellbeing and climate platform for employers, with proof behind every number",
    url: "https://bloomourearth.com",
    image: { src: "/work/bloom-our-earth/cover.jpg", width: 1600, height: 1000, alt: "Bloom Our Earth home page with a sample company dashboard and phone app." },
  },
  {
    slug: "ohworks",
    name: "ohworks",
    status: "In design",
    domain: "Head of Design · Not yet public",
    title: "An open billboard marketplace where the media owner is always the seller",
    url: null,
    image: { src: "/work/ohworks/cover.jpg", width: 1600, height: 1000, alt: "ohworks listings page for Koramangala with listing cards and a map." },
  },
] as const;

export interface ProjectCardData {
  id: CardId;
  slug: string;
  domain: string;
  years: string;
  title: string;
  metrics: Metric[];
  sketch: Sketch;
  /** A real product screen, shown instead of the stylised sketch when one can be published. */
  screen?: { src: string; width: number; height: number; label: string };
}

export const projectCards: ProjectCardData[] = [
  {
    id: "nocode",
    slug: "nocode-platform",
    domain: "Key project · Flexbuild.io",
    years: "2018–22",
    title: "A visual app builder that ships 80% faster",
    metrics: [{ value: "80%", label: "faster, concept to delivery" }],
    sketch: "builder",
  },
  {
    id: "ehr",
    slug: "ehr-platform",
    domain: "Key project · FlexEHR",
    years: "2024–26",
    title: "One patient record, from registration to same-day discharge",
    metrics: [{ value: "7 → 2", label: "clicks in the procedure flow" }, { value: "Live", label: "patient site at flexehr.in" }],
    sketch: "timeline",
    screen: { src: "/work/gallery/flexehr/booking-slots.jpg", width: 1600, height: 1287, label: "Real screen · patient booking" },
  },
  {
    id: "civ",
    slug: "constructiviq-construction-cloud",
    domain: "ConstructivIQ · Construction cloud",
    years: "2023–24",
    title: "Designed a construction cloud from the ground up",
    metrics: [{ value: "Submittals + Materials", label: "workflows" }, { value: "One", label: "design system for every team" }],
    sketch: "gantt",
  },
  {
    id: "ds",
    slug: "design-systems-scale",
    domain: "Design systems · Moving Walls",
    years: "2025–",
    title: "One shared design system across 7 DOOH products",
    metrics: [{ value: "3 → 7", label: "Products", labelFirst: true }, { value: "+25%", label: "usability and satisfaction" }],
    sketch: "tokens",
  },
];

export const DEFAULT_ORDER: CardId[] = ["nocode", "ehr", "civ", "ds"];

/** Employer work first, then self-initiated concepts (labelled as concepts on their pages). */
export const alsoProjects = [
  { slug: "mw-activate", label: "MW Activate DSP" },
  { slug: "mw-posterops", label: "MW PosterOps" },
  { slug: "iiot-smart-factory", label: "IIoT Smart Factory" },
  { slug: "bigdata-analytics", label: "Big Data Analytics" },
  { slug: "ambient-memory", label: "Ambient Memory (concept)" },
  { slug: "hosamane", label: "Hosamane (concept)" },
  { slug: "healthai", label: "HealthAI (concept)" },
];

/** Domains from the résumé, shown as chips instead of a sentence. */
export const domains = ["AdTech · DOOH", "AI agents", "Construction cloud", "Healthcare EHR", "AIOps", "IIoT", "Big data", "No-code"];

export const processSteps = [
  { n: "01", title: "Understand", body: "Check the problem is real, write the brief with its kill criteria, then research." },
  { n: "02", title: "Decide", body: "Map findings to psychology principles, then choose the right paradigm: agentic, hybrid, traditional or zero-UI." },
  { n: "03", title: "Design", body: "Flows that include failure paths, and interfaces built on the token system." },
  { n: "04", title: "Ship", body: "Launch against metrics that can’t be gamed, and stop when the numbers say so." },
];

/** Labels must match the facts list rendered on the homepage (used for highlighting). */
export type FactLabel = "Experience" | "Currently" | "Focus" | "Builds with" | "Research" | "Based in";

/** What the agent changes on the page when a visitor says who they are. */
export const roles: Record<
  RoleKey,
  { who: string; label: string; order: CardId[]; facts: FactLabel[]; cta: string; note: string; changes: string[] }
> = {
  recruiter: {
    who: "I’m a recruiter",
    label: "recruiters",
    order: ["ehr", "civ", "ds", "nocode"],
    facts: ["Experience", "Currently", "Based in"],
    cta: "Share a role",
    note: "Open to Head of Design, Design Lead and Lead Product Designer roles, full-time, in Bengaluru or remote. Replies within 24 hours.",
    changes: [
      "Added a hiring snapshot under the intro",
      "Highlighted experience, current role and location",
      "Sorted the project cards newest first",
      "Changed the contact button to “Share a role”",
    ],
  },
  hiring: {
    who: "I’m a hiring manager",
    label: "hiring managers",
    order: ["ds", "civ", "nocode", "ehr"],
    facts: ["Focus", "Builds with"],
    cta: "Discuss the role",
    note: "Designs the system, writes the production React and measures the outcome. Leads and mentors 9+ designers and 12+ front-end developers at Moving Walls.",
    changes: [
      "Added a note on how he works with engineering",
      "Moved the design-systems work to the top",
      "Highlighted focus and tools",
      "Changed the contact button to “Discuss the role”",
    ],
  },
  founder: {
    who: "I’m a founder",
    label: "founders",
    order: ["civ", "nocode", "ehr", "ds"],
    facts: ["Builds with", "Currently"],
    cta: "Discuss a project",
    note: "Takes products from first research to shipped code: Head of Design on Bloom Our Earth, live today, where he also built the React front end.",
    changes: [
      "Added a note on research-to-shipped-code work",
      "Moved the construction-cloud build to the top",
      "Highlighted tools and current role",
      "Changed the contact button to “Discuss a project”",
    ],
  },
  designer: {
    who: "I’m a designer",
    label: "designers",
    order: ["ds", "ehr", "nocode", "civ"],
    facts: ["Research", "Focus"],
    cta: "Say hello",
    note: "Start with the token-psychology post, then the process page. Both explain the why, not just the what.",
    changes: [
      "Added a reading path: token post, then process",
      "Moved design systems and healthcare UX up",
      "Highlighted research and focus",
      "Changed the contact button to “Say hello”",
    ],
  },
};

/** DOM ids the agent scrolls to (sources, tour stops). */
export const anchors = {
  heroTitle: "hero-title",
  heroAsk: "hero-ask",
  flagship: "flagship",
  card: (id: CardId) => `card-${id}`,
  processSteps: "process-steps",
  facts: "facts",
  post: (slug: string) => `post-${slug}`,
  contactTitle: "contact-title",
};
