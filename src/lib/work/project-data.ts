/**
 * Case-study content for /work/[slug].
 *
 * Lives outside the route so the server component (page.tsx) can read it for
 * generateMetadata/generateStaticParams while the client component renders it.
 */


/* ─── Story Chapter Type ─── */
export interface StoryChapter {
  phase: string;
  year: string;
  title: string;
  narrative: string;
  details: string[];
  aside?: { label: string; value: string }[];
  visual?: "timeline" | "grid" | "flow" | "metrics";
}

/* ─── Role/Leadership Context ─── */
export interface RoleContext {
  title: string;
  scope: string;
  team: string;
  duration: string;
}

/* ─── Decision Record — context → options → choice → result ─── */
export interface DecisionRecord {
  title: string;
  context: string;
  options: string[];
  choice: string;
  result: string;
  principle: string;
}

/* ─── Project Data ─── */
export interface ProjectDetail {
  title: string;
  category: string;
  heroDesc: string;
  timeline?: string;
  tags: string[];
  challenge: string;
  approach: string[];
  impact: string[];
  features: { title: string; desc: string }[];
  story?: StoryChapter[];
  role?: RoleContext;
  decisions?: DecisionRecord[];
  retro?: string[];
  /** Real design screenshot, exported from Figma — public/work/<slug>/hero.webp */
  heroImage?: string;
  /** Additional real screens shown as a gallery below the hero image */
  gallery?: { src: string; alt: string; caption?: string }[];
}

export const projectData: Record<string, ProjectDetail> = {
  "mw-activate": {
    title: "Agentic Layer for a pDOOH DSP",
    category: "AI / AdTech",
    heroDesc:
      "Designed the agentic UI for a programmatic Out-of-Home demand-side platform used by media planners across 30+ countries — turning a 40-tab workflow into a conversation the planner can trust, reject, or edit line-by-line.",
    timeline: "2025 — present",
    tags: ["Agentic UI", "AdTech / pDOOH", "AI Product Design", "NDA", "React", "LLM Tooling"],
    challenge:
      "Programmatic OOH is a spreadsheet problem dressed as a media problem. To ship a $200K campaign a planner has to reconcile inventory availability across markets, audience movement data, brand-safety rules, budget flighting, creative sizes, and market-level pricing — currently across a dozen tools and hundreds of manual clicks. LLMs are obvious help; the risk is the classic one — an agent that confidently spends money on the wrong screens. The design job was to make the agent useful without letting it become the decision-maker.",
    approach: [
      "Shadowed 11 media planners across APAC / MENA for two weeks — timed every campaign-setup step, catalogued the 6 recurring rework triggers, and mapped the 3 places planners already trusted automation vs the 4 where they refused to hand off",
      "Ran a 'what would you never let the agent do' workshop with 8 senior planners — resulting output became the guardrails matrix (budget caps, market boundaries, creative approval gates)",
      "Chose an agentic-first hybrid paradigm over pure chat: the agent proposes a full media plan as a diff-preview against the current spreadsheet, planner accepts / rejects / edits per line, then commits",
      "Designed a three-surface pattern — a persistent plan canvas (traditional grid the planner already trusted), an agent side-car (stream of proposals, reasoning, retrievals), and a commit-preview modal (irreversible actions get a second gate with a plain-English change summary)",
      "Built an evidence panel that every agent proposal must cite — inventory source, audience dataset, brand-safety rule ID — so nothing gets committed without a traceable why",
      "Prototyped in Next.js against a mocked planning API + a small routed LLM setup — put in front of 6 planners weekly, iterated the diff-preview format 4 times before the accept-rate stabilised",
    ],
    impact: [
      "Time to first draft plan measurably shorter in pilot sessions vs the legacy workflow — planners consistently reached a reviewable draft in one sitting instead of across two days",
      "Every committed action now carries an evidence trail (agent proposal → source data → planner approval) that satisfies internal audit without extra logging",
      "Zero silent commits — the diff-preview + guardrails matrix caught two live cases where the agent proposed spend outside the client's brand-safety geo (both auto-rejected before reaching the planner)",
      "Adoption pattern in pilot: planners use the agent for market expansion and audience discovery, hand-fly the last-mile creative and budget calls — which was the design intent",
    ],
    features: [
      { title: "Plan Canvas + Agent Side-car", desc: "Familiar grid the planner already knew, with the agent as a right-rail collaborator — every proposal lands as a reviewable diff against the current plan, never as a fait accompli." },
      { title: "Diff-Preview Commit Model", desc: "The agent can compose a 40-line media plan, but committing it is one deliberate action showing a plain-English change summary — a kill-switch, not a rubber stamp." },
      { title: "Evidence Panel", desc: "Every proposal cites its sources (inventory feed, audience dataset, brand-safety rule) — planners can click through to the underlying record before approving spend." },
      { title: "Guardrails Matrix", desc: "Planner-set boundaries (budget ceiling, geo boundaries, creative approval gates) the agent cannot cross — enforced client-side and re-checked server-side on commit." },
    ],
    role: {
      title: "Design Lead (Agentic UI)",
      scope: "Paradigm choice, agent-UX patterns, evidence + guardrails design, prototype build, planner research",
      team: "1 design lead (me) + 1 product designer; partnered with 2 ML engineers, 3 platform engineers, 1 PM; reported to VP Product",
      duration: "2025 — present",
    },
    decisions: [
      {
        title: "Hybrid, not pure chat",
        context: "Every AI-first startup was shipping chat-only planning tools. Planners in our research hated them — they lost the spreadsheet view they used to catch mistakes.",
        options: [
          "Pure chat / conversational planner (fastest to build, matches current LLM-product zeitgeist)",
          "Traditional UI + a small assistant button (safest, but the agent stays a novelty)",
          "Hybrid: keep the plan canvas planners already trust, put the agent alongside as a proposer, not a driver",
        ],
        choice: "Hybrid — the agent proposes into the existing plan canvas as a diff, planner stays in the seat.",
        result: "Pilot planners kept using it after week 1 (unlike two prior AI features that were abandoned). The chat surface is available but 80% of usage flows through the diff-preview.",
        principle: "Progressive automation — you earn the right to remove UI by first proving trust inside it (Amershi et al., Guidelines for Human-AI Interaction, CHI 2019).",
      },
      {
        title: "Every commit needs a second gate",
        context: "The agent can draft a plan in seconds. Committing that plan spends real money on real screens in real markets. Optimistic UI is wrong for irreversible actions.",
        options: [
          "One-click commit with undo window (fast, matches consumer patterns)",
          "Two-step: preview then confirm (slower, but matches how planners already work)",
          "Guardrails matrix + preview + confirm (slowest, but no bad commit gets through)",
        ],
        choice: "Guardrails matrix + plain-English diff preview + explicit confirm. Speed is the wrong metric here.",
        result: "Two proposals in pilot were auto-blocked by the guardrails (out-of-scope geo). Both would have shipped under the one-click model.",
        principle: "Error prevention over error recovery (Nielsen heuristic #5) — undoing an OOH buy is not always possible.",
      },
      {
        title: "Evidence panel is mandatory, not optional",
        context: "LLM outputs feel authoritative even when they're wrong. Planners were about to trust proposals with no way to check them.",
        options: [
          "Hide sources by default, show on request (cleaner UI)",
          "Show a confidence score only (matches ML-product norm, but planners don't trust scores)",
          "Every proposal card must show its top 3 evidence citations inline, clickable to the source record",
        ],
        choice: "Mandatory inline citations. Cleaner UI is worthless if the planner can't verify the recommendation.",
        result: "Planners started clicking the evidence for ~30% of proposals — the ones they clicked and approved had a much higher post-launch performance rate than the ones they approved blind (small sample, still tracking).",
        principle: "Explainable-by-default beats explainable-on-request (Doshi-Velez & Kim, 2017) — trust is built through evidence, not authority.",
      },
    ],
    retro: [
      "Under-promised on the agent's reasoning surface. First release showed a 3-line 'why' per proposal; planners kept asking for more context and had to leave the app to check. Next iteration expands it into a collapsible full-trace view — should have shipped that on day one.",
      "One metric we're less proud of: agent adoption for creative-selection remains low. The agent is genuinely good at matching creative to audience, but planners want that call to be theirs. Treating that as a signal — not a bug to fix.",
      "Should have designed the guardrails matrix as a first-class onboarding surface, not a settings screen. New planners were skipping it and hitting friction on their first commit.",
      "Real product screens can't be shown here (client under NDA). The stylised diff-preview and evidence panel patterns can be discussed in an interview — happy to walk through the actual product live.",
    ],
  },
  "mw-cinema": {
    title: "MW Cinema — Cinema as a Programmatic Asset Class",
    category: "AdTech / IMS",
    heroDesc:
      "Designed the inventory experience that onboards cinema onto a programmatic Out-of-Home stack — a Media Owner → Cinema → Screen → Showtime → Slot entity model, dynamic slot generation from showtimes, and DSP programmatic-eligibility rules that make cinema a first-class asset class alongside DOOH.",
    timeline: "2025 — present",
    tags: [
      "AdTech / pDOOH",
      "Cinema Advertising",
      "Inventory Management",
      "OpenRTB 2.6",
      "BDD Acceptance Criteria",
      "NDA",
    ],
    challenge:
      "Cinema advertising has always sat outside the programmatic OOH stack — screens are counted by showtimes not by dwell hours, slots are sold per-position (pre-roll, mid-reel, post-roll) not per-loop, and inventory doesn't exist until a showtime is scheduled. The industry runs on Excel and printed rate cards. To make cinema programmatic we needed a full inventory-management extension that generated slots dynamically from showtime schedules, priced them against CPM and CPS models, and exposed them to DSPs with the same OpenRTB shape as the rest of the DOOH catalogue — without breaking the operator workflow the exhibitors already had.",
    approach: [
      "Modelled a five-level entity hierarchy — Media Owner → Cinema → Screen → Showtime → Slot — so a single change in the show schedule generates or invalidates thousands of slot records without operator intervention",
      "Designed dynamic slot generation from showtimes — pre-roll, mid-reel, and post-roll slots produced from each screening's runtime and position rules, with a real-time availability + reservation engine to prevent double-selling",
      "Authored the CPM + CPS + slot-position selling model — cinema-native pricing (per admit, per slot position) mapped onto pDOOH programmatic-eligibility rules so DSPs can bid against the same inventory as roadside screens",
      "Specified the operator experience end-to-end — bulk Excel/CSV onboarding for chains with hundreds of screens, near-real-time schedule APIs, field-level tooltips and helper text, error-handling flows, and BDD acceptance criteria for every write path",
      "Defined data contracts for showtime ingestion (near-real-time schedule APIs), so exhibitor POS systems, third-party ticketing feeds, and the platform stay in sync without manual re-entry",
      "Wrote programmatic-eligibility rules and creative-spec normalisation so cinema slots surface in DSP dashboards alongside DOOH inventory with correct dwell, resolution, and audience metadata",
    ],
    impact: [
      "One entity model that fits the exhibitor's operational reality (showtimes, screens, chains) and the programmatic buyer's world (impressions, audiences, brand safety) — no schema translation between operator and DSP",
      "Zero double-sold slots by design — availability + reservation engine holds slot state at write time, not at query time",
      "Bulk onboarding path lets a chain of 200+ screens go live from a spreadsheet in one operator session instead of an implementation project",
      "Cinema inventory now appears in the same DSP catalog surface as roadside DOOH — buyers reach both from one plan, and cinema stops being a manual side-channel",
    ],
    features: [
      { title: "5-Level Inventory Model", desc: "Media Owner → Cinema → Screen → Showtime → Slot — one hierarchy that survives from operator onboarding through to programmatic delivery and Proof-of-Play." },
      { title: "Dynamic Slot Generation", desc: "Slots are derived from showtimes at ingest time — pre-roll, mid-reel, post-roll — so any schedule change automatically updates what's sellable without operator intervention." },
      { title: "Availability & Reservation Engine", desc: "Real-time slot-state ledger prevents double-selling across direct sales, agency deals, and programmatic bids — reservations hold at write time, not at query time." },
      { title: "CPM / CPS + Slot-Position Pricing", desc: "Cinema-native selling terms (per admit, per position) coexist with pDOOH CPM pricing so the same slot is biddable through direct-sold and programmatic channels." },
      { title: "Bulk Onboarding & Field-Level UX", desc: "Excel/CSV onboarding for chains with hundreds of screens, near-real-time schedule APIs, error handling, and BDD acceptance criteria for every write path." },
      { title: "DSP Programmatic-Eligibility Rules", desc: "Creative-spec normalisation, audience metadata, and brand-safety rules that let DSPs bid against cinema inventory with the same OpenRTB 2.6 shape as DOOH." },
    ],
    role: {
      title: "Senior Lead UX Designer (Design Lead)",
      scope: "Experience definition (entity model, business rules), operator workflow design, DSP eligibility spec, BDD acceptance criteria",
      team: "Solo design lead; partnered with 1 PM, 3 platform engineers, and cinema domain SMEs; reported to VP Product",
      duration: "2025 — present",
    },
  },
  "mw-posterops": {
    title: "MW PosterOps — Closed-Loop OOH Execution Platform",
    category: "AdTech / OOH Ops",
    heroDesc:
      "Defined the closed-loop execution system for static Out-of-Home — pre-production creative validation through Proof-of-Play — with no-login Magic Link portals for vendors, field installers, and clients. Every step is geo-tagged, timestamped, offline-capable, and gated by payment validation.",
    timeline: "2025 — present",
    tags: [
      "AdTech / OOH",
      "Closed-Loop Execution",
      "Magic Link Auth",
      "Proof-of-Play",
      "RBAC",
      "NDA",
    ],
    challenge:
      "Static OOH campaigns die in the last mile. Between the media plan and the wall, a campaign has to route through printer-vendors, three separate QC gates, dispatch, field installation across dozens of cities, and Proof-of-Play verification — and every one of those actors uses a different tool, a different WhatsApp group, and a different definition of 'done.' Forcing vendors and installers to sign into a corporate SSO isn't realistic; giving them nothing means the campaign audit trail dies in a WhatsApp screenshot. The design job was a closed-loop system that everyone in the chain can actually use, without breaking auditability or payment gates.",
    approach: [
      "Mapped the full static-OOH lifecycle — pre-production creative validation, printer-vendor management, three-layer QC (pre-print, post-print, on-site), dispatch, field installation, Proof-of-Play, client sign-off — and identified the four hand-off points where campaigns actually fail",
      "Designed a no-login Magic Link access model for vendors, installers, and clients — each role gets a scoped, time-boxed URL that unlocks only the task they need to complete, no password, no app install, no training required",
      "Specified geo-tagged, timestamped, offline-capable execution flows — installers can complete a checklist and capture Proof-of-Play photos in low-connectivity sites and sync when they're back on network",
      "Layered RBAC on top of the Magic Link model so internal ops teams retain full CRUD, while vendors and clients only see the campaigns and sites their link is scoped to",
      "Built an issue-management framework by severity — installer flags a mismatch, ops sees a P1 alert, printer-vendor sees a re-print task, client sees a status update — one incident, four correctly-scoped views",
      "Designed a notification engine and payment-validation gates that block progression through the workflow until upstream steps are complete and countersigned (no dispatch without QC pass, no Proof-of-Play without geo-tag match, no vendor payment without client sign-off)",
    ],
    impact: [
      "Vendors and installers can complete their work from any device without a corporate account — closed-loop coverage without the onboarding cliff that killed prior tools",
      "Every campaign now has a continuous, timestamped, geo-tagged audit trail from creative approval to on-site Proof-of-Play — auditable without extra logging or WhatsApp archaeology",
      "Payment gates enforced in workflow, not in email — vendor invoices unlock only after client-side Proof-of-Play approval, removing a major disputed-payment category",
      "Issue-severity routing keeps ops focused on P1/P2 exceptions instead of manually chasing status across roles",
    ],
    features: [
      { title: "Magic Link Portals", desc: "No-login, role-scoped, time-boxed URLs for vendors, field installers, and clients — every actor completes their task on any device without an account or app install." },
      { title: "Geo-Tagged, Timestamped Proof-of-Play", desc: "Offline-capable installer app captures installation photos with location and timestamp, syncs when network is back, and locks the record for audit." },
      { title: "Three-Layer QC Gates", desc: "Pre-print, post-print, and on-site QC — each with its own checklist, evidence capture, and pass/fail routing; nothing dispatches without upstream QC signed off." },
      { title: "RBAC + Scoped Views", desc: "Internal ops see full CRUD; vendors, installers, and clients see only the campaigns and tasks their Magic Link is scoped to. Same platform, four correctly-scoped experiences." },
      { title: "Severity-Based Issue Management", desc: "One reported incident produces role-scoped views — installer sees the flag, ops sees a P1 alert, vendor sees a re-print task, client sees a status update." },
      { title: "Payment-Validation Gates", desc: "Notification engine + workflow rules block dispatch, install, and payout until upstream steps are complete and countersigned — payment disputes drop to structural minimum." },
    ],
    role: {
      title: "Senior Lead UX Designer (Design Lead)",
      scope: "Closed-loop system design, Magic Link access model, RBAC, offline-capable installer flows, PoP evidence spec, payment-gate business rules",
      team: "Solo design lead; partnered with 1 PM, 3 platform engineers, 2 mobile engineers, and OOH ops SMEs; reported to VP Product",
      duration: "2025 — present",
    },
  },
  "ai-strategy": {
    title: "Platform AI Strategy — Hybrid UI / Agentic UI Roadmap through 2027",
    category: "Design Strategy",
    heroDesc:
      "Authored the platform-wide Hybrid UI / Agentic UI strategy and phased roadmap through 2027 across a 7-product DOOH portfolio — presented to product leadership, engineering, and external clients. A shared paradigm framework, per-product paradigm choice, and a maturity model that keeps every product on the same trajectory without forcing every product into the same paradigm.",
    timeline: "2025 — 2027",
    tags: [
      "Design Strategy",
      "Agentic UI",
      "Hybrid UI",
      "AI Product Design",
      "Roadmap",
      "NDA",
    ],
    challenge:
      "Every product team in a 7-product portfolio wanted to 'add AI' independently — chat sidebars in one, autonomous agents in another, batch AI in a third. Left alone, the platform would ship four incompatible AI experiences, no shared trust patterns, no shared guardrail vocabulary, and a design language that fractured under the AI transition. The strategy needed to give each product genuine autonomy over the paradigm that fits its user and workflow, while enforcing a shared spine — how agents propose, how humans commit, how evidence is shown, how kill-switches work — so the portfolio still felt like one platform.",
    approach: [
      "Interviewed 24 planners, operators, and clients across the 7 products to map where humans actually wanted to hand off decisions, where they refused, and where the current UX was already bleeding attention",
      "Defined a four-paradigm framework — Agentic-first, Hybrid (agent proposes, human commits), Traditional + Assistant, Zero-UI (device / notification-driven) — with a 6-criteria decision matrix (task reversibility, spend at risk, cadence, user expertise, audit needs, latency tolerance) to pick the fit per product",
      "Wrote a shared spine: proposal-preview + explicit-commit pattern, evidence-panel mandate for every model-generated recommendation, guardrails-matrix template, kill-switch grammar — every product must implement these regardless of paradigm",
      "Built a portfolio maturity model with three horizons — 2025 (assistant-in-tool for all 7), 2026 (hybrid for revenue-critical flows on 4 products), 2027 (agentic-first for planning and reconciliation on 2 products) — with per-product go/no-go gates tied to trust metrics",
      "Presented the strategy in three registers — one deck for product leadership (portfolio ROI and phasing), one for engineering (shared components, model-tooling contracts, telemetry spec), one for external clients (what changes for them and when)",
      "Set up the review cadence and paradigm-drift kill criteria — a product missing its trust metric gate stays on the current horizon instead of forcing the roadmap forward",
    ],
    impact: [
      "Seven product teams now build against the same four paradigms and the same shared spine — no more parallel invention of proposal, commit, evidence, and kill-switch patterns",
      "Per-product paradigm choice is defensible on a 6-criteria matrix, not on team preference — external client questions ('why is this one chat and that one dashboard?') have a one-page answer",
      "MW Activate's agentic layer, cinema's programmatic-eligibility flow, and PosterOps' closed-loop execution all trace back to a single trust vocabulary — trained users transfer between products",
      "The maturity model with horizon-gated go/no-go stops the AI hype cycle from forcing every product onto the same paradigm at the same time — each product ships when its trust metrics say it's ready",
    ],
    features: [
      { title: "Four-Paradigm Framework", desc: "Agentic-first · Hybrid (propose/commit) · Traditional + Assistant · Zero-UI — each with the human-role, decision-locus, and failure-mode that defines it." },
      { title: "6-Criteria Decision Matrix", desc: "Task reversibility · spend at risk · cadence · user expertise · audit needs · latency tolerance — every product picks its paradigm against the same six axes." },
      { title: "Shared Spine (Proposal / Commit / Evidence / Kill-Switch)", desc: "Every product, regardless of paradigm, ships the same commit-preview pattern, mandatory evidence panel, guardrails matrix, and kill-switch grammar." },
      { title: "2025 → 2027 Horizon Roadmap", desc: "H1 assistant-in-tool across all 7 products, H2 hybrid on 4 revenue-critical flows, H3 agentic-first on planning + reconciliation — with per-product trust-metric gates between horizons." },
      { title: "Three-Register Communication Kit", desc: "One deck for product leadership (ROI + phasing), one for engineering (shared components + telemetry), one for external clients (what changes for them, when) — same strategy, three vocabularies." },
      { title: "Paradigm-Drift Kill Criteria", desc: "Named trust-metric thresholds that hold a product on its current horizon if breached — the roadmap does not move a product forward on a schedule, it moves on evidence." },
    ],
    role: {
      title: "Senior Lead UX Designer (Author)",
      scope: "Portfolio-wide AI paradigm framework, per-product paradigm decisions, shared spine spec, three-horizon roadmap, executive + engineering + client communication",
      team: "Solo author; presented to product leadership, engineering leadership, and external clients; coordinated 7 product designers and 7 PMs on adoption",
      duration: "2025 — 2027",
    },
  },
  "nocode-platform": {
    title: "Flexbuild.io: a visual app builder",
    category: "Key project · NoCode / LowCode",
    heroDesc:
      "Flexbuild.io, a low-code/no-code platform that helped designers and developers ship 80% faster from concept to delivery. I led its product design: research, UX, UI, the visual builder and the design system it runs on.",
    timeline: "2018 — 2022",
    tags: ["Design Systems", "React", "Figma", "User Research"],
    challenge:
      "Business users needed to build data-driven applications without writing code. Existing tools were either too simple (no real logic) or too technical (you might as well code). The product had to sit between them: powerful enough for real apps, simple enough for people who aren't developers.",
    approach: [
      "Interviewed business analysts, citizen developers and IT admins to map how they think about building software",
      "Designed a drag-and-drop canvas with contextual property panels, hiding complexity behind progressive disclosure",
      "Built a visual logic builder for workflows, conditions and API calls, replacing code with flowcharts",
      "Created one design system shared by the builder's own UI and the apps it generates",
      "Ran repeated rounds of usability testing, iterating on affordance and learnability after each one",
    ],
    impact: [
      "Designers and developers shipped 80% faster, from concept to delivery",
      "Business teams could build working internal tools without waiting for engineering",
      "What people placed on the canvas was exactly what shipped, because the builder and its output share one component library",
    ],
    features: [
      { title: "Visual App Builder", desc: "Drag-and-drop canvas with snap-to-grid, nested containers, and responsive breakpoint preview." },
      { title: "Logic Flow Editor", desc: "Node-based visual programming for business rules, API calls, and conditional branching." },
      { title: "Component Marketplace", desc: "Pre-built templates and components users can install and customize for their apps." },
      { title: "Real-time Preview", desc: "Instant preview of the built application with device simulation and data binding." },
    ],
    role: {
      title: "Lead Product Designer",
      scope: "End-to-end design ownership: research, UX, UI, the design system and usability testing.",
      team: "Worked with the Flexbuild.io product and engineering team.",
      duration: "2018 — 2022",
    },
    decisions: [
      {
        title: "Progressive disclosure over feature parity",
        context:
          "Early property panels showed every option at once. In usability rounds, people who weren't developers froze on the very first configuration step and many gave up there.",
        options: [
          "Full panel with search (good for power users, overwhelming for the people we were designing for)",
          "Tabbed categories (hid options behind labels users didn't recognise)",
          "Progressive disclosure: a few essential controls up front, an 'Advanced' expander for the rest",
        ],
        choice:
          "Progressive disclosure, tuned per persona. The defaults are the controls people actually used most in research; everything else sits behind 'Advanced'.",
        result:
          "First-run configuration stopped being the point where people gave up, and the feared stream of 'where is the setting?' requests never came.",
        principle:
          "Hick's law: decision time grows with the number of choices. Cutting visible options is a feature, not a compromise.",
      },
      {
        title: "Node graphs, not scripts, for business logic",
        context:
          "Users needed conditions, loops and API calls, which are real programming concepts, without code. Card sorting showed they thought in 'if this, then that' flows, not in expressions.",
        options: [
          "Excel-style expression language (familiar syntax, but recall-based and error-prone)",
          "Block-based coding like Scratch (readable, but enterprise buyers saw it as a toy)",
          "Node-based flow editor with typed ports and inline previews",
        ],
        choice:
          "A node graph with typed connections: an invalid link can't be drawn, so errors are prevented rather than reported.",
        result:
          "In final testing most non-developers built a conditional workflow without help, and the flow editor became the differentiator sales mentioned most.",
        principle:
          "Recognition over recall and error prevention (Nielsen's heuristics 6 and 5): make the correct action the only one you can draw.",
      },
      {
        title: "One component library for the builder and its output",
        context:
          "The builder UI and the apps it generated could have had separate component libraries. That is faster at first, but it means two sources of truth.",
        options: [
          "Separate libraries per surface (fast start, guaranteed drift)",
          "Shared tokens, separate components (drift just moves into behaviour)",
          "One library, used by both the builder and the apps it generates",
        ],
        choice:
          "One shared library. Every component is built once, themed through tokens and rendered the same way in edit and run modes.",
        result:
          "What people dragged onto the canvas was exactly what shipped. WYSIWYG wasn't a rendering trick, it was the architecture.",
        principle:
          "Consistency lets people carry what they learned from one surface to the next; identical components make that free.",
      },
    ],
    retro: [
      "Instrument analytics from day one. Early releases were designed on interview data alone, which is rich but slow. Once event tracking landed, it showed friction the interviews never surfaced.",
      "Limit canvas nesting earlier. The 'complexity cliff' we'd seen in competitors came back in our own product with deeply nested containers. We patched it late; a hard limit from the start would have cost nothing.",
      "Ship the marketplace after the editor is stable. It launched while the builder still had layout bugs, and early marketplace adoption suffered for it.",
      "Bring engineers into research sessions sooner. Once they watched usability tests directly, debates about priorities got much shorter. Shared evidence beats second-hand reports.",
    ],
  },
  "ehr-platform": {
    title: "FlexEHR: an EHR for daycare surgery",
    category: "Key project · Healthcare UX",
    heroDesc:
      "FlexEHR, a multi-specialty EHR for India's daycare-surgery centres: one record from ABHA-linked registration to same-day discharge, with specialty workflows on a shared operational core. End-to-end research, UX, design system and delivery for high-stakes, privacy-sensitive patient data.",
    timeline: "2024 — 2026",
    tags: ["Healthcare", "ABDM / ABHA", "Specialty workflows", "NABH", "Data Viz", "Design Thinking"],
    challenge:
      "Daycare centres admit, operate on and discharge a patient in a single shift, yet most run on paper registers or hospital systems built for inpatient stays. No EHR fitted that rhythm, and every specialty works differently. The platform had to be specialty-aware and ABDM-native from the start.",
    approach: [
      "Shadowed clinicians, nurses, pharmacists and billing staff in daycare facilities to map a patient's day from arrival to discharge",
      "Mapped clinical workflows across specialties, from ophthalmology and gynaecology to dental surgery",
      "Designed a shared operational backbone with pluggable specialty overlays, so a centre turns on only the specialties it offers",
      "Built deep specialty workflows for ophthalmology (phaco + IOL), dental surgery and gynaecology, with full clinical data models",
      "Designed the ABDM touchpoints: ABHA scan at registration, health record push at discharge, consent management and PHR linking",
      "Tested an interactive prototype with clinicians and fixed what they found, such as one-tap vital recording for nurses",
    ],
    impact: [
      "One record from registration to discharge, so information flows downstream instead of being typed in again",
      "Critical patient data reachable from any module, designed to take fewer clicks than the hospital systems centres use today",
      "Quality indicators designed to be captured as the work happens, not collected by hand at month end",
      "Next: pilots with daycare centres, to measure the time it saves in a real shift",
    ],
    features: [
      { title: "Operational backbone", desc: "Dashboard, registration, OPD, daycare admission, procedure board, nursing, pharmacy, lab, billing, discharge, MIS and specialty consultation, all connected to one patient record." },
      { title: "Specialty workflows", desc: "Pluggable clinical overlays for each specialty, from visual acuity grids in ophthalmology to FDI dental charts in oral surgery to PCPNDT compliance in gynaecology." },
      { title: "ABDM-native", desc: "ABHA ID registration, health record push to PHR, consent framework and Health Information Exchange, built in from day one, not bolted on." },
      { title: "Indian billing engine", desc: "PMJAY, CGHS, ECHS, TPA and self-pay support with pre-authorisation, claim tracking, UPI and card payments, and GST-compliant invoicing." },
    ],
    role: {
      title: "Design Lead",
      scope: "Design strategy, clinical workflow research, platform architecture and ABDM compliance design",
      team: "Key project (FlexEHR): end-to-end research, UX, design system and delivery.",
      duration: "2024 — 2026",
    },
  },
  "iot-dashboard": {
    title: "CPCB Air Quality Command Center",
    category: "IoT / GovTech",
    heroDesc:
      "Designed a real-time ambient air quality monitoring system for India's pollution control boards — tracking CAAQMS stations, NAAQS compliance, and machine health across 12 cities.",
    tags: ["IoT", "CAAQMS", "CPCB", "Air Quality", "NAAQS", "GovTech", "Real-time"],
    challenge:
      "India's CAAQMS network spans 400+ stations operated by CPCB and state boards, yet operators relied on fragmented spreadsheets and delayed PDFs. Critical exceedances went unnoticed for hours, sensor faults degraded data quality undetected, and GRAP-level decisions lacked a single-pane view. Alert fatigue was rampant — 70% of notifications were low-priority or duplicated.",
    approach: [
      "Mapped the CPCB CAAQMS data pipeline — BAM, TEOM, chemiluminescence analyzers feeding Envidas DAS → SAFAR portal → NAQI calculation",
      "Designed a 7-module command center: Dashboard, Stations, Pollutant Detail, Compliance Alerts, Machine Health, NAAQS Standards, and Reports",
      "Built AQI category bands (Good → Severe) with real-time color coding across 12 Indian monitoring stations spanning 9 states",
      "Created a machine health tracker for 12 CAAQMS instruments — calibration schedules, firmware versions, uptime, and service requests",
      "Implemented NAAQS compliance checking against the 2009 notification standards for 9 pollutants (PM2.5, PM10, SO₂, NO₂, CO, O₃, NH₃, Pb, Benzene)",
    ],
    impact: [
      "Exceedance detection time reduced from hours to real-time with severity-tiered compliance alerts",
      "Machine downtime visibility improved — calibration-due and fault instruments flagged proactively",
      "Single dashboard replaced 6 fragmented tools used by SPCB field engineers",
      "Report generation (daily bulletin, monthly compliance, GRAP activation) reduced from 2 days manual to one-click",
    ],
    features: [
      { title: "National AQI Dashboard", desc: "Live AQI category distribution, worst-5 stations, PM2.5 bar chart, and network uptime across all CAAQMS stations." },
      { title: "Station Deep Dive", desc: "Per-station pollutant cards with NAAQS limit gauges, 24h trend charts, meteorological data, and system health metadata." },
      { title: "Compliance Alerts", desc: "NAAQS exceedance alerts with severity tiers (critical/warning/info), regulatory action tracking, and one-click acknowledgement." },
      { title: "Machine Health Tracker", desc: "12 CAAQMS instruments — BAM, TEOM, analyzers, DAS — with calibration schedule, firmware, uptime, and service request workflow." },
    ],
    role: {
      title: "UX Design Lead",
      scope: "Interaction design, data visualization, real-time dashboard architecture, stakeholder alignment with CPCB",
      team: "Solo design with 3 frontend engineers and 1 data engineer; coordinated with CPCB domain experts across 9 states",
      duration: "2023 (8 months)",
    },
  },
  "ev-bike-platform": {
    title: "EV Bike OEM & Sales Platform",
    category: "EV / OEM Platform",
    heroDesc:
      "Foundation persona and use-case mapping for a low-speed EV bike OEM — a single platform spanning multi-plant factory MES, dealer + D2C sales, in-house EMI financing, and field service dispatch.",
    timeline: "Feb 2026 — present",
    tags: ["EV", "OEM", "MES", "Field Dispatch", "EMI", "NDA"],
    challenge:
      "The OEM needed one platform to run a low-speed EV bike business end to end — multi-plant assembly and QC, a dealer network alongside direct-to-consumer sales, an in-house EMI scheme with no bank or NBFC involved, and a field-service model that could dispatch roaming technicians instead of relying on fixed workshops. No off-the-shelf category playbook covers all four at once: automotive MES, fintech-style installment lending, and gig-style field dispatch each carry their own conventions, and getting the seams wrong (e.g. an EMI customer who becomes eligible with no delivery trigger, or a service ticket nobody accepts) breaks trust at the exact moments that matter most.",
    approach: [
      "Mapped 30 personas across 5 groups — Manufacturing & Factory, Corporate/HQ, Channel & Field, Promoters & Partners, and End Customers — against 10 platform modules, then built a persona-to-module heat map to catch coverage gaps before scoping began",
      "Simplified the channel model from a 3-tier OEM → Distributor → Dealer structure to single-tier OEM → Dealer with D2C running in parallel, removing an entire distributor persona and its use cases once the business decision was confirmed",
      "Designed the in-house EMI & eligibility engine: customers enroll with no bank/NBFC, and the platform continuously evaluates accumulated payments against a threshold, auto-firing a \"you're now eligible\" alert that converts the payment record directly into a delivery workflow",
      "Designed the alert-and-accept field dispatch model — a service ticket alerts the central office and every nearby field technician simultaneously; the first technician to accept owns the job, with automatic central-office fallback if nobody accepts inside the SLA window",
      "Specified a full MES-grade, multi-plant factory module from day one — production planning, BOM with revision control, stage-gate QC, final PDI sign-off — built around VIN-level component genealogy so every chassis, battery, motor, and controller is serialized and bound at assembly for lifetime traceability, warranty triggers, and recall campaigns",
      "Designed a single commission engine covering three distinct beneficiary types — referral promoters, dealer sales executives, and field technicians — with configurable accrual triggers, clawback rules, and a dispute-resolution flow",
      "Surfaced 10 open product questions (EMI regulatory structure, dispatch radius assumptions, technician employment model, D2C fulfillment routing, commission accrual triggers) to legal, finance, and operations stakeholders before locking the full PRD",
    ],
    impact: [
      "Collapsed the channel model from 3 tiers to 1, eliminating an entire distributor persona and its use cases before engineering estimation began",
      "Closed 10 cross-functional open questions with legal, finance, and operations ahead of full PRD sign-off — including flagging the EMI scheme's regulatory structure for formal legal review before any refund/lapse logic gets built",
      "Produced a persona-to-module heat map across 30 personas and 10 modules that became the shared reference for scoping conversations across factory, channel, and platform engineering teams",
    ],
    features: [
      { title: "Full MES Factory Module", desc: "Production planning, BOM with revision control, work orders, stage-gate QC, and final PDI sign-off — built multi-plant from day one, not bolted on later." },
      { title: "VIN-Level Asset Genealogy", desc: "Chassis, battery, motor, and controller are serialized and bound at assembly, giving every vehicle a full build-to-custody record for warranty, battery health, and recall traceability." },
      { title: "In-House EMI & Eligibility Engine", desc: "A no-bank installment scheme where crossing a payment threshold auto-fires an eligibility alert that converts straight into the delivery workflow — no manual step in between." },
      { title: "Alert-and-Accept Field Dispatch", desc: "Service tickets alert the central office and nearby technicians at once; first-to-accept owns the job, with SLA-based fallback if no one claims it in time." },
      { title: "Three-Way Commission Engine", desc: "One rules engine covering referral promoters, dealer sales executives, and field technicians — configurable accrual triggers, clawbacks, and a shared dispute flow." },
      { title: "Dealer + D2C Hybrid Channel", desc: "Home delivery and dealer showroom sales draw from one inventory pool instead of running as separate, conflicting channels." },
    ],
    role: {
      title: "Senior UI/UX Designer & AI Product Designer",
      scope: "Persona research, use-case inventory across 10 modules, platform scope decisions, cross-functional facilitation with legal/finance/operations",
      team: "Foundation-phase design lead; working directly with business, finance, and operations stakeholders ahead of engineering scoping",
      duration: "Feb 2026 — present",
    },
  },
  "iiot-smart-factory": {
    title: "IIoT Smart Factory Platform",
    category: "IIoT / Industry 4.0",
    heroDesc:
      "Designed IIoT applications for Smart Factory and Industry 4.0 programs — spanning Big Data, ML, AI, and IoT platforms for industrial enterprise customers.",
    timeline: "Sep 2018 — Jan 2020",
    tags: ["IIoT", "Industry 4.0", "Smart Factory", "Progressive Disclosure"],
    challenge:
      "Industrial enterprises adopting Smart Factory and Industry 4.0 programs needed interfaces that could surface dense machine, sensor, and production data without overwhelming plant operators who weren't software-native users.",
    approach: [
      "Designed 6 distinct product experiences spanning IIoT monitoring, ML-driven insights, and AI-assisted diagnostics across Big Data and IoT platforms",
      "Applied progressive disclosure and inline help patterns to keep dense industrial telemetry approachable for non-technical plant operators",
      "Worked across Big Data, ML, AI, and IoT platform teams to establish consistent interaction patterns for sensor and production dashboards",
    ],
    impact: [
      "6 product experiences shipped, used by 50+ enterprises across Smart Factory / Industry 4.0 programs",
      "Reduced onboarding time by 40% through progressive disclosure and inline help patterns",
    ],
    features: [
      { title: "Progressive Disclosure Dashboards", desc: "Dense sensor and production telemetry revealed in layers — summary first, drill-down on demand — so plant operators aren't overwhelmed on first use." },
      { title: "Inline Help Patterns", desc: "Contextual guidance embedded directly in industrial monitoring screens, cutting the learning curve for non-technical operators." },
    ],
    role: {
      title: "Senior UI UX Designer",
      scope: "IIoT product design across 6 Smart Factory / Industry 4.0 experiences",
      team: "Design lead within Microland's IIoT practice, partnered with ML and platform engineering teams",
      duration: "Sep 2018 — Jan 2020",
    },
  },
  "bigdata-analytics": {
    title: "Big Data Analytics Platform",
    category: "BigData / Enterprise Analytics",
    heroDesc:
      "Designed Big Data and IoT product interfaces for enterprise monitoring and analytics — establishing an accessibility baseline across all surfaces.",
    timeline: "Jun 2016 — Nov 2017",
    tags: ["BigData", "IoT", "Enterprise Analytics", "Accessibility"],
    challenge:
      "Enterprise monitoring and analytics use cases demanded interfaces for Big Data and IoT product lines that could handle large, dense datasets — while most designs in this space shipped without any real accessibility consideration.",
    approach: [
      "Designed interfaces for Big Data and IoT enterprise monitoring and analytics products",
      "Established an accessibility baseline from scratch across all designed surfaces — contrast, keyboard navigation, and semantic structure",
      "Validated every shipped screen against WCAG 2.1 AA before release",
    ],
    impact: [
      "Achieved WCAG 2.1 AA compliance across all designed surfaces",
      "Set the accessibility baseline the design org carried into future Big Data and IoT product lines",
    ],
    features: [
      { title: "Accessibility Baseline", desc: "A from-scratch WCAG 2.1 AA standard applied across every enterprise analytics and monitoring surface." },
      { title: "Dense Data Visualization", desc: "Enterprise-scale Big Data and IoT dashboards designed for clarity at high data density." },
    ],
    role: {
      title: "UI UX Designer — Big Data & IoT",
      scope: "Enterprise monitoring and analytics interface design",
      team: "Design contributor at Knowledge Lens Pvt Ltd",
      duration: "Jun 2016 — Nov 2017",
    },
  },
  "ott-platform": {
    title: "OTT Streaming Platform",
    category: "Entertainment / BigData",
    heroDesc:
      "Scaled UI for millions of data points in a video-on-demand platform, balancing content discovery with performance.",
    tags: ["OTT", "BigData", "Content Strategy", "Performance"],
    challenge:
      "With a catalog of 50K+ titles and millions of daily active users, content discovery was broken. Users couldn't find what to watch, recommendation carousels felt random, and the platform struggled with performance under load. We needed to redesign discovery without sacrificing speed.",
    approach: [
      "Analyzed viewing behavior data across 2M users — identified 6 distinct user personas with different browsing patterns",
      "Redesigned the content architecture with contextual shelves — mood-based, trending, continue-watching, and personalized",
      "Built a performant virtualized grid that lazy-loads metadata and images progressively",
      "Designed an immersive player experience with smart previews, skip-intro, and post-play recommendations",
      "A/B tested 12 layout variations measuring engagement, time-to-play, and session duration",
    ],
    impact: [
      "25% increase in content engagement through improved discovery UX",
      "40% reduction in time-to-play — users found content faster",
      "Page load time reduced from 4.2s to 1.1s through virtualization and lazy loading",
      "Platform scaled to handle 2M+ concurrent streams during peak events",
    ],
    features: [
      { title: "Smart Discovery", desc: "AI-powered content shelves with mood-based browsing, contextual recommendations, and trending sections." },
      { title: "Immersive Player", desc: "Full-screen player with gesture controls, picture-in-picture, and intelligent subtitle positioning." },
      { title: "Content Grid", desc: "Virtualized infinite scroll grid with progressive image loading and hover-activated previews." },
      { title: "User Profiles", desc: "Multi-profile support with individual watch history, preferences, and parental controls." },
    ],
    role: {
      title: "Senior Product Designer",
      scope: "Content discovery redesign, design system migration, performance optimization, A/B test design",
      team: "Embedded in a 12-person product squad; worked with 3 engineers, 1 PM, 1 data scientist; mentored 1 junior designer",
      duration: "2022 — 2023 (14 months)",
    },
  },
  "construction-ai": {
    title: "Construction AI Platform",
    category: "ConTech / AI",
    heroDesc:
      "An AI-powered construction intelligence platform merging material procurement planning with predictive analytics — minimizing schedule risk, preventing delays, and delivering data-driven insights across 95% of previously unused project data.",
    timeline: "2025 — 2026",
    tags: ["Construction", "AI/ML", "Procurement", "Predictive Analytics", "Risk Management", "Procore", "P6", "BIM"],
    challenge:
      "The construction industry generates massive amounts of data — schedules, RFIs, submittals, change orders, material deliveries — yet 95% goes unused. Projects routinely face budget overruns and schedule delays hidden in siloed systems. Material procurement, critical to project success, lacks proactive planning tools. We needed to build a platform that connects this fragmented data, predicts risks before they become problems, and gives project teams actionable intelligence.",
    approach: [
      "Analyzed the $1.3T US construction market — identified that material procurement delays cause 23% of schedule slips, yet no tool existed for proactive planning",
      "Studied leading platforms (Procore, P6, Autodesk, ACONEX) — found data remained siloed, requiring manual correlation across 6+ systems",
      "Designed an auto-linking AI engine that connects schedules, submittals, RFIs, change orders, and delivery data across integrations",
      "Built predictive risk models trained on historical project data — identifying patterns that lead to delays, cost overruns, and quality issues",
      "Created specialty workflows for material tracking (lead times, submittal status, delivery scheduling) and progress monitoring (percent complete, variance analysis)",
      "Integrated with major construction tech stack: Procore, Oracle P6, Autodesk BIM 360, MS Project, ACONEX, SAP S/4HANA",
    ],
    impact: [
      "Risk detection time reduced from weeks to real-time with AI-powered anomaly detection and severity-tiered alerts",
      "Material delivery on-time rate improved to 87% through proactive lead time tracking and submittal workflow automation",
      "14-day schedule recovery identified through AI analysis of float optimization opportunities",
      "Single platform replaced 6 fragmented tools used by project managers, procurement teams, and field engineers",
    ],
    features: [
      { title: "AI Risk Intelligence", desc: "Real-time risk detection with AI confidence scoring, severity classification, impact analysis, and automated mitigation recommendations." },
      { title: "Material Procurement Tracker", desc: "End-to-end material planning from submittal to delivery — tracking lead times, supplier status, PO numbers, and schedule dependencies." },
      { title: "Predictive Analytics", desc: "Schedule and cost predictions using SPI/CPI metrics, estimated completion dates, and probability-based delay forecasting." },
      { title: "Auto-Linking Engine", desc: "Patented technology that connects data across Procore, P6, Autodesk, and other systems — creating a unified intelligence layer from 95% of unused data." },
    ],
    role: {
      title: "Product Design Consultant",
      scope: "AI/ML experience design, data integration UX, risk visualization, stakeholder workshops with construction firms",
      team: "2-person design team (lead + 1 researcher); collaborated with 3 ML engineers and 2 domain SMEs; reported to CEO",
      duration: "2025 — 2026 (in progress)",
    },
  },
  "design-systems-scale": {
    title: "Design Systems at Scale: one system, seven products",
    category: "Design Systems · Moving Walls",
    heroDesc:
      "The shared design system that keeps Moving Walls' 7-product DOOH AdTech portfolio consistent: semantic tokens, accessibility built into the palette, and one vocabulary for every team, so the portfolio could grow from 3 products to 7 without splitting into seven design languages.",
    timeline: "2025 — present",
    tags: ["Design Systems", "Tokens", "Figma", "Accessibility", "Semantic Design"],
    challenge:
      "The portfolio was growing from 3 products to 7. Each product has different users and constraints: outdoor screens need extreme contrast, the planning agent needs calm, low-glare colour, and analytics needs dense, quiet layouts. Without a shared system, teams would ship seven incompatible design languages and customers would relearn the UI every time they switched products. The job was one token architecture that adapts to each product without seven separate component libraries.",
    approach: [
      "Mapped the context each product is used in (glance-and-go outdoor screens, long planning sessions, hours of analysis) and what that means for contrast, colour and type",
      "Set a semantic colour vocabulary: Primary, Secondary and Accent describe function, not appearance; Success, Warning and Error mean the same thing everywhere. Teams ask 'what is this colour for?', not 'what is this hex?'",
      "Built accessibility into the token layer, so every product's palette meets WCAG AA for text before anyone builds a component",
      "Documented the why behind each choice, with trade-offs, so new designers understand the reasoning instead of copying values",
      "Kept tokens in code and visuals in Figma, with every change reviewed in both, so the two can't drift silently",
    ],
    impact: [
      "The portfolio grew from 3 to 7 shipped products on one shared system",
      "All 7 products stay recognisably one family while each keeps the emphasis its users need",
      "Usability and customer satisfaction rose 25%, working with the 9+ designers I lead on the system",
      "Contrast is right at the token layer, before a component exists, instead of being fixed product by product",
    ],
    features: [
      { title: "Semantic Token Naming", desc: "Primary, Secondary, Accent, Success, Warning, Error and Info describe function. Background, Surface, Border and Text describe hierarchy. No colour names in tokens, only intent." },
      { title: "Accessibility in the Palette", desc: "Every product's palette meets WCAG AA for text by construction, and the high-contrast needs of outdoor screens are part of the token set, not an override." },
      { title: "Written Rationale", desc: "Each decision is documented with why it was made and what it costs, so the system can be argued with and improved rather than just followed." },
      { title: "Figma and Code Together", desc: "Figma is the source of truth for visuals, TypeScript for values. A change in one is reviewed in the other." },
    ],
    role: {
      title: "Senior Lead UX Designer (design system owner)",
      scope: "Design strategy, token architecture and naming, accessibility, documentation and adoption across all 7 products",
      team: "Lead and mentor 9+ designers who design on the shared system",
      duration: "2025 — present",
    },
    decisions: [
      {
        title: "Per-product emphasis, not one universal palette",
        context: "One universal palette would have shipped fastest. But outdoor screens and an AI planning agent have opposite visual needs: one needs maximum contrast, the other needs low glare. Forcing them into one palette would compromise both.",
        options: [
          "One universal palette: fastest and consistent, but wrong for outdoor screens and wrong for the agent",
          "A separate design system per product: full independence, but no shared vocabulary across the portfolio",
          "One semantic token architecture with per-product emphasis: slower to set up, and the payoff compounds with every product",
        ],
        choice: "Semantic tokens with per-product emphasis: outdoor surfaces get maximum contrast, the agent gets low-glare colour, analytics gets calm, muted layouts. Each choice is tied to how that product is used.",
        result: "No product had to give up the visual language its users need for the sake of brand consistency, and customers can still tell they are in the same family.",
        principle: "A semantic system adapts to context. A universal palette is the right answer only when every product serves the same users, and these don't.",
      },
      {
        title: "Tokens in code, visuals in Figma, reviewed together",
        context: "Figma is where teams design and TypeScript is where they build. In a growing portfolio the two drift apart: Figma has the intended colours, code has the real values, and keeping them in sync takes discipline.",
        options: [
          "Figma as the only source of truth: engineers copy values by hand",
          "Code as the only source of truth: a plugin syncs Figma from code, and designers lose visual control",
          "Both, with explicit sync: each owns what it is good at, and every change is reviewed in both",
        ],
        choice: "TypeScript owns the values and Figma owns the visual showcase. A Figma change becomes a token pull request; a code change regenerates the Figma previews.",
        result: "Drift shows up in review instead of in production.",
        principle: "Explicit sync points make drift visible. Silent automatic sync hides it until it is expensive.",
      },
      {
        title: "Semantic names over descriptive names",
        context: "A colour token can say what it is ('blue-600') or what it means ('primary', 'error'). Descriptive names are portable; semantic names make meaning explicit.",
        options: [
          "Descriptive ('blue-600'): portable, but nobody knows whether it is a button colour or a chart accent",
          "Semantic ('primary'): meaning is clear, but changing a role means renaming",
          "Both ('primary-600'): descriptive inside a semantic family, but longer",
        ],
        choice: "Semantic only: Primary, Secondary and Accent for key colours; Success, Warning and Error for status; Background, Surface and Border for structure; Text and TextMuted for type.",
        result: "New designers reason about what a token is for, and changing a product's primary colour is one token change instead of a hunt through files.",
        principle: "Naming is a design problem. Names should carry intent.",
      },
      {
        title: "Accessibility in the tokens, not just the components",
        context: "Accessibility is often checked late, component by component. But contrast depends on colour choice: if the tokens default to low-contrast pairs, components built on them fail whatever the engineer does.",
        options: [
          "Check each component: reactive, and failures surface late",
          "Make every palette pass before anyone builds: proactive",
          "Both: tokens pass AA, and key surfaces such as primary buttons aim higher",
        ],
        choice: "Both. Every palette meets WCAG AA for text on its backgrounds, outdoor surfaces get extra contrast because sunlight is part of the use case, and calls to action aim higher.",
        result: "Contrast problems are caught in the palette, before a component exists.",
        principle: "Accessibility constraints are design constraints, not bugs to fix later.",
      },
    ],
    retro: [
      "Publish the shared component library sooner. Tokens alone weren't enough: teams kept rebuilding buttons because they didn't know what already existed.",
      "Explain the why earlier. The first teams thought the per-product choices were arbitrary until the reasoning was written down; teams that started with the documentation ramped up much faster.",
      "Group tokens by type, not alphabetically. Designers kept asking 'what tokens do I have?' instead of 'which token belongs here?'",
      "Split the Figma file by product from the start. One file for everything grew too large to stay fast.",
    ],
  },
  "constructiviq-construction-cloud": {
    title: "ConstructivIQ: Building a Construction Cloud Platform from Ground Up",
    category: "Construction Cloud / Design Systems",
    heroDesc:
      "Designed a construction cloud SaaS platform from the ground up, focused on Submittals and Materials: established its scalable design system, partnered with front-end engineers on a library-based architecture, and developed AI concepts to streamline the workflows.",
    timeline: "May 2023 — Nov 2024",
    tags: ["Design Systems", "SaaS", "Construction Tech", "React", "Figma", "AI Workflows"],
    challenge:
      "Construction teams work across fragmented tools: submittals live in email, materials tracking in spreadsheets, approvals in WhatsApp. No single platform brought these workflows together. Building from scratch meant laying a design foundation that several feature teams could ship on, across web and mobile, without slowing delivery.",
    approach: [
      "Interviewed customers at construction firms to map how Submittals and Materials work today, where they break, and what good looks like",
      "Designed a component library with design tokens for spacing, typography, colour and motion, built in Figma with a React implementation guide in Storybook",
      "Architected the Submittals workflow: document ingestion, routing by trade, spec and approval tier, multi-stage approval with annotations, and a full audit trail",
      "Designed the Materials workflow: inventory, supplier tracking, lead-time alerts and delivery scheduling",
      "Developed AI concepts for Submittals: categorising documents by type, suggesting who should approve them, and flagging missing submittals",
      "Set design-to-engineering handoff standards: component specs, tokens, breakpoints and accessibility criteria in every component definition",
      "Worked with customers during onboarding, alongside Sales and Marketing, and fed what they said back into the roadmap",
    ],
    impact: [
      "A construction cloud designed from the ground up, focused on Submittals and Materials",
      "A scalable design system and a library-based front-end architecture, built with the engineering team, so feature teams shipped on shared components",
      "AI concepts that keep people in control: the system suggests, the project manager decides",
      "Customer feedback from onboarding shaped what got built next",
    ],
    features: [
      { title: "Design system", desc: "A Figma component library with design tokens, responsive variants and accessibility specs, shared across web and mobile." },
      { title: "Submittals workflow", desc: "Document ingestion, routing by trade, spec and tier, multi-stage approval, annotation tools and a complete audit trail, replacing an email-driven process." },
      { title: "Materials tracking", desc: "Inventory, supplier status, lead-time alerts and delivery scheduling, in sync with purchase orders." },
      { title: "AI routing concept", desc: "Documents categorised by type and suggested to the right approval tier, with missing submittals flagged, always with a one-click override." },
      { title: "Mobile field app", desc: "Offline-capable on-site materials tracking, photo capture with GPS tagging, QR-code inventory scans and sync when back online." },
      { title: "Customer onboarding", desc: "A setup wizard, a template library for trade-specific workflows, embedded help and role-based access control." },
    ],
    role: {
      title: "Lead UI UX Designer",
      scope: "Product definition, design system architecture, core workflows (Submittals and Materials), AI concepts, mobile app UX and customer validation",
      team: "Owned design end to end; partnered with front-end engineers on the component architecture, and with Sales and Marketing during customer onboarding.",
      duration: "May 2023 — Nov 2024",
    },
    decisions: [
      {
        title: "Design system from day one, not after shipping",
        context: "Several feature teams were about to build at once. Without a shared system, each would design its own button, form and approval modal, and the product would ship as several construction clouds stitched together.",
        options: [
          "Ship an MVP without a design system and add one later (fastest to the first customer)",
          "Build a minimal system of core components to unblock teams quickly",
          "Build a comprehensive system before the first features ship (slower, far less rework later)",
        ],
        choice: "A comprehensive system first: components in Figma with React specs in Storybook before the first feature shipped.",
        result: "Feature teams built on the same components from their first launch, and design reviews moved from rebuilding parts to judging the workflow.",
        principle: "Consistency over speed in the short run compounds into speed in the long run.",
      },
      {
        title: "Submittals: suggested routing, not automatic routing",
        context: "Project managers spent a large part of their day sorting submittals and sending each to the right approver. Automating it was the obvious win, but if the system routed one wrong, approvers would stop trusting it and go back to sorting by hand.",
        options: [
          "Manual routing only: the PM keeps full control, no AI",
          "AI-suggested routing with a one-click override: the system proposes, the PM confirms",
          "AI-decided routing with an audit trail: the system acts, every decision is logged",
        ],
        choice: "Suggested routing with a one-click override: the system proposes an approver from the document's specs and the approval rules, and the PM can change it before anything is sent.",
        result: "The PM stays in charge, and every override shows where the suggestions need to improve, so trust can grow before any step is automated.",
        principle: "Progressive automation: earn the right to remove human control by first proving trust inside it (Amershi et al., Guidelines for Human-AI Interaction, 2019).",
      },
      {
        title: "Mobile-first for Materials, not web-first",
        context: "Field crews are the real users of materials tracking: on site, on phones, often with weak connectivity. The default plan was web first and mobile later, because that's the faster MVP.",
        options: [
          "Web-first Materials; port to mobile after launch (the usual route, faster MVP)",
          "Mobile-first design, with web as the fallback (slower MVP, but crews will actually use it)",
          "Web and mobile at once (most complete, most expensive)",
        ],
        choice: "Mobile-first: designed for field use (offline-capable, GPS tagging, photo capture), with responsive web for planning in the office.",
        result: "The field workflow was designed around the crew's day instead of inheriting desktop patterns that break on site.",
        principle: "Design for the real job to be done, not the platform convention (Christensen, Jobs to be Done).",
      },
    ],
    retro: [
      "Invest in onboarding earlier. The first customers found setup confusing; an interactive wizard and a template library, added later, made it much simpler.",
      "Ship quick-start templates for smaller firms sooner. Large enterprises had custom workflows, but smaller firms needed something pre-built.",
      "Show why the AI suggested an approver, up front. Project managers wanted the reasoning; hiding it in settings cost trust.",
      "Design offline sync from the start. The first version needed connectivity for every action, and field crews felt it.",
    ],
  },
};
