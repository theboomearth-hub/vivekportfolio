/**
 * ShemarooMe: OTT streaming for Shemaroo Entertainment, 2018–2019, and a 2027 concept called Mehfil. Everything here
 * comes from the Figma file "ShemarooMe – Design Showcase" (8 pages: cover, overview, user flows, mobile app, website,
 * 2019 refresh, TV apps and marketing, 2027 concept), read on 7 Dec 2026. Screens are the file's own images at their
 * uploaded size; the concept frames were exported from the file.
 *
 * Labelling rules on this page: counts (screens, flows, review notes) are counted in the file or stated on its "About
 * the project" board. The requirement rules are paraphrased from that board's summary of the two PRDs. No usage,
 * business or team figures appear because the file holds none. Mehfil is a concept: not built, not tested; its prices
 * are illustrative, as the file says. Employer and team are not stated until confirmed.
 */
import type { CaseImage } from "@/components/case/CaseParts";
import manifest from "./ott-platform-images.json";

const dims = manifest as unknown as Record<string, [number, number]>;
export const img = (file: string, alt: string): CaseImage => {
  const [width, height] = dims[file] ?? [1080, 1920];
  return { src: `/work/ott-platform/${file}`, width, height, alt };
};

export const SLUG = "ott-platform";

/* ── Header ─────────────────────────────────────────────────────────────── */

export const facts = [
  { term: "Client", detail: "Shemaroo Entertainment, for its streaming service ShemarooMe" },
  { term: "When", detail: "2018–2019, plus a 2027 concept" },
  { term: "Platforms", detail: "Android, iOS, mobile web, website, Apple TV and Roku" },
  { term: "Markets", detail: "India and the US, each with its own sign-up, payment and landing pages" },
];

export const keyNumbers = [
  { value: "638", label: "Screens in the design file", note: "Mobile 213, website 185, 2019 refresh 194, TV and marketing 46" },
  { value: "71", label: "User flows", note: "47 for the mobile app, 24 for Apple TV" },
  { value: "6", label: "Platforms, one product", note: "Phone, mobile web, desktop, Apple TV, Roku" },
  { value: "15", label: "Concept screens for 2027", note: "Six phone, five TV, four web" },
];

export const heroThen = [
  img("m-home.jpg", "ShemarooMe home on Android: catalogue tabs, a featured live title and Continue Watching."),
  img("m-detail.jpg", "Film detail for Achanak, with preview, watch later, share and More in Comedy."),
  img("m-epg.jpg", "The live TV guide: channels down the side, today's programmes by time."),
];
export const heroNow = [
  img("c-m-01-today.jpg", "Mehfil concept, Today: “Good evening, Sharma family”, tonight's pick for Papa, Maa and Riya."),
  img("c-m-02-moments.jpg", "Mehfil concept, Moments: a vertical scene from Dedh Ishqiya with Watch from this moment."),
  img("c-m-05-together.jpg", "Mehfil concept, Watch together: four people in the room, a live poll and chat."),
];

/* ── 01 · The service ──────────────────────────────────────────────────── */

export const channels = [
  img("o-logo-bollywood.jpg", "Shemaroo Bollywood TV channel logo"),
  img("o-logo-gujarati.jpg", "Shemaroo Gujarati TV channel logo"),
  img("o-logo-bhakti.jpg", "Shemaroo Bhakti TV channel logo"),
  img("o-logo-ibaadat.jpg", "Shemaroo Ibaadat TV channel logo"),
  img("o-logo-punjabi.jpg", "Shemaroo Punjabi TV channel logo"),
  img("o-logo-kids.jpg", "Shemaroo Kids TV channel logo"),
];

export const pillars = [
  { title: "Classic Bollywood", text: "Films and shows from Shemaroo's library, split into Bollywood Classic and Bollywood Plus." },
  { title: "Regional", text: "Gujarati, Marathi, Bengali and Punjabi, each a catalogue of its own." },
  { title: "Devotional", text: "Bhakti and Ibaadat, with live darshan and aarti from temples." },
  { title: "Live TV", text: "Shemaroo's channels with a programme guide, reminders and live chat." },
];

/* ── 02 · Flows before screens ─────────────────────────────────────────── */

export const whiteboards = [
  img("o-wb-1.jpg", "Whiteboard: a device limit sketched as a fifth login, with “This device” and a list to remove one."),
  img("o-wb-2.jpg", "Whiteboard: India sign-up with a free trial, from register through OTP to a welcome page."),
  img("o-wb-3.jpg", "Whiteboard: India subscription within the 7-day trial and after it, through summary, payment and current plans."),
  img("o-wb-4.jpg", "Whiteboard: the US flow, register, subscribe and refer, with a timeline of the 7-day trial."),
];

export const flows = [
  {
    id: "pay",
    label: "Make a payment, India",
    image: img("f-pay-india.jpg", "Flow: from the plan summary to five payment modes (card, net banking, wallet, in-app purchase, mobile billing), one payment gateway and three outcomes: successful, processing and failed."),
    note: "Five ways to pay feed one gateway, and every path ends on one of three screens: successful, processing or failed. Each has a single next step.",
  },
  {
    id: "kids",
    label: "Switch to a Kids profile",
    image: img("f-kids.jpg", "Flow: from Home to the Me menu, choosing the Kids profile, and back to a Home that shows only content for kids."),
    note: "Switching profile is two taps from the Me menu, and Home reloads with only what that profile can watch.",
  },
  {
    id: "reminder",
    label: "Set a reminder",
    image: img("f-reminder.jpg", "Flow in four processes: set a reminder from the TV guide, from a channel's Playing Next list, from the landscape tray, and from a catalogue's TV row. Each ends with the same toast."),
    note: "Four ways in (the guide, a channel's Playing Next list, the full-screen tray and a catalogue's TV row) and one confirmation: you'll be told 10 minutes before it starts. Only upcoming shows can be reminded.",
  },
  {
    id: "tv",
    label: "Apple TV: premium or free",
    image: img("f-tv-entitlement.jpg", "Flow on Apple TV: premium content plays a preview, then asks you to subscribe on a phone or computer; free content with ads plays with ad breaks."),
    note: "On TV, premium titles play a preview and then point you to a phone or computer to subscribe; free titles play with ad breaks.",
  },
];

export const flowIndex = {
  mobile: [
    "Sign in and forgot password, India and US",
    "Register, India and US",
    "Make a payment, India and US",
    "Add, edit and delete a profile; change its picture",
    "Switch to a kids or adult profile",
    "View and edit personal details; change password; log out",
    "Add to, open and delete from the watchlist",
    "Set, open and delete reminders",
    "View or buy plans: active, expired and new subscribers, India and US",
    "Upgrade, downgrade and cancel plans",
    "View, switch and add payment methods, India and US",
    "Notifications, streaming settings, registered devices, clear watch history",
  ],
  tv: [
    "Log in; browse as a kids or adult profile; log out",
    "Add to and view the watchlist",
    "View or buy plans: active and new subscribers, India and US",
    "Search and browse home, categories and listings",
    "Play from each category: not logged in, not subscribed, subscribed",
    "Preview and play live content",
  ],
};

/* ── 03 · The product, chapter by chapter ──────────────────────────────── */

export type Platform = "phone" | "web" | "tv";
export interface Screen { image: CaseImage; label: string }
export interface Chapter {
  n: string;
  title: string;
  body: string;
  decision: string;
  screens: Record<Platform, Screen[]>;
}

const s = (file: string, label: string, alt: string): Screen => ({ image: img(file, alt), label });

export const platforms: { id: Platform; label: string; size: string }[] = [
  { id: "phone", label: "Phone", size: "Android and iOS, 360 × 640" },
  { id: "web", label: "Website", size: "Desktop, 1366 px" },
  { id: "tv", label: "Apple TV", size: "10-foot, 1920 × 1080" },
];

export const chapters: Chapter[] = [
  {
    n: "01",
    title: "Sign up with a phone number",
    body: "Register with a name, mobile number and password, confirm a four-digit code sent by SMS, then pick who's watching.",
    decision: "On TV there's no sign-up form. The TV shows a short code to enter at shemaroo.com/activate on a phone or computer.",
    screens: {
      phone: [
        s("m-register.jpg", "Register", "Register form: name, mobile number, password and confirm password."),
        s("m-otp.jpg", "One-time code", "OTP verification: four boxes for the code sent by SMS, with resend."),
        s("m-whos-watching.jpg", "Who's watching", "Who's watching: an adult profile, a Kids profile and New profile."),
      ],
      web: [
        s("w-register.jpg", "Register", "Website register form in a centred card."),
        s("w-whos-watching.jpg", "Who's watching", "Website profile picker with a Kids profile."),
      ],
      tv: [
        s("t-select-user.jpg", "Who's watching", "Apple TV profile picker with the focused profile enlarged."),
        s("t-pin.jpg", "Parental PIN", "Apple TV parental control: enter a four-digit PIN from a row of numbers."),
        s("t-connect.jpg", "Connect your account", "Apple TV: connect this TV by entering a code at shemaroo.com/activate on a phone or computer."),
      ],
    },
  },
  {
    n: "02",
    title: "A home for every catalogue",
    body: "Tabs across the top switch catalogue: All, Bollywood Classic, Bollywood Plus, Gujarati, Kids, Bhakti, Ibaadat and Punjabi. Each opens a home of its own trays.",
    decision: "Every catalogue home keeps the same layout and takes the catalogue's colour: its tab, its tray titles and its own Subscribe banner at the end.",
    screens: {
      phone: [
        s("m-home.jpg", "Home, all catalogues", "Home for all catalogues: a featured live title, Continue Watching, then a tray for each collection."),
        s("m-home-classic.jpg", "Bollywood Classic", "Bollywood Classic home: a black tab, classic movies, shows, songs and TV, ending in Subscribe to Bollywood Classic."),
        s("m-home-ibaadat.jpg", "Ibaadat", "Ibaadat home in gold and green: live Ibaadat TV, shows, Duaa and Naat, ending in Subscribe to Ibaadat."),
      ],
      web: [
        s("w-home.jpg", "Home", "Website home: a wide featured banner, then trays."),
        s("w-home-bollywood.jpg", "Bollywood landing", "Website Bollywood landing page with trays of films, songs and shows."),
      ],
      tv: [
        s("t-home.jpg", "Home", "Apple TV home with catalogue tabs and trays."),
        s("t-classic.jpg", "Bollywood Classic", "Apple TV Bollywood Classic landing."),
      ],
    },
  },
  {
    n: "03",
    title: "Detail pages that keep you browsing",
    body: "Every title shows its genre, language, rating and length, a synopsis, cast, preview, watch later, share and More like it.",
    decision: "A locked title shows everything a subscriber sees, plus one Subscribe bar. Preview and watch later still work.",
    screens: {
      phone: [
        s("m-detail.jpg", "Film, subscribed", "Film detail for a subscriber, with play, preview, watch later and share."),
        s("m-detail-locked.jpg", "Film, not subscribed", "The same film for a non-subscriber: a Subscribe bar on top, everything else the same."),
        s("m-show.jpg", "Show with episodes", "Show detail for Zabaan Sambhalke: 72 episodes in a grid with Load more, then Other Classic Shows."),
      ],
      web: [
        s("w-detail.jpg", "Film, subscribed", "Website film detail with poster, synopsis, cast and More in Comedy."),
        s("w-detail-locked.jpg", "Film, not subscribed", "Website film detail for a non-subscriber, with a Subscribe bar."),
      ],
      tv: [
        s("t-detail.jpg", "Film detail", "Apple TV film detail with synopsis, cast, preview and More in Comedy."),
        s("t-prompt.jpg", "Subscribe on your phone", "Apple TV subscribe prompt: subscribe at a web address on a phone or computer, or log in."),
      ],
    },
  },
  {
    n: "04",
    title: "A player that docks and casts",
    body: "Play, pause, scrub with a preview, autoplay the next episode and replay. Pick audio, quality and subtitles: English, Hindi, Gujarati, Marathi or Bengali.",
    decision: "The player docks into a mini-player, so you can keep browsing, or cast it to a TV in the room.",
    screens: {
      phone: [
        s("m-player.jpg", "Portrait player", "The portrait player, cropped to the video: close, cast, subtitles and settings, skip 10 seconds back or forward, elapsed and total time, and full screen."),
        s("m-cast-select.jpg", "Cast to a TV", "Select a device to cast to: Living Room or Sony LED."),
        s("m-cast-docked.jpg", "Docked while casting", "Casting, with the player docked over Playing Next."),
        s("m-subtitles.jpg", "Subtitles", "Subtitle preferences: off, English, Hindi, Gujarati, Marathi, Bengali."),
        s("m-player-land.jpg", "Full screen", "Landscape player with controls."),
      ],
      web: [
        s("w-player.jpg", "Playing", "Website player with controls."),
        s("w-player-settings.jpg", "Settings", "Website player settings menu for audio, quality and subtitles."),
      ],
      tv: [s("t-watch.jpg", "Watch with a tray", "Apple TV player with a tray of episodes along the bottom.")],
    },
  },
  {
    n: "05",
    title: "Live TV with a guide",
    body: "A day-by-day guide for every channel, show details, and reminders for what's on later. Live darshan from temples sits beside Bollywood channels.",
    decision: "Live channels use the same player and detail layout as films and shows, so there's one player to learn.",
    screens: {
      phone: [
        s("m-epg.jpg", "Guide", "Programme guide: channels down the side, programmes by time."),
        s("m-live.jpg", "Bollywood TV", "Bollywood TV live in the portrait player."),
        s("m-noise.jpg", "TV static state", "Mahadev Darshan from Babulnath Temple, with a TV-static effect in the player and More in Bhakti Live below."),
      ],
      web: [
        s("w-epg.jpg", "Guide", "Website programme guide by day and time, with channel logos."),
        s("w-live.jpg", "Sai Baba Darshan", "Website live darshan with More in Bhakti Live."),
      ],
      tv: [s("t-channels.jpg", "Channels", "Apple TV channel grid with a featured show above.")],
    },
  },
  {
    n: "06",
    title: "Live chat, polls, quizzes and song requests",
    body: "During live TV, viewers chat, tag friends and report messages. The channel posts polls, quizzes, photo contests and song requests into the chat.",
    decision: "Anyone can read the chat; typing asks you to sign in or subscribe. Polls and requests arrive as pinned cards, so the show keeps playing.",
    screens: {
      phone: [
        s("m-chat.jpg", "Live chat", "Live chat under a Kishore Kumar songs channel."),
        s("m-poll.jpg", "Poll results", "A quick poll pinned by the channel: who's your favourite retro singer, with results."),
        s("m-quiz.jpg", "Quiz", "Quiz completed: you're eligible to win a one-year subscription."),
        s("m-contest.jpg", "Photo contest", "A photo contest pinned in the chat."),
        s("m-songs.jpg", "Song requests", "Song request results and the queue of songs to play next."),
      ],
      web: [
        s("w-poll.jpg", "Poll", "Website live TV with the chat and a poll in a side panel."),
        s("w-songs.jpg", "Song requests", "Website song request results and queue in the chat panel."),
      ],
      tv: [
        s("t-chat.jpg", "Chat on TV", "Apple TV live chat in a panel over the picture."),
        s("t-poll.jpg", "Poll on TV", "Apple TV poll in the chat panel."),
        s("t-songs.jpg", "Song queue on TV", "Apple TV song queue in the chat panel."),
      ],
    },
  },
  {
    n: "07",
    title: "A community around the films",
    body: "Discussions by interest (actors, directors, songs, shows, villains) with featured and trending topics, filters, bookmarks and replies.",
    decision: "Pick your interests first, or skip for now. The feed follows what you picked.",
    screens: {
      phone: [
        s("m-interests.jpg", "Choose interests", "Choose topics of your interest, with Skip for now."),
        s("m-community.jpg", "Community", "Community feed with featured, trending and latest topics."),
        s("m-topic.jpg", "Topic", "A discussion topic with comments and replies."),
      ],
      web: [s("w-community.jpg", "Community", "Website Bollywood Community with featured, trending and latest topics.")],
      tv: [],
    },
  },
  {
    n: "08",
    title: "Search, and what happens when it fails",
    body: "Results mix films, songs, shows and live channels, each labelled. No results gets an illustration and a hint to check the spelling.",
    decision: "On TV, search is one row of letters rather than a keyboard grid: fewer presses with a remote.",
    screens: {
      phone: [
        s("m-search.jpg", "Results", "Search results for “Anda”: 108 results across films, songs and live."),
        s("m-search-empty.jpg", "No results", "No results, with a hint to check the spelling."),
      ],
      web: [s("w-search.jpg", "Results", "Website search results in a grid.")],
      tv: [s("t-search.jpg", "Search on TV", "Apple TV search: a single row of letters and trending results.")],
    },
  },
  {
    n: "09",
    title: "Profiles, lists and devices",
    body: "Household profiles with a Kids profile, a watchlist and reminders, parental control behind a password, and a list of registered devices.",
    decision: "Deleting from a list shows Undo instead of asking “Are you sure?”.",
    screens: {
      phone: [
        s("m-profiles.jpg", "Manage profiles", "Manage profiles: two adults, Kids and New profile."),
        s("m-watchlist.jpg", "Watchlist", "Watchlist in a two-column grid."),
        s("m-undo.jpg", "Undo", "Reminders by date, with an Undo delete button after removing one."),
        s("m-parental.jpg", "Parental control", "Parental control: enter your password to continue."),
        s("m-devices.jpg", "Registered devices", "Registered devices: iPhone, Mi TV and an Android phone, each with Remove."),
      ],
      web: [
        s("w-profiles.jpg", "Manage profiles", "Website manage profiles."),
        s("w-parental.jpg", "Parental control", "Website parental control."),
      ],
      tv: [s("t-watchlist.jpg", "Watchlist", "Apple TV watchlist with the focused title raised.")],
    },
  },
  {
    n: "10",
    title: "Plans by catalogue, and five ways to pay",
    body: "Buy one catalogue, any two, or all of them, monthly or yearly. Add a promo code, then pay by card, net banking, wallet, in-app purchase or mobile billing.",
    decision: "Every payment ends on one of three screens, successful, processing or failed, and each has one button.",
    screens: {
      phone: [
        s("m-plans-multi.jpg", "Choose a plan", "View plans: Any 2 or All at the top, then a plan for each catalogue."),
        s("m-promo.jpg", "Promo code", "Enter promo code dialog."),
        s("m-pay-mode.jpg", "Payment mode", "Select payment method: saved cards, then card, net banking, wallets, in-app purchase and mobile billing."),
        s("m-pay-success.jpg", "Successful", "Transaction successful, with Continue browsing."),
        s("m-pay-failed.jpg", "Failed", "Transaction failed with the reason, and Try again."),
      ],
      web: [
        s("w-plans.jpg", "Choose a plan", "Website plan picker: Any 2, All, and one plan per catalogue."),
        s("w-pay-mode.jpg", "Payment mode", "Website select payment method."),
      ],
      tv: [s("t-plans.jpg", "Active plans", "Apple TV active plans, with a link to browse other plans on a phone or computer.")],
    },
  },
  {
    n: "11",
    title: "Errors, empty screens and prompts",
    body: "Splash, no connection, nothing to show, and the prompt a non-subscriber sees when they press play.",
    decision: "Each state has an illustration and a single way forward: Try again, Go back or Subscribe.",
    screens: {
      phone: [
        s("m-splash.jpg", "Splash", "Splash screen with the ShemarooMe logo."),
        s("m-error.jpg", "Something went wrong", "Oops, something went wrong: check your connection, with Try again."),
        s("m-empty.jpg", "Nothing to show", "Sorry, there is no content to show, with Go back."),
        s("m-prompt.jpg", "Subscribe to watch", "Subscribe now sheet over a locked film, with Cancel and Subscribe."),
      ],
      web: [],
      tv: [s("t-splash.jpg", "Splash", "Apple TV splash screen.")],
    },
  },
];

/* ── 04 · 2019 refresh ─────────────────────────────────────────────────── */

export const rules = [
  {
    title: "Two kinds of trial",
    text: "Seven days without a card, preferred for India, or with a card up front.",
    source: "Subscription & Trial PRD, Mar 2019",
  },
  {
    title: "One set of web rules",
    text: "Android shows subscription pages in a web view, so the web's rules govern it too. iOS uses App Store subscriptions.",
    source: "Subscription & Trial PRD, Mar 2019",
  },
  {
    title: "A ceiling on devices",
    text: "Limits on logged-in and streaming devices are set in the back end. A fifth login brings up a message, and you can see and remove your devices.",
    source: "Device Management PRD v3, Feb 2019",
  },
];

export const markets = {
  india: [
    s("r-in-home.jpg", "Home: trial offer", "India home with a card offering a 7-day trial."),
    s("r-in-plans.jpg", "Plans in rupees", "India subscription page: a premium plan for everything, or one plan per catalogue, monthly or yearly."),
    s("r-in-summary.jpg", "Summary, trial used", "Summary for someone whose trial is used up: the total is due now."),
    s("r-in-promo.jpg", "Summary, in trial", "Summary during the trial with promo code OFFER20 applied, and a note: you're charged only when the trial ends."),
    s("r-in-current.jpg", "Current plans", "Current plans, including the free trial and when it expires."),
  ],
  us: [
    s("r-us-register.jpg", "Register for a 7-day trial", "US mobile web: register for a 7-day free trial, with a promo code for a longer one."),
    s("r-us-plans.jpg", "Plans in dollars", "US subscription page with catalogue plans in dollars."),
    s("r-us-ios-plans.jpg", "iOS: App Store terms", "US iOS plans with the App Store's renewal terms below."),
    s("r-us-web-register.jpg", "Website trial sign-up", "US website: a film carousel beside the 7-day free trial form."),
  ],
};

export const usZip = img("r-us-zip.jpg", "US website payment with a ZIP code field for card payments.");

export const devices = [
  s("r-dm-limit.jpg", "Too many streams", "Concurrent streaming limit reached: stop playing on other devices to continue, with Cancel and Retry."),
  s("r-dm-list.jpg", "Registered devices", "Registered devices: five, this iPhone among them, each with Remove."),
  s("r-dm-remove.jpg", "Remove a device", "Remove device: are you sure you want to remove this device?"),
  s("r-dm-web-list.jpg", "On the website", "Website registered device list."),
];

export const marathi = [
  s("r-marathi-android.jpg", "Marathi on Android", "Marathi catalogue home on Android: Marathi Movies, Marathi TV and Marathi Videos."),
  s("r-marathi-web.jpg", "Marathi on the website", "Website Marathi landing page."),
];

export const campaign = [
  s("r-campaign-web.jpg", "Campaign page, website", "Campaign landing page on the website: a film carousel beside a short sign-up."),
  s("r-campaign-mobile.jpg", "Campaign page, mobile", "Campaign landing page on mobile web with a gift-card code field."),
];

/* ── 05 · TV and the stores ────────────────────────────────────────────── */

export const topShelf = {
  wide: img("k-topshelf-wide.jpg", "Apple TV wide top shelf: a montage of classic film stars."),
  india: img("k-topshelf-india.jpg", "Apple TV top shelf for India: the logo among round portraits of film stars."),
  usa: img("k-topshelf-usa.jpg", "Apple TV top shelf for the US."),
};
export const roku = {
  splash: img("k-roku-splash.jpg", "Roku splash with the ShemarooMe logo among coloured dots."),
  user: img("k-roku-user.png", "Roku profile icon, selected"),
  kid: img("k-roku-kid.png", "Roku Kids profile icon, selected"),
};
export const geo = {
  web: img("k-geo-web.jpg", "Website: ShemarooMe is not available in your country yet, follow us to stay updated."),
  mobile: img("k-geo-mobile.jpg", "App: ShemarooMe is not available in your country yet."),
};
export const playStore = img("k-playstore.jpg", "Play Store banner for the US: India's favourite entertainment destination, with the app on a phone.");

/* ── 06 · System and QA ────────────────────────────────────────────────── */

export const brand = [
  { hex: "#D1244F", name: "Primary pink" },
  { hex: "#E44A42", name: "Mid red" },
  { hex: "#DA5626", name: "Orange" },
];

export const catalogueColours = img("o-theme.jpg", "Colour system: a base palette, then a 45-degree gradient for each catalogue: All, Bollywood Classic, Bollywood Plus, Gujarati, Kids, Bhakti, Ibaadat, Punjabi and Marathi.");
export const tvTrays = img("o-trays.jpg", "Live TV trays for Android TV: Bollywood, Kids, Gujarati, Bhakti, Ibaadat, Punjabi and Marathi channels with what's playing now.");
export const loader = img("o-loader.webp", "The loader: five dots in the catalogue colours.");

/* ── 07–09 · 2027 concept: Mehfil ──────────────────────────────────────── */

export const mehfil = {
  thesis:
    "Global streamers are built for one person on one screen, scrolling rows of posters. Indian homes watch as a family, switch languages mid-sentence and love a song or a scene as much as a full film. ShemarooMe 2027 makes that the product: a room that knows who is watching, moments you can jump into, and a mehfil you can join from any city.",
};

/** Each shift from the file, against the 2018 screen it replaces. */
export const shifts = [
  {
    from: "One profile per person",
    to: "Who's in the room",
    text: "Pick everyone watching, and the picks blend for the whole family.",
    then: s("m-whos-watching.jpg", "2018 · Who's watching", "2018: pick one profile."),
    now: s("c-m-01-today.jpg", "2027 · Today", "2027: Today for Papa, Maa and Riya together."),
  },
  {
    from: "Rows of posters",
    to: "Moments, not menus",
    text: "Swipe songs and scenes, then jump into the film at that second.",
    then: s("m-home.jpg", "2018 · Home trays", "2018: a home of poster trays."),
    now: s("c-m-02-moments.jpg", "2027 · Moments", "2027: a scene you can swipe, with Watch from this moment."),
  },
  {
    from: "Type to search",
    to: "Ask in your language",
    text: "Speak Hinglish, Gujarati, Marathi or English, and get a ready mehfil.",
    then: s("m-search.jpg", "2018 · Search", "2018: type a title and scan results."),
    now: s("c-m-03-ask.jpg", "2027 · Ask", "2027: say “Papa ke liye Rajesh Khanna ke purane gaane” and get an 18-song mehfil."),
  },
  {
    from: "Watch alone",
    to: "Watch and sing together",
    text: "Shared rooms with voice, polls and a phone as the mic.",
    then: s("m-chat.jpg", "2018 · Live chat", "2018: chat beside a live channel."),
    now: s("c-m-05-together.jpg", "2027 · Watch together", "2027: a room of four in sync, with a poll and chat."),
  },
  {
    from: "Subtitles only",
    to: "AI dubs, original voices",
    text: "Every title in five or more Indian languages.",
    then: s("m-subtitles.jpg", "2018 · Subtitles", "2018: subtitles in five languages."),
    now: s("c-m-04-title.jpg", "2027 · Title page", "2027: Neel Kamal with four audio languages and a 60-second recap."),
  },
  {
    from: "Pay before value",
    to: "Unlock at the moment",
    text: "Upgrade inside the story with one-tap UPI AutoPay.",
    then: s("m-plans-multi.jpg", "2018 · Plans first", "2018: choose a plan before you watch."),
    now: s("c-m-06-unlock.jpg", "2027 · Unlock", "2027: unlock this mehfil mid-film, Family plan highlighted, UPI AutoPay."),
  },
];

export const workflow = [
  { n: "01", label: "Open" },
  { n: "02", label: "Who's in the room" },
  { n: "03", label: "Today" },
  { n: "04", label: "Moments, Ask, or Live and worlds", branch: ["Moments", "Ask", "Live & worlds"] },
  { n: "05", label: "Title page" },
  { n: "06", label: "Watch together", key: true },
  { n: "07", label: "Continue anywhere" },
];

export const tabs = [
  { name: "Today", text: "Changes with the hour and with who's in the room." },
  { name: "Moments", text: "Songs and scenes to swipe, share and jump into." },
  { name: "Ask", text: "Voice-first search in your own language." },
  { name: "Live", text: "Channels, aarti and events in one guide." },
  { name: "My Space", text: "Lists, downloads, plans and the family." },
];

export const conceptScreens = {
  phone: [
    s("c-m-01-today.jpg", "01 · Today", "Today: Good evening, Sharma family. Tonight's mehfil is Dedh Ishqiya, with Moments for you below."),
    s("c-m-02-moments.jpg", "02 · Moments", "Moments: Begum Para's entrance in Dedh Ishqiya, with audio in Hindi, Gujarati, Marathi or English and Watch from this moment."),
    s("c-m-03-ask.jpg", "03 · Ask", "Ask: a spoken request in Hinglish becomes “Kaka & Kishore: the 70s”, 18 songs, with Play on TV and Start mehfil."),
    s("c-m-04-title.jpg", "04 · Title page", "Title page: Neel Kamal, restored in 4K, four audio languages, a 60-second recap and moments to jump to."),
    s("c-m-05-together.jpg", "05 · Watch together", "Watch together: Papa, Maa, Riya and you in one room, a quick poll and chat."),
    s("c-m-06-unlock.jpg", "06 · Unlock", "Unlock: Mobile, Family or Family yearly, with UPI AutoPay. Pricing marked illustrative."),
  ],
  tv: [
    s("c-t-01-room.jpg", "01 · Who's in the room", "TV: who's in the room tonight? Papa, Maa and Riya picked; Riya's phone is the remote and mic."),
    s("c-t-02-today.jpg", "02 · Today", "TV Today: Dedh Ishqiya for the room, with why it was picked, and moments for the room."),
    s("c-t-03-title.jpg", "03 · Title page", "TV title page: recap in 60 seconds, audio in five languages, AI dubs keeping each actor's voice, and 12 moments."),
    s("c-t-04-singalong.jpg", "04 · Sing-along", "TV sing-along player: the Kishore Kumar mehfil, Riya's phone as the mic, lyrics in three scripts."),
    s("c-t-05-live.jpg", "05 · Live guide", "TV live guide: Sai Baba Sandhya Aarti live, Remind family, and a guide with a now-line."),
  ],
  web: [
    s("c-w-01-landing.jpg", "01 · Landing", "Web landing: every story is better together, with Start your mehfil."),
    s("c-w-02-today.jpg", "02 · Today", "Web Today: the Kishore Kumar mehfil, Continue the mehfil and Gujarati for Maa."),
    s("c-w-03-title.jpg", "03 · Title page", "Web title page: Dedh Ishqiya with moments as chapters you can play or share."),
    s("c-w-04-theatre.jpg", "04 · Theatre + Mehfil", "Web theatre: live aarti with four family members in Pune, Bengaluru and Mumbai, in sync, with chat."),
  ],
};

/** The file's own one-line description of each concept screen. */
export const conceptNotes: Record<"phone" | "tv" | "web", string[]> = {
  phone: [
    "The home changes with the hour and with who's in the room.",
    "Swipe songs and scenes, then jump into the film at that second.",
    "Speak in Hinglish, Gujarati or English and get a ready-made mehfil.",
    "A 60-second AI recap, moments to jump to and AI-dubbed audio.",
    "A mehfil room with voices, polls and chat, all in sync.",
    "Pay at the moment of value with UPI AutoPay.",
  ],
  tv: [
    "Profiles become a room. Pick everyone watching and the TV blends their taste.",
    "One big pick for tonight, explained, plus moments the whole room will enjoy.",
    "Recap in 60 seconds, AI-dubbed audio and a rail of moments to jump into.",
    "Any song becomes a mehfil. A phone becomes the mic and the lyrics follow along.",
    "Channels, aarti and films in one guide, with a now-line and family reminders.",
  ],
  web: [
    "One promise for new visitors: every story is better together.",
    "A big pick for tonight, continue cards and a row for each person in the room.",
    "Moments are chapters you can play or share, with audio in five languages.",
    "Watch live with family across cities, with chat, sync status and reminders.",
  ],
};

export const sofa = [
  { title: "One focus, always visible", text: "A white ring the room can see from the sofa. Never two highlights at once." },
  { title: "The phone is the remote and mic", text: "No typing with arrow keys. Search, sing and chat from the phone in your hand." },
  { title: "Profiles are a room, not a person", text: "Picks blend for everyone watching, and say why they were picked." },
  { title: "Live, songs and films in one guide", text: "Captions in your language and reminders for the whole family." },
];

export const palette = [
  { hex: "#0C0A0F", name: "Night" },
  { hex: "#17141C", name: "Surface" },
  { hex: "#221E29", name: "Raised" },
  { hex: "#F6F1EA", name: "Ivory" },
  { hex: "#A59FAE", name: "Muted" },
  { hex: "#E0115F", name: "Ember pink" },
  { hex: "#FF7A1A", name: "Ember orange" },
  { hex: "#FFB627", name: "Marigold" },
  { hex: "#FF3B4E", name: "Live" },
  { hex: "#3DDC97", name: "Mint" },
];

export const type = [
  img("c-type-latin.jpg", "Anek Latin: Aa, and Mehfil set in it."),
  img("c-type-devanagari.jpg", "Anek Devanagari: अ, and महफ़िल set in it."),
  img("c-type-gujarati.jpg", "Anek Gujarati: અ, and મહેફિલ set in it."),
];

export const marks = [
  { image: img("c-logo-2018.jpg", "The 2018 ShemarooMe logo: multicoloured shapes behind the wordmark."), label: "2018" },
  { image: img("c-logo-2027.jpg", "The 2027 Ember mark: a speech bubble that is also a play button, beside ShemarooMe."), label: "2027" },
  { image: img("c-app-icon.jpg", "The 2027 app icon: the Ember mark on a dark tile."), label: "App icon" },
];

export const limits = [
  "The 2018–19 screens are design files. The file holds no usage, business or team figures, so none are shown here.",
  "Mehfil is a concept: not built and not tested with families. Prices on its screens are illustrative, as the file says.",
  "Its screens use real titles from Shemaroo's catalogue. Sing-along lyrics are placeholders that would be licensed per song.",
  "AI dubs in an actor's own voice would need the actor's consent and the rights for each language. That's an open question, not a feature to ship.",
];
