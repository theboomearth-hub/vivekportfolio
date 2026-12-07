/**
 * What the shell knows about each page: its label (breadcrumbs, the agent's source chips), a one-line summary and,
 * for case studies, the role he played. Built on the server in the root layout and passed to the client shell, so the
 * agent can answer "summarise this" or "what was his role here?" even without the model, and the big case-study
 * data never ships to the browser.
 */
import { getAllPosts } from "@/lib/blog";
import { PAGES } from "@/lib/agent/knowledge";
import { caseStudyIndex } from "@/lib/work/index";
import { readingOrder } from "@/lib/work/start-here";
import { projectData } from "@/lib/work/project-data";
import { facts as bloomFacts } from "@/lib/work/bloom-our-earth";
import { facts as inventoryFacts } from "@/lib/work/agentic-inventory";
import { facts as ambientFacts } from "@/lib/work/ambient-memory";
import { facts as ottFacts } from "@/lib/work/ott-platform";
import { facts as ohworksFacts } from "@/lib/work/ohworks";
import { facts as healthFacts } from "@/lib/work/healthai";
import { facts as hosamaneFacts } from "@/lib/work/hosamane";
import { facts as taktFacts } from "@/lib/work/takt";

export interface PageInfo {
  href: string;
  label: string;
  summary?: string;
  role?: string;
  image?: string;
}

const CUSTOM_FACTS: Record<string, { term: string; detail: string }[]> = {
  "bloom-our-earth": bloomFacts,
  "agentic-inventory": inventoryFacts,
  "ambient-memory": ambientFacts,
  "ott-platform": ottFacts,
  ohworks: ohworksFacts,
  healthai: healthFacts,
  hosamane: hosamaneFacts,
  takt: taktFacts,
};

/** Hand-written summaries for the pages that aren't case studies or posts, in the site's own words. */
const STATIC: Record<string, string> = {
  "/": "Vivekanand Choudhari's portfolio: Head of Design and senior product designer with 10 years across consumer, B2B SaaS and AI products. Start with Bloom Our Earth (live), the MW-Inventory agent and the design system behind Moving Walls' 7 products.",
  "/work": "Every case study: five to start with (live products, the Moving Walls agent and design system, ConstructivIQ), then more client work, then self-initiated concepts, labelled as such.",
  "/process": "His method from idea to shipped: Understand, Decide, Design and Ship, as eight stages with kill criteria at every gate and a paradigm choice between agentic, hybrid, traditional and zero-UI.",
  "/about": "Who he is: a design leader who works where design and engineering meet, currently leading design across a 7-product DOOH portfolio at Moving Walls and a team of 9+ designers and 12+ front-end developers.",
  "/resume": "His résumé, matching the PDF: key achievements, then Moving Walls, ConstructivIQ, Slate Technologies, Quinnox, Microland and Knowledge Lens, plus key projects, skills and certification.",
  "/contact": "How to reach him: email, or find a time to talk. Open to Head of Design, design lead and senior product designer roles, and to consulting.",
  "/blog": "His writing on design systems, AI and agentic design, and front-end craft.",
  "/portfolio": "The design gallery: real screens with short explanations, including FlexEHR, the Quinnox AIOps platform, ShemarooMe and concept studies.",
  "/craft": "Ten interactive labs on the psychology and physics behind interface decisions: Fitts's law, Hick's law, pop-out search, latency, perceptual colour, springs and more.",
  "/research/forma": "Forma: an open-core platform that lets one SaaS product adapt to every user. Research stage, no customers yet; figures there are targets.",
  "/research/lokul": "Lokul: a hyperlocal platform for urban India that makes nearby kiranas, home cooks and coaches findable, verified and paid. Research project.",
  "/hosamane": "Hosamane, his working agentic home-search prototype for Bengaluru, running on this site with fictional listings.",
};

function roleFor(slug: string): string | undefined {
  const custom = CUSTOM_FACTS[slug]?.find((f) => f.term === "Role")?.detail;
  if (custom) return custom;
  const p = projectData[slug];
  return p?.role ? `${p.role.title}. ${p.role.scope}` : undefined;
}

/** Case-study hrefs in reading order (Start here, client work, concepts), for "Next case study". */
export function caseOrder(): string[] {
  return readingOrder(caseStudyIndex.map((c) => c.slug)).map((slug) => `/work/${slug}`);
}

let cached: PageInfo[] | null = null;

export function pageInfos(): PageInfo[] {
  if (cached) return cached;
  const posts = new Map(getAllPosts().map((p) => [`/blog/${p.slug}`, p.excerpt]));
  const studies = new Map(caseStudyIndex.map((c) => [`/work/${c.slug}`, c]));
  cached = PAGES.map(({ href, label }) => {
    const study = studies.get(href);
    if (study) return { href, label: study.title.split(":")[0], summary: study.description, role: roleFor(study.slug), image: study.image };
    return { href, label, summary: STATIC[href] ?? posts.get(href) };
  });
  return cached;
}
