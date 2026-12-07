/**
 * The portfolio agent's script.
 *
 * Answers are pre-written and grounded only in this site's content; every reply
 * names its sources so a visitor can check it. Swapping this module for a model
 * call later only has to keep the `Reply` shape — the UI doesn't change.
 */
import { anchors, roles, type RoleKey } from "@/lib/home";

export interface Source {
  label: string;
  /** Element id on the homepage to scroll to and highlight. */
  target?: string;
  /** Or a page to open. */
  href?: string;
}

export type AgentCard =
  | { kind: "tour" }
  | { kind: "email"; subject: string; body: string }
  | { kind: "slots" }
  | { kind: "undo" };

export type AgentAction =
  | { type: "ask"; text: string }
  | { type: "tailor"; role: RoleKey };

export interface Reply {
  /** Visible work steps, ticked off one by one before the answer appears. */
  steps: string[];
  text?: string;
  list?: string[];
  after?: string;
  sources?: Source[];
  card?: AgentCard;
  options?: { label: string; action: AgentAction }[];
  /** Page change the agent makes once its steps finish. */
  act?: { type: "applyRole"; role: RoleKey };
  /** Answered by Claude from the site's content (the panel says so); scripted replies leave this unset. */
  by?: "claude";
  /** Placeholder while the model is answering: shows the working state, never finishes on its own. */
  pending?: boolean;
}

export const GREETING =
  "Hi. I’m Vivekanand’s portfolio agent, and I stay with you on every page. Ask about the page you’re reading, or let me do something for you: give you a tour, find a time to talk, or draft an email for you to approve. I answer only from this site and show my sources.";

export const SUGGESTIONS = [
  { label: "2-minute tour", text: "Give me a 2-minute tour" },
  { label: "Tailor this page", text: "Tailor this page for me" },
  { label: "What has he shipped?", text: "What has he shipped?" },
  { label: "See real screens", text: "Show me the design gallery" },
  { label: "Find a time", text: "Find a time to talk" },
  { label: "How he uses AI", text: "How does he use AI?" },
];

/** What the shell knows about the page being read (src/lib/agent/pages.ts). */
export interface PageContext {
  href: string;
  label: string;
  summary?: string;
  role?: string;
  /** Case studies: the cover image, for "Next case study" cards. */
  image?: string;
}

/** A section of the current page, read from the DOM (sidebar "On this page" uses the same list). */
export interface PageSection {
  id: string;
  label: string;
}

type Suggestion = { label: string; text: string };
const FIND_TIME: Suggestion = { label: "Find a time", text: "Find a time to talk" };

/**
 * Suggested requests for the page being read. Avoid the words that start a scripted action
 * ("overview" starts the tour, "for me" starts tailoring) unless that's the point.
 */
export function suggestionsFor(path: string): Suggestion[] {
  if (path === "/") return SUGGESTIONS;
  if (path === "/work")
    return [
      { label: "Where to start?", text: "Which case study should I read first?" },
      { label: "What has he shipped?", text: "What has he shipped?" },
      { label: "AI and agentic work", text: "Show me his AI and agentic work" },
      FIND_TIME,
    ];
  if (path.startsWith("/work/"))
    return [
      { label: "Summarise this", text: "Summarise this case study" },
      { label: "His role here", text: "What was his role on this project?" },
      { label: "On this page", text: "What’s on this page?" },
      FIND_TIME,
    ];
  if (path.startsWith("/blog/"))
    return [
      { label: "Summarise this post", text: "Summarise this post" },
      { label: "Related work", text: "Which case study relates to this post?" },
      FIND_TIME,
    ];
  if (path === "/resume" || path === "/about" || path === "/contact")
    return [
      { label: "Is he available?", text: "Is he available?" },
      { label: "His experience", text: "Summarise his experience" },
      { label: "Draft an intro email", text: "Draft an intro email" },
      FIND_TIME,
    ];
  return [
    { label: "Summarise this page", text: "Summarise this page" },
    { label: "What has he shipped?", text: "What has he shipped?" },
    FIND_TIME,
  ];
}

/**
 * Answers about the page being read, from what the shell knows about it. Used when the model is unavailable,
 * before the site-wide script, so "summarise this" never gets a generic reply.
 */
export function pageReply(text: string, page: PageContext | undefined, sections: PageSection[]): Reply | null {
  const t = text.toLowerCase();
  const jump = sections.slice(0, 3).map((sec) => ({ label: sec.label, target: sec.id }));
  if (page?.role && /role|his part|what did he (?:do|own)|responsib/.test(t))
    return {
      steps: [`Reading ${page.label}`],
      text: `His role on ${page.label}: ${page.role}`,
      ...(jump.length ? { sources: jump } : {}),
    };
  if (/on this page|sections|outline|contents/.test(t) && sections.length)
    return {
      steps: ["Reading the page outline"],
      text: `${page?.label ?? "This page"} has ${sections.length} sections. Pick one to jump to it:`,
      sources: sections.slice(0, 8).map((sec) => ({ label: sec.label, target: sec.id })),
    };
  if (page?.summary && /summar|tl;?dr|short version|this (?:page|post|case study)|experience/.test(t))
    return {
      steps: [`Reading ${page.label}`],
      text: page.summary,
      ...(jump.length ? { sources: jump } : {}),
    };
  return null;
}

const TOPIC: Record<RoleKey, string> = {
  recruiter: "a Senior or Lead design role",
  hiring: "a design role on my team",
  founder: "a product we’re building",
  designer: "design systems",
};

export function draftBody(role: RoleKey | null, extra: string) {
  return `Hi Vivekanand,\n\nI came across your portfolio and would like to talk about ${role ? TOPIC[role] : "working together"}.${extra}\n\nThanks,\n[Your name]`;
}

const ask = (label: string, text = label) => ({ label, action: { type: "ask", text } as AgentAction });
const askTime = ask("Find a time to talk");
const askEmail = ask("Draft an intro email");
const askTour = ask("Give me a tour");
const askTailor = ask("Tailor this page for me");

export function tailorQuestion(): Reply {
  return {
    steps: ["Reading the page layout"],
    text: "Who should I tailor it for? I’ll reorder and highlight what matters to you, and you can undo it in one click.",
    options: (Object.keys(roles) as RoleKey[]).map((role) => ({
      label: roles[role].who,
      action: { type: "tailor", role },
    })),
  };
}

export function tailorReply(role: RoleKey): Reply {
  const r = roles[role];
  return {
    steps: [`Re-ranking projects for ${r.label}`, "Writing a short note for the intro", "Highlighting the relevant facts"],
    act: { type: "applyRole", role },
    text: `Done. I made ${r.changes.length} changes for ${r.label}, all highlighted on the page:`,
    list: r.changes,
    card: { kind: "undo" },
  };
}

export function slotEmailReply(role: RoleKey | null, mine: string, ist: string): Reply {
  return {
    steps: ["Adding the time to a draft"],
    text: "Here’s the email with that time. Approve it and it opens in your mail app.",
    card: {
      kind: "email",
      subject: `30-minute call: ${mine}`,
      body: draftBody(role, `\n\nWould ${mine} (your time) / ${ist} IST work for a 30-minute call?`),
    },
  };
}

interface Intent {
  match: RegExp;
  reply: (text: string, role: RoleKey | null) => Reply;
  /** Does something on the page (tour, tailoring, a draft, time slots), so it always stays scripted. */
  act?: true;
}

const INTENTS: Intent[] = [
  { match: /tailor|personali[sz]e|for me\b|i'?m a |recruiter|founder|hiring manager/, reply: tailorQuestion, act: true },
  {
    match: /gallery|screens?\b|screenshots?|visual|ui samples|designs? (?:samples|examples)|show me (?:the )?designs/,
    reply: () => ({
      steps: ["Opening the design gallery index"],
      text: "The design gallery has real screens and boards, each with an explanation:",
      list: [
        "Quinnox’s AIOps platform: knowledge graph, ticket analytics and integration recommendations (2020–21)",
        "FlexEHR patient site and appointment booking (2024)",
        "SaaSworld.club, a SaaS marketplace (2023)",
        "ShemarooMe streaming apps across phone, TV and web (2019)",
        "Two concept UX case studies: PetzMates and PetTrove",
      ],
      sources: [{ label: "Design gallery", href: "/portfolio" }],
    }),
  },
  {
    match: /tour|walk me|show me around|2[- ]?min|overview/,
    act: true,
    reply: () => ({
      steps: ["Reading the page structure", "Picking the strongest proof points", "Planning a 4-stop route"],
      text: "Here’s a 4-stop route that takes about two minutes:",
      list: ["The thesis", "The flagship case study", "How he works", "How to reach him"],
      card: { kind: "tour" },
    }),
  },
  {
    match: /email|intro|draft|write to|message/,
    act: true,
    reply: (_t, role) => ({
      steps: ["Reading contact preferences", "Drafting a short intro"],
      text: "Here’s a draft. Edit anything you like. Nothing is sent until you approve it in your mail app.",
      card: { kind: "email", subject: "Intro from your portfolio", body: draftBody(role, " Could we find 30 minutes this week?") },
    }),
  },
  {
    match: /call|meet|schedule|book|time to talk|find a time|availab/,
    act: true,
    reply: (t) => ({
      steps: ["Checking working hours (10:00–18:00 IST)", "Converting to your time zone"],
      text: `${/availab|free|open to/.test(t) ? "Yes, he’s open to full-time roles and consulting. " : ""}Here are three open slots, shown in your time zone. Pick one and I’ll draft the email.`,
      card: { kind: "slots" },
    }),
  },
  {
    match: /fit|lead|hire|qualif|design[- ]?system/,
    reply: () => ({
      steps: ["Searching case studies for design-system evidence", "Reading the token-psychology post", "Checking the process for governance"],
      text: "There’s strong evidence for a design-systems lead:",
      list: [
        "Owns the shared design system that keeps Moving Walls’ 7 DOOH products consistent, as the portfolio grew from 3 products to 7.",
        "Leads and mentors 9+ designers and 12+ front-end developers there, lifting usability and customer satisfaction by 25%.",
        "At ConstructivIQ, designed a construction cloud from the ground up and established its scalable design system.",
        "Documents token decisions together with the psychology behind each one (blog, Jul 2026).",
      ],
      after: "Worth confirming in a call: the size of the team you’re hiring for and how design is run today.",
      sources: [
        { label: "Design systems", target: anchors.card("ds") },
        { label: "ConstructivIQ", target: anchors.card("civ") },
        { label: "Token post", target: anchors.post("psychology-of-design-tokens") },
      ],
      options: [askTime, askEmail],
    }),
  },
  {
    match: /propert|real estate|\brent\w*\b|\bflat\b|apartment|home search|broker|hosamane/,
    reply: () => ({
      steps: ["Reading the Hosamane case study"],
      text: "Hosamane is his agentic-first home search for Bengaluru. He took it from desk research (300 coded reviews, 8 competitors, sourced market facts) to an agent with 19 typed tools and server-checked approvals, and a working prototype at four screen sizes. It passes 30 of 30 agent tests, including refusing to filter by religion, caste, diet or marital status.",
      sources: [{ label: "Hosamane case study", href: "/work/hosamane" }],
      options: [askTour],
    }),
  },
  {
    match: /health|medical|patient|clinic|doctor|hospital|\behr\b/,
    reply: () => ({
      steps: ["Reading the healthcare work"],
      text: "Healthcare runs through his work from both sides. For clinicians: FlexEHR, an EHR for daycare surgery (a key project): one record from registration to same-day discharge, tested as a prototype with pilots next. For patients: HealthAI, a patient app he designed end to end, where an AI symptom check recommends a level of care, then hands off to booking, a video consultation and records, across 50 screens.",
      sources: [
        { label: "EHR case study", target: anchors.card("ehr") },
        { label: "HealthAI case study", href: "/work/healthai" },
      ],
      options: [askTour],
    }),
  },
  {
    match: /ship|work|project|case|built|nocode|ehr|portfolio/,
    reply: () => ({
      steps: ["Reading the selected work"],
      text: "He is Head of Design on Bloom Our Earth, a live wellbeing and climate platform for employers, and on ohworks, an out-of-home marketplace still in design. At Moving Walls he designed and built MW-Inventory, an agent that takes a DOOH campaign from search to debrief. Other highlights include ConstructivIQ, a construction cloud he designed from the ground up, Flexbuild.io, a no-code builder that helped teams ship 80% faster, and FlexEHR, an EHR for daycare surgery.",
      sources: [
        { label: "Bloom Our Earth", href: "/work/bloom-our-earth" },
        { label: "MW-Inventory agent", target: anchors.flagship },
        { label: "ConstructivIQ", target: anchors.card("civ") },
        { label: "Flexbuild", target: anchors.card("nocode") },
      ],
      options: [askTour],
    }),
  },
  {
    match: /process|approach|method|how does he work|how do you work/,
    reply: () => ({
      steps: ["Reading the process section"],
      text: "Four phases: Understand, Decide, Design and Ship, which expand to eight stages on the full method page. Each stage has kill criteria. At the paradigm gate he scores agentic, hybrid, traditional and zero-UI options before any UI is drawn.",
      sources: [
        { label: "Process", target: anchors.processSteps },
        { label: "Full method", href: "/process" },
      ],
    }),
  },
  {
    match: /\bai\b|agent|tool|llm|gpt|claude/,
    reply: () => ({
      steps: ["Reading the flagship case study", "Checking the writing"],
      text: "He designs and builds agentic products. MW-Inventory is the clearest example: 18 typed tools behind one conversation, where every answer is an interactive view and booking stays a step the planner takes. At Moving Walls he also wrote the hybrid and agentic UI roadmap for a 7-product portfolio through 2027, and he uses 20+ AI tools day to day. I follow the same rules: I cite my sources and ask before I act.",
      sources: [
        { label: "MW-Inventory case study", href: "/work/agentic-inventory" },
        { label: "HealthAI case study", href: "/work/healthai" },
        { label: "AI tools post", href: "/blog/ai-changing-design" },
      ],
    }),
  },
];

/** The scripted intent a message matches, if any, and whether it acts on the page. */
export function routeIntent(text: string, role: RoleKey | null): { reply: Reply; act: boolean } | null {
  const t = text.toLowerCase();
  const intent = INTENTS.find((i) => i.match.test(t));
  return intent ? { reply: intent.reply(t, role), act: Boolean(intent.act) } : null;
}

/** Follow-up buttons the model may suggest; each runs the scripted flow. */
export function nextOptions(next: string[]) {
  const map: Record<string, ReturnType<typeof ask>> = { tour: askTour, tailor: askTailor, find_time: askTime, email: askEmail };
  return next.map((n) => map[n]).filter(Boolean);
}

export function replyFor(text: string, role: RoleKey | null): Reply {
  const t = text.toLowerCase();
  const intent = INTENTS.find((i) => i.match.test(t));
  if (intent) return intent.reply(t, role);
  return {
    steps: ["Searching this site"],
    text: "I couldn’t find that here, and I only answer from what’s on this site. Try asking about his work, process, AI experience or availability, or let me do something for you:",
    options: [askTour, askTailor],
  };
}
