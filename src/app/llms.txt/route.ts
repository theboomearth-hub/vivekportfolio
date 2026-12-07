import { getAllPosts } from "@/lib/blog";
import { projectData } from "@/lib/work/project-data";
import { gallerySets } from "@/lib/work/gallery";
import { CONTACT_EMAIL, EXPERIENCE, HEADLINE, SITE_URL } from "@/lib/site";
import { faqs } from "@/lib/faq";

// Built once at build time from the same data the site renders, so it never drifts.
export const dynamic = "force-static";

/**
 * /llms.txt — a plain-Markdown map of the site for AI assistants
 * (https://llmstxt.org). Lets a visitor's own agent read the portfolio directly.
 */
export function GET() {
  const projects = Object.entries(projectData)
    .map(([slug, p]) => `- [${p.title}](${SITE_URL}/work/${slug}): ${p.category}${p.timeline ? `, ${p.timeline}` : ""}. ${p.heroDesc}`)
    .join("\n");

  const gallery = gallerySets
    .map((set) => `- [${set.title}](${SITE_URL}/portfolio#${set.slug}) (${set.kind}, ${set.when}): ${set.summary}`)
    .join("\n");

  const posts = getAllPosts()
    .map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}) (${post.date}): ${post.excerpt}`)
    .join("\n");

  const body = `# Vivekanand Choudhari

> ${HEADLINE}, Bengaluru, India. ${EXPERIENCE} designing consumer, B2B SaaS and AI products used by over a million people. Currently leads design across a 7-product programmatic DOOH portfolio at Moving Walls and a team of 9+ designers and 12+ front-end developers. Previously ConstructivIQ, Slate Technologies, Quinnox, Microland and Knowledge Lens.

Open to full-time roles and consulting. Contact: ${CONTACT_EMAIL} (replies within 24 hours).

## Case studies

- [Bloom Our Earth: proof behind every number](${SITE_URL}/work/bloom-our-earth): Head of Design, live product (https://bloomourearth.com). A wellbeing, community and climate platform for employers, launching in Malaysia: product strategy, UX, the design system and the React front end, shipped on Google Cloud Run, Neon Postgres and Cloudflare.
- [ohworks: every billboard, findable](${SITE_URL}/work/ohworks): Head of Design, not yet public. An open listings marketplace for out-of-home advertising where the media owner is always the seller: positioning, information architecture, brand identity and a coded design system. Screens are design-system templates with example data.
- [ShemarooMe: one streaming service, six screens, two markets](${SITE_URL}/work/ott-platform): Client work for Shemaroo Entertainment, 2018–2019, plus a 2027 concept. Its streaming service across Android, iOS, mobile web, the website, Apple TV and Roku, for India and the US: 638 screens and 71 flows in the design file, the 2019 trial and device rules, and Mehfil, a 2027 concept for families watching together (not built or tested).
- [MW-Inventory: an agent from search to debrief](${SITE_URL}/work/agentic-inventory): Agentic AI, designed and built solo (live prototype). A DOOH planning agent with 18 typed tools across discover, plan, propose, book, monitor and learn; every answer renders as an interactive view, and booking stays an explicit step the planner takes.
- [Hosamane: an agent that does a good broker's legwork](${SITE_URL}/work/hosamane): Agentic AI for Bengaluru home search (rent and buy), designed and built end to end (design concept with a working prototype). Desk research with 300 coded App Store reviews and sourced market facts; 19 typed tools with server-checked approvals and a never list; prototype captured at four screen sizes; 30 of 30 agent tests and 34 of 34 accessible states.
- [Try Hosamane](${SITE_URL}/hosamane): The working agent itself, running on this site. Describe a move in Bengaluru and it searches 60 fictional listings, checks them, works out the real cost and asks before contacting anyone.
- [HealthAI: from symptoms to a doctor’s plan](${SITE_URL}/work/healthai): Healthcare, designed end to end (design concept). An AI-first patient app for India: symptom check and triage, booking, UPI payment, video consultation and records, with the user flow, service blueprint, card sort, information architecture, accessibility results and 50 screens across phone, tablet and web.
- [Ambient Memory: from cluttered to calm](${SITE_URL}/work/ambient-memory): AI product, designed end to end as a concept (studies prepared, not run). An always-available AI memory layer: research plan, personas, card-sort kit, information architecture, 35 screens in light and dark from one token set, a prototype, an accessibility audit, privacy by design and a launch plan.
${projects}

## Design gallery (real screens, with explanations)

${gallery}

## Pages

- [Process](${SITE_URL}/process): An 8-stage method from signal to ship, with kill criteria at every stage and a paradigm gate (agentic, hybrid, traditional or zero-UI).
- [About](${SITE_URL}/about): Background, skills and experience.
- [Résumé](${SITE_URL}/resume): Full work history.
- [Contact](${SITE_URL}/contact)

## Writing

${posts}

## Questions people ask

${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Research

- [Forma research](${SITE_URL}/research/forma): An open-core platform that lets one SaaS product adapt to every user: architecture, components, personas, market and status.
- [Lokul.club research](${SITE_URL}/research/lokul): A hyperlocal platform for urban India that makes the kirana, home cook and coach within 200 metres findable, verified and paid.

## Craft: interaction labs

Ten interactive experiments at ${SITE_URL}/craft. Each measures the visitor, plots the result against published research and says what it changes in an interface:
- Fitts's law lab: pointing time against index of difficulty, and what sticky targets give back.
- Hick's law vs. searching: log-time choice when positions are predictable, linear search when they aren't.
- Pop-out search: feature vs. conjunction search (Treisman and Gelade), and why one accent colour works.
- Latency threshold: a 2-down/1-up staircase that finds the smallest lag the visitor can detect.
- Area lies, length doesn't: Stevens' power law and Cleveland and McGill's ranking of chart encodings.
- Perceptual colour ramps: HSL vs. OKLCH lightness, and where white text passes WCAG AA by hue.
- Spring physics: damping ratio, settling, overshoot, and why springs survive interruption.
- Change blindness: the flicker paradigm (Rensink et al.) on a live dashboard, and what a highlight fixes.
- Progress bar illusions: backwards-moving ribs and bars that speed up at the end feel faster.
- Trust calibration: approving an agent's proposals, scored with signal detection theory (d′ and bias).

## Optional

- [Experiments](${SITE_URL}/experiments)
- [Full text for AI assistants](${SITE_URL}/llms-full.txt): every case study and post in full.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
