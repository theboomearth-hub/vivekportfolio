/**
 * Bloom Our Earth case study (/work/bloom-our-earth).
 *
 * Sources, and nothing else: the résumé's Key Projects line (Head of Design; product strategy, UX, design system,
 * React.js front end; shipped on Google Cloud Run, Neon Postgres and Cloudflare) and what bloomourearth.com shows,
 * read on 1 Dec 2026. Screens are captures of the live site. No usage or outcome figures exist yet: the site says
 * results are published only with each client's written permission, once their pilot has run.
 */
import type { CaseStudyEntry } from "@/lib/work/index";

export const LIVE_URL = "https://bloomourearth.com";

export const entry: CaseStudyEntry = {
  slug: "bloom-our-earth",
  title: "Bloom Our Earth: proof behind every number",
  seoTitle: "Bloom Our Earth: a live employee impact platform",
  description:
    "Head of Design for Bloom Our Earth, a live wellbeing, community and climate platform for employers, launching in Malaysia: product strategy, UX, the design system and the React front end, shipped on Google Cloud Run, Neon Postgres and Cloudflare.",
  about: ["Product design", "Design systems", "Privacy by design", "Climate tech", "Design engineering"],
  image: "/work/bloom-our-earth/cover.jpg",
};

export interface Img {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

const desk = (file: string, alt: string, caption?: string): Img => ({ src: `/work/bloom-our-earth/${file}.jpg`, width: 2000, height: 1250, alt, caption });
const phone = (file: string, alt: string, caption?: string): Img => ({ src: `/work/bloom-our-earth/${file}.jpg`, width: 780, height: 1688, alt, caption });

export const hero = desk(
  "home-hero",
  "Bloom Our Earth home page: the headline “Action people keep doing. Proof behind every number.”, a sample company dashboard and a sample phone app.",
);

export const facts = [
  { term: "Role", detail: "Head of Design" },
  { term: "What I owned", detail: "Product strategy, UX, the design system and the React.js front end" },
  { term: "Shipped on", detail: "Google Cloud Run, Neon Postgres and Cloudflare" },
  { term: "Status", detail: "Live, starting with employer pilots in Malaysia" },
];

/** The problem, in the site's own framing (About → Why we started; For employers). */
export const problem = [
  { title: "Sign-ups are not impact", text: "Most workplace programmes count sign-ups and stop there. Bloom counts what people keep doing." },
  { title: "Claims outrun evidence", text: "Estimates get reported as results. A sustainability report has to say exactly what was done, and nothing more." },
  { title: "Two leaders, one programme", text: "The sustainability lead needs a record an auditor can read. The HR lead needs something people actually join." },
  { title: "People guard their data", text: "Nobody joins a workplace programme that could end up in their appraisal." },
];

export interface Decision {
  title: string;
  choice: string;
  why: string;
  image?: Img;
}

export const decisions: Decision[] = [
  {
    title: "Count who keeps going, not who signs up",
    choice:
      "A sustained participant is someone active in at least 8 of the last 12 weeks. The employer dashboard leads with that line, and each person sees their own 12 weeks as a row of dots.",
    why: "It is the measure a programme is judged on, so the interface puts it first, ahead of any total that only grows.",
    image: desk("employers-hero", "For employers page: “A weekly habit your people keep, reported without overclaiming”, beside a sample company dashboard."),
  },
  {
    title: "One record, three tiers, never added together",
    choice:
      "Reported, Estimated and Verified sit on separate lines of the impact record, each with its own mark, and each tier allows one kind of claim. Nothing moves up a tier without the step it needs.",
    why: "So a company's report never says more than its evidence. Only an independent verifier, paid a fixed fee and never a commission, can mark anything verified.",
    image: desk("measure-hero", "How we measure page: “Reported, estimated, verified. Never mixed.” beside a sample impact record with each line labelled by tier."),
  },
  {
    title: "Write the sentences people will actually use",
    choice:
      "A guide that swaps each risky phrase for a true one. Not “our employees saved N tonnes”, but “an estimated N tonnes CO2e avoided (estimated, not verified)”.",
    why: "Climate claims usually fail in the wording. Giving teams the exact sentences keeps the report, the posts and the people telling the same story.",
    image: desk("measure-say", "A grid of risky phrases, each paired with the sentence to use instead."),
  },
  {
    title: "Groups, never people",
    choice:
      "Employers see results for teams, sites and the company, and only once a group is large enough to keep people anonymous. Before anyone takes part, a privacy screen shows what their employer sees. Health features start off.",
    why: "People join only if they trust what happens to their data, and taking part is never used in appraisals or discipline.",
    image: desk("privacy-consent", "Privacy and security page: “Your people's data, protected by design”, with a sample consent screen on a phone."),
  },
  {
    title: "Send each visitor to a page written for them",
    choice:
      "The home page asks “What would you like to do?” and offers seven routes: engage employees, take part through work, check a footprint, supplier data, credits, partners, and something else.",
    why: "Employers, employees, suppliers and partners need different answers. Each route lands on a page that speaks to one of them.",
    image: desk("home-paths", "“What would you like to do?” with seven cards, each routing to a page for one audience."),
  },
  {
    title: "AI that helps, and never decides",
    choice:
      "Ask Bloom and the Bloom guide use Claude to read what people type, but every figure comes from Bloom's own Carbon Engine, and nothing is saved, sent or agreed until the person presses the button that does it. The footprint calculator is a short conversation, with “Use the page instead” for anyone who prefers a form, and every formula is published.",
    why: "A footprint figure has to be explainable. The model words the reply; the calculator owns the maths.",
    image: phone("m-footprint", "Footprint calculator as a conversation on a phone, with quick replies for three cities and a “Use the page instead” button."),
  },
];

/** How a pilot runs, from the home page. */
export const pilotSteps = [
  { label: "01 · Fund", title: "The employer sets the budget", text: "Rewards and project money pass straight through." },
  { label: "02 · Participate", title: "One small challenge a week", text: "From a link in their email. Nothing to install." },
  { label: "03 · Verify", title: "Activity is checked once", text: "Only an independent verifier can call anything verified." },
  { label: "04 · Report", title: "One record of who kept going", text: "Ready for the company's report, and the next round starts from it." },
];

export const desktopShots: Img[] = [
  desk("home-record", "Home page section “One record, three tiers.” with a sample impact record.", "The impact record, on the home page"),
  desk("home-how", "Home page band “Fund, participate, verify, report.” in four steps.", "How a pilot runs"),
];

export const phoneShots: Img[] = [
  phone("m-home", "Bloom Our Earth home page on a phone.", "Home"),
  phone("m-employees-app", "Sample phone app: this week's challenge, “Leave the car at home for a day”, with a Mark done button and 12 weekly dots.", "This week's challenge"),
  phone("m-tracks", "What your employer sees, and what it doesn't, as two lists on a phone.", "What the employer sees"),
  phone("m-privacy", "Privacy and security page on a phone, with a sample consent screen: health features off and an “I agree, let's start” button.", "Consent before taking part"),
];

/** Colour tokens read from the live site's CSS. Roles are given only where the screens show them. */
export const colours = [
  { name: "Forest", hex: "#1E4D2B", role: "Buttons, dark bands" },
  { name: "Night", hex: "#10241A", role: "Deepest green" },
  { name: "Moss", hex: "#52715B", role: "" },
  { name: "Lime", hex: "#A3C97A", role: "Drawn underlines" },
  { name: "Sage soft", hex: "#E4ECE2", role: "Quiet fills" },
  { name: "Cream", hex: "#FAF7F2", role: "Page background" },
  { name: "Ink", hex: "#171B18", role: "Text" },
  { name: "Ink soft", hex: "#5C655F", role: "Secondary text" },
  { name: "Gold", hex: "#E3C27A", role: "" },
  { name: "Coral", hex: "#CF2C43", role: "" },
];

export const contrastPairs = [
  { fg: "#171B18", bg: "#FAF7F2", label: "Ink on cream" },
  { fg: "#5C655F", bg: "#FAF7F2", label: "Ink soft on cream" },
  { fg: "#FFFFFF", bg: "#1E4D2B", label: "White on forest" },
  { fg: "#1E4D2B", bg: "#E4ECE2", label: "Forest on sage soft" },
];

export const typeFaces = [
  { name: "Poppins", use: "Every heading and all interface text. Display headings stay at weight 500, so long headlines read calm rather than loud." },
  { name: "JetBrains Mono", use: "The monospace token, for figures and codes." },
  { name: "Caveat", use: "A handwritten token, kept for the occasional human note." },
];

/** Two densities in one set of tokens: generous on the public site, tight in the signed-in app. */
export const densities = [
  {
    name: "Public site",
    items: ["Cards 28px radius, bands 32 to 40px", "Tiles 20px, panels 24px", "Text 13 to 16px, from caption to body", "A 72px site bar"],
  },
  {
    name: "Signed-in app",
    items: ["Controls and panels 6px radius", "Rows 36px, app bar 56px", "A 240px side panel, or a 72px rail", "Figures 20px, titles 24px"],
  },
];

export const stack = [
  { term: "Front end", detail: "React.js, which I built" },
  { term: "Hosting", detail: "Google Cloud Run, with Cloudflare in front" },
  { term: "Data", detail: "Neon Postgres" },
  { term: "AI", detail: "Claude for Ask Bloom and the Bloom guide, under Anthropic's commercial terms, not used for training. Figures come from Bloom's Carbon Engine." },
];

/** Trust decisions the product states publicly (Privacy and security page). */
export const trust = [
  "Every account starts by confirming its email with a one-time link.",
  "Passwords found in known data breaches are refused, and repeated wrong tries are blocked.",
  "Overrides need a second person's approval, and each one is logged for good.",
  "Withdrawing consent stops all future counting. Past retirements stand, because the registry has recorded them.",
];
