import Link from "next/link";
import { Code2, Layers, ShieldCheck, Target, type LucideIcon } from "lucide-react";
import { ShowMore } from "@/components/case/CaseParts";
import CareerTimeline from "@/components/sketch/CareerTimeline";
import { StatTiles } from "@/components/sketch/charts";
import { Ladder, StackDiagram } from "@/components/sketch/structures";
import Doodle from "@/components/sketch/Doodle";
import DrawOnView from "@/components/sketch/DrawOnView";
import { numbers } from "@/lib/career";
import { faqs } from "@/lib/faq";
import { HEADLINE } from "@/lib/site";

/*
 * About, as a page you skim: who, where he has worked, how he works, then everything else behind "Show".
 * Figures come from the résumé (src/lib/career.ts); the Moving Walls achievements live on /resume, linked below.
 * Metadata, the ProfilePage JSON-LD and the FAQPage markup are in about/layout.tsx; the FAQ is shown under "Show".
 */

/* ─── How I work: four beliefs from the principles and the agent ladder below ─── */
const howIWork: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Target, title: "Problem first", text: "Every design decision traces back to a validated user need or business goal." },
  { icon: Code2, title: "I build what I design", text: "I own the journey from Figma to production: no handoff friction, no translation loss." },
  { icon: Layers, title: "Systems people adopt", text: "A design system only works if people adopt it, so I make it easier to use than to bypass." },
  { icon: ShieldCheck, title: "Agents ask first", text: "Agents inform and prepare; anything that contacts a person, books or spends waits for your tap." },
];

/* ─── The stack I work across, top (newest) to bottom ─── */
const stack = [
  { name: "AI products", text: "Agents with typed tools and approval steps, designed and built end to end.", doodle: <Doodle name="ai" className="h-10 w-10" />, accent: true },
  { name: "Front-end engineering", text: "Production React and Next.js: I build what I design.", doodle: <Doodle name="code" className="h-10 w-10" i={1} /> },
  { name: "Design systems", text: "Component libraries and tokens that keep products consistent.", doodle: <Doodle name="system" className="h-10 w-10" i={2} /> },
  { name: "Product design", text: "End-to-end UI/UX: research, wireframes, prototypes, interaction design.", doodle: <Doodle name="ui" className="h-10 w-10" i={3} /> },
  { name: "Design strategy", text: "Align design direction with business goals, and measure the impact.", doodle: <Doodle name="approach" className="h-10 w-10" i={4} /> },
];

const asLeader = [
  { title: "Team building and hiring", desc: "Recruit, mentor and grow designers from junior to senior." },
  { title: "Design ops and process", desc: "Establish workflows, review cadences and tooling that keep teams efficient." },
  { title: "Design strategy", desc: "Align design direction with business goals and measure impact." },
  { title: "Stakeholder management", desc: "Translate design decisions into business language leaders trust." },
  { title: "Design culture", desc: "Foster critique, experimentation and continuous learning through team rituals." },
];

const asPractitioner = [
  { title: "Design systems", desc: "Architect component libraries and tokens that keep products consistent." },
  { title: "Product design", desc: "End-to-end UI/UX: research, wireframes, prototypes, interaction design." },
  { title: "Front-end engineering", desc: "Ship production React and Next.js code: I build what I design." },
  { title: "Data visualisation", desc: "Turn complex datasets into clear, actionable visual stories." },
  { title: "Design-to-code bridge", desc: "Close the gap between design and engineering with pixel-perfect fidelity." },
];

/* The principles not already on the four cards. */
const morePrinciples = [
  { title: "Design for the 80%, extend for the 20%", desc: "Platform thinking over bespoke solutions. Solve the common case elegantly, then provide escape hatches for edge cases, not the other way around." },
  { title: "Ship to learn, iterate to impact", desc: "Perfect is the enemy of shipped. Ship a thin slice of value, measure what happens, learn, and compound." },
  { title: "Accessibility is a design constraint, not a checklist", desc: "Inclusive design isn’t a final polish step. WCAG considerations go into every component, every interaction and every content decision, from the first sketch." },
];

const aiBeliefs = [
  { title: "Augment, don’t replace", desc: "AI amplifies my creativity and speed, but the design decisions and user empathy remain deeply human." },
  { title: "Automate the mundane", desc: "If I do it more than twice, I build a pipeline: n8n, Make and Zapier handle the repetitive." },
  { title: "Stay tool-agnostic", desc: "The best tool is the one that solves the problem: no loyalty, only effectiveness." },
];

/* How much an agent may do on its own, as in the Hosamane and MW-Inventory case studies. */
const agentLadder = [
  { level: "Inform", note: "Search, check and summarise. Always on, always with sources." },
  { level: "Prepare", note: "Drafts, plans and proposals you look at before anything moves." },
  { level: "Act with approval", note: "Anything that contacts a person, books or spends waits for your tap.", tone: "accent" as const },
  { level: "Never", note: "Pay, sign, or judge people on who they are. No tool is built for it.", tone: "never" as const },
];

const writing = [
  { title: "Design Thinking in AdTech: How OOH is Going Digital", date: "Mar 2026", href: "/blog/design-thinking-adtech-ooh" },
  { title: "Building Design Systems That Scale", date: "Feb 2026", href: "/blog/building-design-systems-scale" },
  { title: "AI is Changing How We Design: Here’s How I Use It", date: "Jan 2026", href: "/blog/ai-changing-design" },
  { title: "System Design for Designers: Think Like an Engineer", date: "Dec 2025", href: "/blog/system-design-for-designers" },
];

/* ─── Skills and tools ─── */
const skills = [
  { category: "Design", items: ["UI/UX Design", "Design Systems", "Interaction Design", "User Research", "Wireframing", "Prototyping", "Visual Design", "Design Thinking"] },
  { category: "Tools", items: ["Figma", "Framer", "Adobe CC", "Storybook", "Miro", "Maze", "Principle", "ProtoPie"] },
  { category: "Development", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "D3.js", "HTML/CSS", "Git"] },
  { category: "Domain", items: ["AdTech (OOH/DOOH)", "Healthcare (EHR)", "IoT & BigData", "OTT Platforms", "SaaS / B2B", "NoCode/LowCode"] },
  { category: "UX strategy and ops", items: ["Personas & JTBD", "User Journey Mapping", "UX Strategy", "Usability Testing", "UX Metrics & KPIs", "Stakeholder Workshops"] },
  { category: "AdTech / OOH", items: ["Programmatic DOOH", "OpenRTB 2.6", "IAB Taxonomies", "DSP / SSP Ecosystems", "Inventory & Yield", "Proof-of-Play & Verification"] },
];

const aiTools = [
  { category: "Coding and development", tools: [["Cursor", "AI-powered IDE"], ["Claude Code", "Terminal coding agent"], ["GitHub Copilot", "Code completion"], ["Claude", "Complex reasoning"], ["Emergent", "Agentic app builder"], ["Replit", "Cloud AI coding"]] },
  { category: "Assistants and research", tools: [["Figma Make", "AI concept-to-prototype"], ["UX Pilot", "AI UX co-pilot"], ["v0", "AI UI prototyping"], ["ChatGPT", "Research and brainstorm"], ["Gemini", "Multi-modal AI"], ["Perplexity", "AI search engine"], ["Bolt.new", "Full-stack builder"], ["NotebookLM", "AI notebook"]] },
  { category: "Automation and creative", tools: [["n8n", "Workflow automation"], ["Make", "Visual automation"], ["Zapier", "Quick integrations"], ["Midjourney", "Image generation"], ["DALL·E", "OpenAI images"], ["Figma AI", "AI-assisted design"]] },
];

const label = "font-mono text-xs uppercase tracking-[0.06em] text-muted";
const chip = "rounded-full bg-surface px-3 py-1.5 text-caption ring-1 ring-border ring-inset";

/** The initials mark, as in the menu, drawn large: there is no photo on this site. */
function InitialsMark() {
  return (
    <DrawOnView className="shrink-0">
      <svg viewBox="0 0 120 120" className="h-24 w-24 md:h-28 md:w-28" aria-hidden="true">
        <circle cx="60" cy="60" r="54" className="fill-surface stroke-border-strong" strokeWidth="1.5" />
        <path className="sk-draw stroke-accent" pathLength={1} d="M50 116A57 57 0 0 1 6.4 40.5" fill="none" strokeWidth="2.5" strokeLinecap="round" filter="url(#sk-wobble)" />
        <text x="60" y="68" textAnchor="middle" className="fill-foreground font-mono" fontSize="26" letterSpacing="2">
          VC
        </text>
      </svg>
    </DrawOnView>
  );
}

export default function AboutPage() {
  return (
    <article className="page-top pb-20 md:pb-24">
      <div className="container-premium">
        {/* ── Hero ── */}
        <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
          <InitialsMark />
          <div className="min-w-0">
            <h1>Vivekanand Choudhari</h1>
            <p className="mt-3 text-lg">
              {HEADLINE} <span className="text-muted">· Bengaluru</span>
            </p>
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">
              A design leader who works where design and engineering meet: research, then the system, then the React that ships it.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/contact" className="btn-primary">
                Get in touch
              </Link>
              <Link href="/resume" className="inline-flex min-h-11 items-center font-medium underline decoration-border-strong underline-offset-4 hover:text-accent">
                See the résumé
              </Link>
            </div>
          </div>
        </header>

        <div className="mt-12">
          <StatTiles items={numbers} />
        </div>

        {/* ── Career ── */}
        <section aria-labelledby="career-title" className="mt-20">
          <h2 id="career-title" className="text-title">Where I’ve worked</h2>
          <CareerTimeline detailed className="mt-8" />
          <ul aria-label="Education, certification and languages" className="mt-8 flex flex-wrap gap-2">
            <li className={chip}>Cert · HFI Human Factors / Usability</li>
            <li className={chip}>MBA (IT) · BCA</li>
            <li className={chip}>
              <span className="sr-only">Languages: English, Hindi, Marathi, Kannada</span>
              <span aria-hidden="true">EN · HI · MR · KN</span>
            </li>
          </ul>
        </section>

        {/* ── How I work ── */}
        <section aria-labelledby="how-title" className="@container mt-20">
          <h2 id="how-title" className="text-title">How I work</h2>
          <DrawOnView className="mt-8 grid gap-4 @min-[520px]:grid-cols-2 @min-[1040px]:grid-cols-4">
            {howIWork.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="sk-fade rounded-2xl bg-surface p-6 ring-1 ring-border ring-inset" style={{ "--sk-i": i } as React.CSSProperties}>
                <Icon aria-hidden="true" size={48} strokeWidth={1.25} className="text-accent" />
                <h3 className="mt-5 text-lg">{title}</h3>
                <p className="mt-2 text-compact leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </DrawOnView>
        </section>

        {/* ── Everything else, on request ── */}
        <section aria-labelledby="more-title" className="mt-20">
          <h2 id="more-title" className="text-title">More about me</h2>
          <ShowMore label="Show skills and tools" className="mt-6">
            <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
              {skills.map((s) => (
                <div key={s.category}>
                  <h3 className={label}>{s.category}</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {s.items.map((it) => (
                      <li key={it} className={chip}>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {/* /blog/ai-changing-design links to /about#ai-tools; browsers open the panel to show it. */}
            <h3 id="ai-tools" className="mt-10 scroll-mt-28 text-lg">
              AI tools I use
            </h3>
            <div className="mt-4 grid gap-x-10 gap-y-6 md:grid-cols-3">
              {aiTools.map((c) => (
                <div key={c.category}>
                  <h4 className={label}>{c.category}</h4>
                  <ul className="mt-3 grid gap-1.5 text-compact">
                    {c.tools.map(([name, desc]) => (
                      <li key={name}>
                        {name} <span className="text-muted">· {desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ShowMore>

          <ShowMore label="Show the longer story" className="mt-3">
            <h3 className="text-lg">The full stack of design</h3>
            <p className="mt-2 max-w-[62ch] text-compact leading-relaxed text-muted">Not just screens: the systems, the code and the strategy behind them.</p>
            <div className="mt-6">
              <StackDiagram layers={stack} />
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {[
                { heading: "As a design leader", items: asLeader },
                { heading: "As a practitioner", items: asPractitioner },
              ].map((col) => (
                <div key={col.heading}>
                  <h3 className="text-lg">{col.heading}</h3>
                  <ul className="mt-3 grid gap-3">
                    {col.items.map((it) => (
                      <li key={it.title} className="text-compact leading-relaxed">
                        <span className="font-medium">{it.title}.</span> <span className="text-muted">{it.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h3 className="mt-10 text-lg">More principles</h3>
            <ul className="mt-3 grid gap-3">
              {morePrinciples.map((p) => (
                <li key={p.title} className="text-compact leading-relaxed">
                  <span className="font-medium">{p.title}.</span> <span className="text-muted">{p.desc}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 text-lg">How I think about AI</h3>
            <ul className="mt-3 grid gap-3">
              {aiBeliefs.map((p) => (
                <li key={p.title} className="text-compact leading-relaxed">
                  <span className="font-medium">{p.title}.</span> <span className="text-muted">{p.desc}</span>
                </li>
              ))}
            </ul>
            <h4 className="mt-8 text-compact font-medium">How much I let an agent do on its own</h4>
            <p className="mt-1 max-w-[60ch] text-compact text-muted">
              The same ladder runs through both agents I&apos;ve built: each step up needs more from the person, and the top step never happens.
            </p>
            <div className="mt-5">
              <Ladder rungs={agentLadder} />
            </div>

            <h3 className="mt-10 text-lg">Writing</h3>
            <ul className="mt-3 grid gap-1">
              {writing.map((w) => (
                <li key={w.href} className="flex items-baseline gap-3">
                  <span className="w-16 shrink-0 font-mono text-xs text-muted">{w.date}</span>
                  <Link href={w.href} className="inline-flex min-h-11 items-center underline decoration-border-strong underline-offset-4 hover:text-accent">
                    {w.title}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-10 text-compact text-muted">
              Roles, dates and achievements in full are on the{" "}
              <Link href="/resume" className="text-foreground underline decoration-border-strong underline-offset-4 hover:text-accent">
                résumé
              </Link>
              .
            </p>
          </ShowMore>

          {/* The same answers are marked up as FAQPage in about/layout.tsx, from src/lib/faq.ts. */}
          <ShowMore label="Show questions people ask" className="mt-3">
            <dl id="faq" className="grid gap-x-12 gap-y-6 md:grid-cols-2">
              {faqs.map((f) => (
                <div key={f.q} className="border-t border-border pt-4">
                  <dt className="font-medium">{f.q}</dt>
                  <dd className="mt-2 text-compact leading-relaxed text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </ShowMore>
        </section>

        {/* ── Contact ── */}
        <section aria-labelledby="cta-title" className="mt-20 flex flex-col gap-6 rounded-2xl bg-surface p-6 ring-1 ring-border ring-inset sm:flex-row sm:items-center md:p-8">
          <DrawOnView className="shrink-0">
            <Doodle name="talk" className="h-16 w-16 text-foreground" />
          </DrawOnView>
          <div>
            <h2 id="cta-title" className="text-title">
              Want to work together?
            </h2>
            <div className="mt-5">
              <Link href="/contact" className="btn-primary">
                Let&apos;s talk
              </Link>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
