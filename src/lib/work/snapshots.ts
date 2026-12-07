/**
 * The 30-second version of every case study: one sentence (40 words at most), who and when, and up to three numbers.
 * Shown at the top of each case study, on its /work card and wherever a one-line description is needed.
 *
 * Numbers come only from the résumé PDF, or, for a concept or the ShemarooMe file, from counts of its own design
 * file (as its page shows). A case study with no such figure shows no numbers: never fill the space with estimates.
 */
export interface Snapshot {
  /** One sentence, 40 words at most, in plain words. */
  summary: string;
  role: string;
  /** Years, or a status such as "Live" or "Not yet public". */
  when: string;
  /** Company or client, when it isn't in the role. */
  where?: string;
  numbers?: { value: string; label: string }[];
  /** For pages with no screens: the approach as a few short steps, drawn as a flow. */
  steps?: string[];
}

export const snapshots: Record<string, Snapshot> = {
  // Real work with screens
  "ott-platform": {
    summary: "ShemarooMe, Shemaroo Entertainment's streaming service, designed for Android, iOS, the web, Apple TV and Roku in India and the US, plus Mehfil, a 2027 concept for families watching together.",
    role: "Product design, phone to TV",
    when: "2018–19 · 2027 concept",
    where: "Shemaroo Entertainment",
    numbers: [
      { value: "638", label: "screens in the design file" },
      { value: "71", label: "user flows" },
      { value: "6", label: "platforms, one product" },
    ],
  },
  "agentic-inventory": {
    summary: "MW-Inventory, a conversational agent for Moving Walls' live out-of-home inventory: planners ask in plain language and get interactive views, in place of six separate tools. Designed and built end to end as a live prototype.",
    role: "Designer and builder",
    when: "2025 – present",
    where: "Moving Walls",
    numbers: [
      { value: "18", label: "agent tools" },
      { value: "6", label: "campaign stages, one conversation" },
      { value: "6 → 1", label: "separate tools replaced" },
    ],
  },
  ohworks: {
    summary: "ohworks, an open listings marketplace for out-of-home advertising where the media owner is always the seller: positioning, information architecture, brand identity and a coded design system.",
    role: "Head of Design",
    when: "Not yet public",
  },
  "bloom-our-earth": {
    summary: "Bloom Our Earth, a live wellbeing, community and climate platform for employers: product strategy, UX, the design system and the React front end, shipped on Google Cloud Run.",
    role: "Head of Design",
    when: "Live",
  },
  // Concepts
  "ambient-memory": {
    summary: "An always-available AI memory layer, designed end to end as a concept: research plan, information architecture, screens in light and dark from one token set, a prototype, an accessibility audit and privacy by design.",
    role: "Designed end to end",
    when: "Concept",
    numbers: [
      { value: "35", label: "screens, light and dark" },
      { value: "1", label: "token set for both themes" },
    ],
  },
  healthai: {
    summary: "An AI-first patient app for India: symptom check and triage, booking, UPI payment, video consultation and records, designed end to end as a concept for phone, tablet and web.",
    role: "Designed end to end",
    when: "Concept",
    numbers: [{ value: "50", label: "screens across phone, tablet and web" }],
  },
  hosamane: {
    summary: "An agent for Bengaluru home search that does a good broker's legwork, designed and built end to end as a concept with a working prototype you can try on this site.",
    role: "Designed and built",
    when: "Concept · working prototype",
    numbers: [
      { value: "19", label: "typed agent tools" },
      { value: "300", label: "App Store reviews coded" },
      { value: "30/30", label: "agent tests passing" },
    ],
  },
  takt: {
    summary: "An Industry 4.0 data platform for a four-plant auto-parts maker, designed end to end as a concept: business case, research, information architecture with a live tree test, and a gated roadmap.",
    role: "Designed end to end",
    when: "Concept",
    numbers: [
      { value: "4", label: "plants in one picture" },
      { value: "328", label: "machines in the object model" },
    ],
  },
  // Pages without screens yet
  "mw-activate": {
    summary: "Led UX for MW Activate, a programmatic DOOH demand-side platform, across 8 workflow areas in 4 release waves, built on 13 personas and 6 core workflow architectures.",
    role: "Senior Lead UX Designer",
    when: "2025 – present",
    where: "Moving Walls",
    numbers: [
      { value: "8", label: "workflow areas" },
      { value: "4", label: "release waves" },
      { value: "13", label: "personas" },
    ],
    steps: ["Shadowed media planners at work", "Asked what the agent must never do", "Chose an agentic-first hybrid", "Designed a three-surface pattern", "Evidence behind every proposal", "Prototyped against a planning API"],
  },
  "design-systems-scale": {
    summary: "The shared design system behind Moving Walls' DOOH portfolio: semantic tokens, accessibility built into the palette and one vocabulary, so the portfolio grew from 3 products to 7 without splitting.",
    role: "Senior Lead UX Designer, system owner",
    when: "2025 – present",
    where: "Moving Walls",
    numbers: [
      { value: "3 → 7", label: "products on one system" },
      { value: "25%", label: "better usability and satisfaction" },
      { value: "9+", label: "designers on the system" },
    ],
    steps: ["Mapped where each product is used", "A semantic colour vocabulary", "Accessibility built into the tokens", "Documented the why behind each choice", "Tokens in code, visuals in Figma"],
  },
  "constructiviq-construction-cloud": {
    summary: "A construction cloud SaaS platform designed from the ground up, focused on Submittals and Materials, with a scalable design system and AI concepts for the workflows.",
    role: "Lead UI/UX Designer",
    when: "May 2023 – Nov 2024",
    where: "ConstructivIQ",
    steps: ["Interviewed construction customers", "A component library with tokens", "Designed the Submittals workflow", "Designed the Materials workflow", "AI concepts for Submittals", "Set handoff standards", "Onboarding with Sales and Marketing"],
  },
  "nocode-platform": {
    summary: "Flexbuild.io, a low-code/no-code platform that helped teams go from concept to delivery 80% faster. Led its product design: research, UX, UI, the visual builder and its design system.",
    role: "Lead Product Designer",
    when: "2018 – 2022",
    numbers: [{ value: "80%", label: "faster from concept to delivery" }],
    steps: ["Interviewed analysts, builders and IT admins", "A drag-and-drop canvas", "A visual logic builder", "One shared design system", "Repeated usability testing"],
  },
  "ai-strategy": {
    summary: "The Hybrid UI and Agentic UI design strategy and roadmap through 2027, written for product leadership, engineering and clients across Moving Walls' 7-product DOOH portfolio.",
    role: "Senior Lead UX Designer, author",
    when: "2025 – 2027",
    where: "Moving Walls",
    numbers: [
      { value: "7", label: "products in the plan" },
      { value: "2027", label: "roadmap runs to" },
    ],
    steps: ["Interviewed planners, operators and clients", "A four-paradigm framework", "One shared spine for every product", "A three-horizon maturity model", "Presented in three registers", "A review cadence and kill criteria"],
  },
  "ev-bike-platform": {
    summary: "Persona and use-case mapping for a low-speed EV bike maker: one platform for the factory, dealer and direct sales, financing and field service.",
    role: "Product designer",
    when: "Feb 2026 – present",
    steps: ["Mapped personas in five groups", "Simplified the sales channels", "An in-house EMI and eligibility engine", "Alert-and-accept field dispatch", "A multi-plant factory module", "One commission engine", "Listed the open product questions"],
  },
  "mw-cinema": {
    summary: "The inventory experience that brings cinema onto a programmatic out-of-home stack, from media owner to screen, showtime and slot, with rules for programmatic eligibility.",
    role: "Senior Lead UX Designer",
    when: "2025 – present",
    where: "Moving Walls",
    steps: ["Modelled five entity levels", "Slots generated from showtimes", "CPM, CPS and slot-position pricing", "The operator experience end to end", "Data contracts for showtimes", "Programmatic-eligibility rules"],
  },
  "mw-posterops": {
    summary: "A closed-loop execution system for static out-of-home, from creative checks before print to proof of play, with no-login portals for vendors, installers and clients.",
    role: "Senior Lead UX Designer",
    when: "2025 – present",
    where: "Moving Walls",
    steps: ["Mapped the static-OOH lifecycle", "No-login Magic Link access", "Geo-tagged, offline-ready field work", "Role-based access on top", "Issues managed by severity", "Notifications and payment gates"],
  },
  "ehr-platform": {
    summary: "FlexEHR, a multi-specialty EHR for daycare surgery, ABDM-ready from day one: one record from ABHA-linked registration to same-day discharge.",
    role: "Design Lead",
    when: "2024 – 2026",
    numbers: [
      { value: "7 → 2", label: "clicks in the procedure flow" },
      { value: "588", label: "procedures covered" },
      { value: "2+ hrs", label: "saved per shift" },
    ],
    steps: ["Shadowed clinical and billing staff", "Mapped workflows across specialties", "A shared core with specialty overlays", "Deep specialty workflows", "ABDM built in from day one", "Tested a prototype with clinicians"],
  },
  "construction-ai": {
    summary: "An AI construction intelligence platform that joins material procurement planning with predictive analytics, to cut schedule risk and prevent delays.",
    role: "Product Design Consultant",
    when: "2025 – 2026",
    steps: ["Studied the US construction market", "Studied the leading platforms", "An auto-linking AI engine", "Predictive risk models", "Material-tracking workflows", "Construction-tech integrations"],
  },
  "iot-dashboard": {
    summary: "A real-time air-quality command centre for India's pollution control boards: station health, compliance alerts and reports in one place.",
    role: "UX Design Lead",
    when: "IoT · GovTech",
    steps: ["Mapped the station data pipeline", "A command centre in modules", "AQI category bands", "A machine-health tracker", "NAAQS compliance checks"],
  },
  "iiot-smart-factory": {
    summary: "IIoT smart factory and Industry 4.0 apps for real-time monitoring, device management, alerts and analytics.",
    role: "Senior UI/UX Designer",
    when: "Sep 2018 – Jan 2020",
    where: "Microland",
    steps: ["IIoT monitoring and ML products", "Progressive disclosure and inline help", "Across big data, ML, AI and IoT"],
  },
  "bigdata-analytics": {
    summary: "Big data and IoT analytics interfaces that turn high-volume sensor data into clear visuals, shipped in bidirectional (LTR/RTL) versions.",
    role: "Senior UI/UX Designer, Big Data and IoT",
    when: "Jun 2016 – Nov 2017",
    where: "Knowledge Lens",
    steps: ["Monitoring and analytics interfaces", "An accessibility baseline", "WCAG 2.1 AA checks on every screen"],
  },
};

export function snapshot(slug: string): Snapshot | undefined {
  return snapshots[slug];
}
