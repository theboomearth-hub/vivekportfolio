/**
 * ohworks (OOHworks on the résumé) case study (/work/ohworks).
 *
 * Sources, and nothing else: the résumé's Key Projects line (Head of Design; positioning, information architecture,
 * brand identity and a coded design system, built with AI agents; high-trust buyer and seller flows), the ohworks
 * strategy report (9 Oct 2026) and the ohworks Design System artifact (tokens, brand, voice, screen templates).
 *
 * Not live: ohworks.com belongs to an unrelated company, and no public ohworks site was found on 1 Dec 2026.
 * Every screen here is a design-system template rendered with the system's own example data (owners, prices and
 * counts are examples, not marketplace data). Targets are the report's proposals, not results.
 */
import type { CaseStudyEntry } from "@/lib/work/index";

export const entry: CaseStudyEntry = {
  slug: "ohworks",
  title: "ohworks: every billboard, findable",
  seoTitle: "ohworks: an open marketplace for OOH media",
  description:
    "Head of Design for ohworks (OOHworks), an open listings marketplace for out-of-home advertising where the media owner is always the seller: positioning, information architecture, brand identity and a coded design system with high-trust flows for buyers and owners.",
  about: ["Marketplace design", "Information architecture", "Brand identity", "Design systems", "Trust design"],
  image: "/work/ohworks/cover.jpg",
};

export interface Img {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

const img = (file: string, width: number, height: number, alt: string, caption?: string): Img => ({ src: `/work/ohworks/${file}.jpg`, width, height, alt, caption });

export const hero = img(
  "cover",
  1600,
  1000,
  "ohworks hub page for Koramangala: a dated fact about listed hoardings, filter chips, listing cards and a map with pins.",
);

export const facts = [
  { term: "Role", detail: "Head of Design" },
  { term: "What I owned", detail: "Positioning, information architecture, brand identity and the coded design system" },
  { term: "Built with", detail: "AI agents, on the coded design system" },
  { term: "Status", detail: "Not yet public. Screens are design-system templates with example data" },
];

export const problem = [
  { title: "Owners sell by phone", text: "Independent media owners sell by phone, email and WhatsApp, and chase leads on spreadsheets." },
  { title: "Buyers can't check", text: "Inflated traffic claims, one structure sold to several clients, swapped locations and fake proof photos." },
  { title: "Listings turn into agencies", text: "Listing sites tend to drift into agency work and take a media margin, competing with the owners they list." },
  { title: "Hidden prices lose small buyers", text: "A small business needs a visible “from” price, real photos, the exact spot and a one-step enquiry." },
];

/** The charter: rules no feature, price or message may break. */
export const charter = [
  "ohworks never sells media or takes a media margin, and offers no agency services.",
  "The owner sets the price and chooses how it shows: exact, “from”, or on request.",
  "The owner owns the client. Enquiries go straight to the owner and are never resold or rerouted.",
  "ohworks never contacts a buyer's clients or shares an agency's plans.",
  "Every number shows its source, and paid placements are always labelled.",
];

export const audiences = [
  { who: "Independent media owners", message: "Your sites, found by every buyer, at no cost. Enquiries come straight to you." },
  { who: "Large media owners", message: "A neutral shop window that no rival owns, with full control of what is shown." },
  { who: "Agencies and OOH specialists", message: "The fastest way to find and check any site, including the independents no exchange carries. We will never compete with you." },
  { who: "Brands and small businesses", message: "See real sites, real owners and real prices, then ask in one step." },
  { who: "The trade", message: "Independent news and data for OOH in every market, not just the US and UK." },
];

/** URL structure: one page per physical face, with hubs above it. */
export const urlTree = [
  { level: "Country edition", path: "/in/" },
  { level: "City, or city and format", path: "/in/bengaluru/  ·  /in/bengaluru/hoardings/" },
  { level: "Locality", path: "/in/bengaluru/koramangala/" },
  { level: "One face", path: "/in/bengaluru/koramangala/hoarding-80-feet-road-ow8k3x2/" },
  { level: "Owner storefront", path: "/owners/{owner-name}/" },
  { level: "Guide", path: "/in/guides/{slug}/" },
];

export const urlRules = [
  "The permanent unit ID ends every listing URL, so a changed slug redirects and the page keeps its history.",
  "Price, availability and seller never go in a URL; they change, the address doesn't.",
  "A page has to earn indexing: a listing below the content bar stays out of search, and a locality hub waits for 10 listings, a city hub for 25.",
  "Booked faces stay live with “booked until” and similar sites; dismantled faces are removed, never redirected in bulk.",
];

/** The listing data model, aligned to industry standards. */
export const dataModel = [
  { group: "Identity", text: "Permanent unit ID; structure, face and slot; external IDs such as Geopath, Route and OpenRTB screen IDs." },
  { group: "Classification", text: "OpenOOH venue taxonomy, environment, local format name, static or digital." },
  { group: "Location", text: "Coordinates to five decimals, facing in degrees, road, landmark, locality and city." },
  { group: "Physical", text: "Width and height stored in millimetres, shown in feet or metres by locale; lighting and hours." },
  { group: "Digital", text: "Resolution, spot and loop length, slots, and the programmatic exchanges that carry it." },
  { group: "Audience", text: "Metric, period, base, source, method and date. No audience figure without a source." },
  { group: "Commercial", text: "Rate per period, how the price shows, minimum period, production costs, availability." },
  { group: "Proof", text: "Dated photos, verification status and date, permit number and authority." },
];

export const badges = [
  { name: "Verified owner", text: "Company documents and contact details checked." },
  { name: "Verified location", text: "Coordinates match Street View or a GPS-stamped photo." },
  { name: "Permit on file", text: "Permit or licence number, issuing authority and expiry." },
  { name: "Fresh", text: "Availability or photos updated within 30 days." },
  { name: "Responsive", text: "The owner's median reply time is under a day." },
];

export const trustRules = [
  { title: "Every figure carries its source and date", text: "“₹ 85,000 / month · owner rate · updated 3 Oct 2026”. A figure with no source is not shown." },
  { title: "“Price on request” without shame", text: "An owner who keeps a price private gets “Ask the owner; most reply within a day”, never “No price listed”." },
  { title: "Neutrality on every price", text: "Each price block names the owner the enquiry goes to and says ohworks never sells media or takes a margin." },
  { title: "Paid is always labelled", text: "Featured placements read “Featured · paid placement”, are capped per page, and never decide the ranking." },
];

export const screens: Img[] = [
  img("listing", 2000, 1937, "Listing page template: title, badges, photo gallery placeholder, spec sheet tabs and a price block with Send enquiry.", "Listing page: decide in a minute, ask in one tap"),
  img("hub", 2000, 2065, "Hub page template for Koramangala: a dated fact, filter chips, listing cards and a clustered map.", "Hub page: a dated fact first, then cards beside a map"),
  img("storefront", 2000, 1909, "Owner storefront template: a navy header band with the owner's name and badges, their sites as cards, and an about column.", "Owner storefront: a free mini-site for every owner"),
  img("article", 2000, 1875, "Article page template: an analysis piece with author card, sources, and a live strip of sites in the area.", "Article page: editorial wired into live listings"),
];

export const dashboard = img(
  "dashboard",
  2000,
  1187,
  "Owner dashboard template: four stat tiles with sparklines, and a leads table with status chips and Reply buttons.",
  "Owner dashboard: operated, not read. Anything overdue carries the word “due”",
);

export const phoneScreens: Img[] = [
  img("m-listing", 780, 1688, "Listing page template at phone width: title, badges, photo placeholder and spec sheet.", "Listing at phone width"),
  img("m-hub", 780, 1688, "Hub page template at phone width: dated fact, filter chips and the first listing card.", "Hub at phone width"),
];

export const components: Img[] = [
  img("c-listingcard", 2000, 980, "Three listing cards: approach photo placeholder with date, title, badges and price or Price on request.", "Listing cards"),
  img("c-price", 1440, 660, "Two price blocks: an exact owner rate, and Price on request, each with the neutrality line.", "Price block, two of its three modes"),
  img("c-spec", 1920, 472, "Spec sheet grid: format, size, lighting, facing, coordinates, permit and unit ID in monospace with sources.", "Spec sheet"),
  img("c-enquiry", 1120, 1522, "Enquiry form: dates, brand and category, optional budget, message and a verified phone, with Send enquiry.", "Enquiry form"),
  img("c-calendar", 1120, 906, "Availability calendar for November 2026 with free, booked and on-hold days and a legend.", "Availability calendar"),
  img("c-badge", 1040, 310, "Badges: Verified owner, Permit on file, Updated 3 days ago, Replies in under a day, Booked until, Permit expired, Featured paid placement.", "Badges, each with its word"),
];

/** Day theme tokens from the design system's tokens.json. */
export const colours = [
  { name: "paper", hex: "#F6F5F2", role: "Every page background" },
  { name: "paper-sunken", hex: "#ECEBE6", role: "Maps, table heads, IDs" },
  { name: "ink / navy", hex: "#101C30", role: "Text, primary buttons" },
  { name: "ink-muted", hex: "#56606F", role: "Captions and metadata" },
  { name: "navy-700", hex: "#1D3A66", role: "Links, focus ring" },
  { name: "survey", hex: "#E8561F", role: "The one accent: “here”" },
  { name: "on-survey", hex: "#101C30", role: "Labels on the accent (ink, not white)" },
  { name: "survey-text", hex: "#A83A0C", role: "Small accent text" },
  { name: "verified", hex: "#1C7A4C", role: "Checked, available" },
  { name: "lit", hex: "#8A5D00", role: "Fresh, lit, due" },
  { name: "critical", hex: "#B4321C", role: "Errors, removed" },
];

export const contrastPairs = [
  { fg: "#101C30", bg: "#F6F5F2", label: "ink on paper" },
  { fg: "#56606F", bg: "#F6F5F2", label: "ink-muted on paper" },
  { fg: "#A83A0C", bg: "#F6F5F2", label: "survey-text on paper" },
  // Button labels on the accent: white measured 3.6:1 (fails AA for 15px text), so labels use ink.
  { fg: "#101C30", bg: "#E8561F", label: "on-survey (ink) on survey" },
  { fg: "#F6F5F2", bg: "#101C30", label: "on-navy on navy" },
  { fg: "#1C7A4C", bg: "#DCF2E6", label: "verified on verified-tint" },
  { fg: "#8A5D00", bg: "#FBECCB", label: "lit on lit-tint" },
];

export const qualities = [
  { name: "Easy to access", text: "44px tap targets, 15px minimum body, Hindi and Arabic in the same type family, mirrored layouts for Arabic." },
  { name: "Visibility", text: "Real photos lead every card, the exact spot sits on a map, and specs read like a survey sheet." },
  { name: "Empathy", text: "Prices can be “on request” without shame; empty states say what to do next; errors explain and never scold." },
  { name: "Emotion", text: "One accent, the colour of a surveyor's flag, marks the place that matters. Night photos glow; the display face has character." },
  { name: "Tech", text: "Data looks like data: coordinates, IDs, prices and sizes in a monospace with tabular numerals." },
];

/** What the report proposes to measure. Proposals, not results. */
export const measures = [
  "Share of listings that show a price",
  "Enquiry-to-booking rate",
  "Median owner reply time, against a target of under a day",
  "Pages indexed against pages submitted",
];
