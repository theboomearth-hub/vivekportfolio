import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { caseStudy } from "@/lib/work/index";
import { BackLink, BulletList, CaseCta, CaseIndex, CaseKicker, FactList, Section, caseLabel } from "@/components/case/CaseParts";
import PlatformJourney from "@/components/case/ott/PlatformJourney";
import Screen, { PHONE_GRID, WIDE_GRID } from "@/components/case/ott/Screen";
import Tabs from "@/components/case/ott/Tabs";
import { StatTiles } from "@/components/sketch/charts";
import DrawOnView from "@/components/sketch/DrawOnView";
import {
  brand, campaign, catalogueColours, channels, chapters, conceptNotes, conceptScreens, devices, facts, flowIndex, flows, geo, heroNow,
  heroThen, img, keyNumbers, limits, loader, marathi, markets, marks, mehfil, palette, pillars, platforms, playStore, roku, rules, shifts,
  sofa, tabs, topShelf, tvTrays, type, usZip, whiteboards, workflow,
} from "@/lib/work/ott-platform";

const entry = caseStudy("ott-platform")!;
const cover = img("cover.jpg", "The 2018 ShemarooMe Android app on its pink-to-orange gradient, beside three screens of the 2027 Mehfil concept on near-black.");

export const metadata: Metadata = pageMeta({
  title: entry.seoTitle,
  ogTitle: entry.title,
  description: entry.description,
  path: "/work/ott-platform",
  type: "article",
  image: { url: cover.src, width: cover.width, height: cover.height, alt: cover.alt },
});

const index = [
  { id: "service", label: "The service" },
  { id: "flows", label: "Flows first" },
  { id: "product", label: "The product" },
  { id: "refresh", label: "2019 refresh" },
  { id: "tv", label: "TV and stores" },
  { id: "system", label: "System and QA" },
  { id: "mehfil", label: "2027: Mehfil" },
  { id: "mehfil-screens", label: "Mehfil screens" },
  { id: "mehfil-system", label: "Mehfil system" },
  { id: "limits", label: "Limits" },
];

const PHONE = "(min-width: 1024px) 200px, 45vw";
const WIDE = "(min-width: 1024px) 560px, 100vw";
const NIGHT = "#0C0A0F";

const wbCaptions = ["The device limit: a fifth login", "India: sign-up with a free trial", "India: during and after the 7-day trial", "US: register, subscribe and refer"];

/** Night-coloured band for the 2027 concept, so its dark screens sit on their own background. */
function NightSection({ id, eyebrow, title, intro, children }: { id: string; eyebrow: string; title: string; intro?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} data-toc={eyebrow} aria-labelledby={`${id}-title`} className="py-20 text-[#F6F1EA] md:py-24" style={{ background: NIGHT }}>
      <div className="container-premium">
        <DrawOnView>
          <p className="sk-fade font-mono text-xs uppercase tracking-[0.06em] text-[#FF7A1A]">{eyebrow}</p>
          <h2 id={`${id}-title`} className="sk-fade mt-2.5 max-w-[24ch] text-[#F6F1EA]" style={{ "--sk-i": 1 } as React.CSSProperties}>
            {title}
          </h2>
          {intro && <div className="sk-fade mt-4 max-w-[62ch] text-lg leading-relaxed text-white/75" style={{ "--sk-i": 2 } as React.CSSProperties}>{intro}</div>}
        </DrawOnView>
        <div className="mt-12 @container">{children}</div>
      </div>
    </section>
  );
}

type Shot = { image: (typeof heroThen)[number]; label: string };

/** A row of phone screens at the page's one phone size. */
function PhoneRow({ items }: { items: Shot[] }) {
  return (
    <ul className={`grid items-start gap-4 ${PHONE_GRID}`}>
      {items.map((s) => (
        <li key={s.image.src}>
          <Screen screen={s} ratio={16 / 9} rounded="rounded-[18px]" sizes={PHONE} />
        </li>
      ))}
    </ul>
  );
}

/** Phone screens first, then website screens below them, each row at its own size, so neither shrinks to fit the other. */
function MixedRows({ items }: { items: Shot[] }) {
  const phones = items.filter((s) => s.image.width < 600);
  const webs = items.filter((s) => s.image.width >= 600);
  return (
    <div className="grid gap-6">
      {phones.length > 0 && <PhoneRow items={phones} />}
      {webs.length > 0 && (
        <ul className={`grid items-start gap-4 ${WIDE_GRID}`}>
          {webs.map((s) => (
            <li key={s.image.src}>
              <Screen screen={s} ratio={0.75} rounded="rounded-xl" sizes="(min-width: 1024px) 400px, 100vw" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function OttCase() {
  return (
    <article className="page-top">
      <header className="container-premium">
        <BackLink />
        <CaseKicker domain="OTT streaming · Phone, web and TV" status="Client work 2018–19, and a 2027 concept" />
        <h1 className="mt-3 max-w-[20ch]">ShemarooMe: one streaming service, six screens, two markets.</h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted">
          <strong className="font-medium text-foreground">ShemarooMe</strong>{" "}is Shemaroo Entertainment’s streaming service: classic Bollywood, regional cinema,
          bhakti and live TV. The design covers Android, iOS, mobile web, the website, Apple TV and Roku, for India and the US. Then a 2027 concept,{" "}
          <em>Mehfil</em>, asks what it becomes if it&apos;s designed for a family watching together.
        </p>
        <FactList facts={facts} />

        <figure className="mt-12 md:mt-16">
          <div className="grid gap-3 md:grid-cols-2">
            {[
              { set: heroThen, bg: "linear-gradient(135deg,#D1244F,#E44A42 50%,#DA5626)" },
              { set: heroNow, bg: NIGHT },
            ].map(({ set, bg }, k) => (
              <ul key={k} className="grid grid-cols-3 items-center gap-3 rounded-2xl p-4 sm:gap-4 sm:p-6" style={{ background: bg }}>
                {set.map((im, i) => (
                  <li key={im.src} className={i === 1 ? "md:-translate-y-3" : "md:translate-y-3"}>
                    <div className="overflow-hidden rounded-[14px] bg-white shadow-[0_18px_40px_-18px_rgb(0_0_0/0.55)]" style={{ aspectRatio: "9 / 19.5" }}>
                      <Image src={im.src} alt={im.alt} width={im.width} height={im.height} sizes="(min-width: 1440px) 200px, (min-width: 768px) 15vw, 30vw" priority={k === 0} className="h-full w-full object-cover object-top" />
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <figcaption className="mt-3 grid gap-1 text-caption text-muted md:grid-cols-2 md:gap-3">
            <span>2018–19: home, a film page and the live TV guide on Android.</span>
            <span>2027 concept: Today for the whole family, Moments, and watching together.</span>
          </figcaption>
        </figure>

        <div className="mt-12">
          <StatTiles items={keyNumbers} />
        </div>
        <CaseIndex items={index} />
      </header>

      {/* 01 · The service */}
      <Section id="service" eyebrow="01 · The service" title="Classic films, regional cinema, bhakti and live TV." intro="Shemaroo's library on one service, sold by catalogue. Each live channel has its own logo, built from one frame.">
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {channels.map((c) => (
            <li key={c.src} className="overflow-hidden rounded-2xl bg-white ring-1 ring-border">
              <Image src={c.src} alt={c.alt} width={c.width} height={c.height} sizes="(min-width: 640px) 160px, 30vw" className="h-auto w-full" />
            </li>
          ))}
        </ul>
        <DrawOnView className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
          {pillars.map((p, i) => (
            <div key={p.title} className="sk-fade rounded-2xl bg-surface p-5" style={{ "--sk-i": i } as React.CSSProperties}>
              <h3 className="text-lg">{p.title}</h3>
              <p className="mt-2 text-compact text-muted">{p.text}</p>
            </div>
          ))}
        </DrawOnView>
      </Section>

      {/* 02 · Flows */}
      <Section
        id="flows"
        tone="tint"
        eyebrow="02 · Flows before screens"
        title="71 flows, worked out on a whiteboard first."
        intro="Each journey was a flow before it was a screen. The whiteboard photos, from 26 March 2019, work out the India trial, the US sign-up and the device limit."
      >
        <ul className="grid gap-4 sm:grid-cols-2">
          {whiteboards.map((w, i) => (
            <li key={w.src}>
              <figure className="m-0">
                <div className="overflow-hidden rounded-xl ring-1 ring-border">
                  <Image src={w.src} alt={w.alt} width={w.width} height={w.height} sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
                </div>
                <figcaption className="mt-2 text-caption text-muted">{wbCaptions[i]}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <h3 className="mt-16 text-xl">Four of the 71 flows</h3>
        <p className="mt-2 max-w-[60ch] text-compact text-muted">Rendered from the original PDFs. Each frame scrolls; open one full size to read the notes.</p>
        <div className="mt-6 @container">
          <Tabs
            label="User flows"
            tabs={flows.map((f) => ({
              id: f.id,
              label: f.label,
              content: (
                <div className="grid gap-6 @5xl:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] @5xl:gap-10">
                  <div>
                    <p className="max-w-[46ch] border-l-2 border-accent pl-3 leading-relaxed">{f.note}</p>
                    <a href={f.image.src} target="_blank" rel="noopener" className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-medium underline decoration-border-strong underline-offset-4 hover:text-accent">
                      Open full size<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                  <Screen screen={{ image: f.image, label: f.label }} ratio={0.8} rounded="rounded-xl" sizes="(min-width: 1024px) 760px, 100vw" caption={false} />
                </div>
              ),
            }))}
          />
        </div>

        <details className="group mt-10 rounded-2xl bg-background p-5 ring-1 ring-border ring-inset">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
            What the 71 flows cover
            <span aria-hidden="true" className="font-mono text-xs text-muted group-open:hidden">Show</span>
            <span aria-hidden="true" className="hidden font-mono text-xs text-muted group-open:inline">Hide</span>
          </summary>
          <div className="mt-4 grid gap-8 md:grid-cols-2">
            {[
              { title: "Mobile app · 47 flows", items: flowIndex.mobile },
              { title: "Apple TV · 24 flows", items: flowIndex.tv },
            ].map((g) => (
              <div key={g.title}>
                <p className={caseLabel}>{g.title}</p>
                <ul className="mt-3 grid gap-2">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-compact text-muted">
                      <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </Section>

      {/* 03 · The product */}
      <Section
        id="product"
        eyebrow="03 · The product"
        title="Eleven steps, three screen sizes."
        intro="From sign-up to payment, step by step. Switch between the phone, the website and Apple TV; every screen comes from the design file."
      >
        <PlatformJourney chapters={chapters} platforms={platforms} />
      </Section>

      {/* 04 · 2019 refresh */}
      <Section
        id="refresh"
        tone="tint"
        eyebrow="04 · 2019 refresh"
        title="Two markets, one set of rules."
        intro="In 2019, sign-up, trials, payment and devices were redesigned from two requirement documents: 194 screens on the file's 2019 Refresh page."
      >
        <DrawOnView className="grid gap-4 md:grid-cols-3 [&>*]:min-w-0">
          {rules.map((r, i) => (
            <div key={r.title} className="sk-fade flex flex-col gap-2 rounded-2xl bg-background p-5 ring-1 ring-border ring-inset" style={{ "--sk-i": i } as React.CSSProperties}>
              <h3 className="text-lg">{r.title}</h3>
              <p className="text-compact text-muted">{r.text}</p>
              <p className="mt-auto pt-2 font-mono text-xs text-muted">{r.source}</p>
            </div>
          ))}
        </DrawOnView>

        <div className="mt-16 grid gap-16">
          <div>
            <h3 className="text-xl">India: rupees, and a trial without a card</h3>
            <p className="mt-2 max-w-[60ch] text-compact text-muted">The home offers the 7-day trial. The summary changes once it&apos;s used: inside the trial, you&apos;re charged only when it ends.</p>
            <div className="mt-6">
              <PhoneRow items={markets.india} />
            </div>
          </div>
          <div>
            <h3 className="text-xl">US: dollars, the App Store, and a ZIP code</h3>
            <p className="mt-2 max-w-[60ch] text-compact text-muted">Register for 7 days free, or 30 with a promo code. iOS shows Apple&apos;s renewal terms; the website asks for a ZIP code with the card.</p>
            <div className="mt-6">
              <MixedRows items={[...markets.us, { image: usZip, label: "Card payment with ZIP code" }]} />
            </div>
          </div>
          <div>
            <h3 className="text-xl">A ceiling on devices, with a way out</h3>
            <p className="mt-2 max-w-[60ch] text-compact text-muted">Hit the limit and the message says why and offers the next step. The device list shows which one you&apos;re holding.</p>
            <div className="mt-6">
              <MixedRows items={devices} />
            </div>
          </div>
          <div>
            <h3 className="text-xl">A Marathi catalogue, and campaign pages</h3>
            <p className="mt-2 max-w-[60ch] text-compact text-muted">Marathi joined the catalogues on Android and the website. Campaign landing pages put a short sign-up beside a film carousel, with a gift-card code.</p>
            <div className="mt-6">
              <MixedRows items={[...marathi, ...campaign]} />
            </div>
          </div>
        </div>
      </Section>

      {/* 05 · TV and the stores */}
      <Section id="tv" eyebrow="05 · TV and the stores" title="Apple TV, Roku and the shelf above them." intro="On TV, anything that needs typing moves to a phone: the activation code, a subscription, other plans. Store artwork is made per market.">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,3fr)] lg:gap-10">
          <div className="grid content-start gap-8">
            <figure className="m-0">
              <div className="overflow-hidden rounded-xl ring-1 ring-border">
                <Image src={topShelf.wide.src} alt={topShelf.wide.alt} width={topShelf.wide.width} height={topShelf.wide.height} sizes={WIDE} className="h-auto w-full" />
              </div>
              <figcaption className="mt-2 text-caption text-muted">Apple TV top shelf, wide</figcaption>
            </figure>
            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                { im: topShelf.india, label: "Top shelf, India" },
                { im: topShelf.usa, label: "Top shelf, US" },
              ].map(({ im, label }) => (
                <li key={im.src}>
                  <figure className="m-0">
                    <div className="overflow-hidden rounded-xl ring-1 ring-border">
                      <Image src={im.src} alt={im.alt} width={im.width} height={im.height} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw" className="h-auto w-full" />
                    </div>
                    <figcaption className="mt-2 text-caption text-muted">{label}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
              <figure className="m-0">
                <div className="overflow-hidden rounded-xl bg-white ring-1 ring-border">
                  <Image src={roku.splash.src} alt={roku.splash.alt} width={roku.splash.width} height={roku.splash.height} sizes={WIDE} className="h-auto w-full" />
                </div>
                <figcaption className="mt-2 text-caption text-muted">Roku splash</figcaption>
              </figure>
              <figure className="m-0">
                <div className="flex gap-3">
                  {[roku.user, roku.kid].map((im) => (
                    <Image key={im.src} src={im.src} alt={im.alt} width={im.width} height={im.height} sizes="96px" className="h-20 w-20 rounded-full" />
                  ))}
                </div>
                <figcaption className="mt-2 text-caption text-muted">Roku profile icons, selected</figcaption>
              </figure>
            </div>
            <div>
              <h3 className="text-xl">Outside India and the US</h3>
              <p className="mt-2 max-w-[60ch] text-compact text-muted">A page that says the service isn&apos;t available in your country yet, with ways to follow it, on the website and in the app.</p>
              <ul className="mt-5 grid items-start gap-4 sm:grid-cols-[minmax(0,5fr)_minmax(0,2fr)]">
                <li><Screen screen={{ image: geo.web, label: "Website" }} ratio={0.75} rounded="rounded-xl" sizes={WIDE} /></li>
                <li><Screen screen={{ image: geo.mobile, label: "App" }} ratio={16 / 9} rounded="rounded-[18px]" sizes={PHONE} /></li>
              </ul>
            </div>
          </div>
          <figure className="m-0 lg:sticky lg:top-[calc(var(--topbar-h)+2rem)] lg:self-start">
            <div className="mx-auto max-w-[300px] overflow-hidden rounded-xl ring-1 ring-border">
              <Image src={playStore.src} alt={playStore.alt} width={playStore.width} height={playStore.height} sizes="300px" className="h-auto w-full" />
            </div>
            <figcaption className="mt-2 text-center text-caption text-muted">Play Store banner, US</figcaption>
          </figure>
        </div>
      </Section>

      {/* 06 · System and QA */}
      <Section id="system" tone="tint" eyebrow="06 · System and QA" title="A colour for each catalogue, and about 90 review notes." intro="Brand colours sampled from the file, a 45-degree gradient for every catalogue, and a design review of the iOS build.">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="grid content-start gap-6">
            <div>
              <p className={caseLabel}>Brand</p>
              <div aria-hidden="true" className="mt-3 h-16 rounded-xl" style={{ background: "linear-gradient(90deg,#D1244F,#DA5626)" }} />
              <p className="mt-2 text-caption text-muted">Header gradient, #D1244F to #DA5626</p>
              <ul className="mt-4 grid grid-cols-3 gap-3">
                {brand.map((b) => (
                  <li key={b.hex} className="grid gap-1 text-caption text-muted">
                    <span aria-hidden="true" className="block h-12 rounded-lg ring-1 ring-border" style={{ background: b.hex }} />
                    {b.name}
                    <span className="font-mono text-xs">{b.hex}</span>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="m-0">
              <p className={caseLabel}>Loader</p>
              <div className="mt-3 overflow-hidden rounded-xl bg-white ring-1 ring-border">
                {/* Animated WebP: next/image would serve a still. */}
                <Image src={loader.src} alt={loader.alt} width={loader.width} height={loader.height} unoptimized className="mx-auto h-auto w-full max-w-[320px]" />
              </div>
            </figure>
            <div className="rounded-2xl bg-foreground p-6 text-background">
              <p className="font-mono text-xs uppercase tracking-[0.06em] opacity-70">Design QA · Oct–Nov 2018</p>
              <p className="mt-3 text-title font-medium leading-none tabular-nums">≈ 90</p>
              <p className="mt-3 text-compact">review notes on the iOS build: spacing, type sizes, icons, login, sign-up and OTP, My Account, and the TV player.</p>
            </div>
          </div>
          <div>
            <p className={caseLabel}>Catalogue colours</p>
            <div className="mt-3">
              <Screen screen={{ image: catalogueColours, label: "A gradient per catalogue" }} ratio={16 / 9} rounded="rounded-xl" sizes="(min-width: 1024px) 360px, 100vw" />
            </div>
          </div>
          <div>
            <p className={caseLabel}>Live TV rows</p>
            <div className="mt-3">
              <Screen screen={{ image: tvTrays, label: "One row per channel, now playing first" }} ratio={16 / 9} rounded="rounded-xl" sizes="(min-width: 1024px) 360px, 100vw" />
            </div>
          </div>
        </div>
      </Section>

      {/* 07 · Mehfil: the idea */}
      <NightSection id="mehfil" eyebrow="07 · 2027 concept · Mehfil" title="Moments, not menus. Together, not alone." intro={mehfil.thesis}>
        <h3 className="text-xl text-[#F6F1EA]">Six shifts, each against the 2018 screen it replaces</h3>
        <ol className="mt-8 grid gap-x-8 gap-y-14 @3xl:grid-cols-2 @6xl:grid-cols-3">
          {shifts.map((sh, i) => (
            <li key={sh.to} className="flex min-w-0 flex-col gap-4">
              <div>
                <p className="font-mono text-xs text-[#FF7A1A]">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-2 text-caption text-white/60">
                  <s>{sh.from}</s> <span aria-hidden="true">→</span>
                </p>
                <p className="mt-1 text-lg font-medium">{sh.to}</p>
                <p className="mt-1 text-compact text-white/75">{sh.text}</p>
              </div>
              <div className="grid grid-cols-2 items-start gap-3">
                {[sh.then, sh.now].map((sc) => (
                  <Screen key={sc.image.src} screen={sc} ratio={19.5 / 9} rounded="rounded-[16px]" tone="dark" sizes="(min-width: 1024px) 200px, 45vw" />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </NightSection>

      {/* 08 · Mehfil screens */}
      <NightSection
        id="mehfil-screens"
        eyebrow="08 · Mehfil on phone, TV and web"
        title="The same journey on every screen."
        intro="Open, say who's in the room, start from Today, then Moments, Ask or Live, a title page, watch together, and continue anywhere."
      >
        <ol className="flex flex-wrap items-center gap-2" aria-label="Base workflow">
          {workflow.map((w, i) => (
            <li key={w.n} className="flex items-center gap-2">
              {w.branch ? (
                <span className="flex flex-col gap-1 rounded-2xl p-1 ring-1 ring-white/15 ring-inset">
                  {w.branch.map((b, j) => (
                    <span key={b} className="rounded-full bg-white/8 px-3 py-1 text-caption">
                      <span className="mr-1.5 font-mono text-[11px] text-[#FFB627]">04{"abc"[j]}</span>
                      {b}
                    </span>
                  ))}
                </span>
              ) : (
                <span className={`rounded-full px-3.5 py-2 text-caption ${w.key ? "text-white" : "bg-white/8"}`} style={w.key ? { background: "linear-gradient(90deg,#E0115F,#FF7A1A)" } : undefined}>
                  <span className={`mr-1.5 font-mono text-[11px] ${w.key ? "text-white" : "text-[#FFB627]"}`}>{w.n}</span>
                  {w.label}
                </span>
              )}
              {i < workflow.length - 1 && <span aria-hidden="true" className="text-white/40">›</span>}
            </li>
          ))}
        </ol>

        <ul className="mt-10 grid grid-cols-2 gap-3 @lg:grid-cols-3 @3xl:grid-cols-5">
          {tabs.map((t) => (
            <li key={t.name} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 ring-inset">
              <p className="font-medium">{t.name}</p>
              <p className="mt-1.5 text-caption text-white/70">{t.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-caption text-white/60">Five tabs instead of the 2018 app&apos;s four: Ask, a voice button, sits in the middle.</p>

        <div className="mt-14">
          <Tabs
            label="Mehfil screens"
            tone="dark"
            tabs={[
              {
                id: "phone",
                label: "Phone · 6",
                content: (
                  <ul className="grid grid-cols-2 items-start gap-x-5 gap-y-10 @xl:grid-cols-3 @7xl:grid-cols-6">
                    {conceptScreens.phone.map((sc, i) => (
                      <li key={sc.image.src} className="min-w-0">
                        <Screen screen={sc} ratio={19.5 / 9} rounded="rounded-[18px]" tone="dark" sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 45vw" />
                        <p className="mt-1 text-caption text-white/60">{conceptNotes.phone[i]}</p>
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                id: "tv",
                label: "TV · 5",
                content: (
                  <ul className="grid items-start gap-x-6 gap-y-10 md:grid-cols-2">
                    {conceptScreens.tv.map((sc, i) => (
                      <li key={sc.image.src} className="min-w-0">
                        <Screen screen={sc} ratio={9 / 16} rounded="rounded-xl" tone="dark" sizes="(min-width: 1024px) 560px, 100vw" />
                        <p className="mt-1 text-caption text-white/60">{conceptNotes.tv[i]}</p>
                      </li>
                    ))}
                    <li className="flex min-w-0 flex-col gap-4 rounded-xl bg-white/5 p-6 ring-1 ring-white/10 ring-inset">
                      <p className="text-lg font-medium">Designed for the sofa</p>
                      <ul className="grid gap-3">
                        {sofa.map((p) => (
                          <li key={p.title}>
                            <p className="text-compact font-medium">{p.title}</p>
                            <p className="text-caption text-white/70">{p.text}</p>
                          </li>
                        ))}
                      </ul>
                    </li>
                  </ul>
                ),
              },
              {
                id: "web",
                label: "Web · 4",
                content: (
                  <ul className="grid items-start gap-x-6 gap-y-10 md:grid-cols-2">
                    {conceptScreens.web.map((sc, i) => (
                      <li key={sc.image.src} className="min-w-0">
                        <Screen screen={sc} ratio={10 / 16} rounded="rounded-xl" tone="dark" sizes="(min-width: 1024px) 560px, 100vw" />
                        <p className="mt-1 text-caption text-white/60">{conceptNotes.web[i]}</p>
                      </li>
                    ))}
                  </ul>
                ),
              },
            ]}
          />
        </div>
        <p className="mt-10 max-w-[62ch] text-compact text-white/75">
          The 2018 TV app already sent typing to the phone: an activation code, a link to subscribe. Mehfil takes that further: the phone is the remote, the
          microphone and the way into a shared room.
        </p>
      </NightSection>

      {/* 09 · Mehfil system */}
      <NightSection id="mehfil-system" eyebrow="09 · Mehfil system" title="Warm like a lamp-lit room, one type family for three scripts.">
        <div className="grid gap-12 @4xl:grid-cols-2 @4xl:gap-14">
          <div>
            <h3 className="text-xl text-[#F6F1EA]">Colour</h3>
            <p className="mt-2 text-compact text-white/70">Dark by default. The Ember gradient is kept for the primary action, the mark and the live moment.</p>
            <ul className="mt-5 grid max-w-[640px] grid-cols-5 items-start gap-3">
              {palette.map((c) => (
                <li key={c.hex} className="grid gap-1 text-caption text-white/70">
                  <span aria-hidden="true" className="block h-12 rounded-lg ring-1 ring-white/15" style={{ background: c.hex }} />
                  <span>{c.name}</span>
                  <span className="font-mono text-[11px]">{c.hex}</span>
                </li>
              ))}
            </ul>
            <div aria-hidden="true" className="mt-5 h-3 rounded-full" style={{ background: "linear-gradient(90deg,#E0115F,#FF7A1A)" }} />
            <p className="mt-2 text-caption text-white/60">Ember gradient, #E0115F to #FF7A1A</p>
          </div>
          <div>
            <h3 className="text-xl text-[#F6F1EA]">Type: Anek</h3>
            <p className="mt-2 text-compact text-white/70">One family across Latin, Devanagari and Gujarati, so a title reads the same in every language the family speaks.</p>
            <ul className="mt-5 grid max-w-[640px] grid-cols-3 gap-3">
              {type.map((t) => (
                <li key={t.src} className="overflow-hidden rounded-xl">
                  <Image src={t.src} alt={t.alt} width={t.width} height={t.height} sizes="(min-width: 1024px) 180px, 30vw" className="h-auto w-full" />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14">
          <h3 className="text-xl text-[#F6F1EA]">The Ember mark</h3>
          <p className="mt-2 max-w-[60ch] text-compact text-white/70">A speech bubble that is also a play button: stories you talk about together.</p>
          <ul className="mt-5 grid max-w-[760px] grid-cols-3 gap-3">
            {marks.map((m) => (
              <li key={m.label}>
                <figure className="m-0">
                  <div className="overflow-hidden rounded-xl">
                    <Image src={m.image.src} alt={m.image.alt} width={m.image.width} height={m.image.height} sizes="(min-width: 1024px) 250px, 30vw" className="h-auto w-full" />
                  </div>
                  <figcaption className="mt-2 text-caption text-white/60">{m.label}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </NightSection>

      {/* Limits */}
      <Section id="limits" eyebrow="What this is, and isn't" title="Design files and a concept, labelled as such.">
        <BulletList items={limits} />
        <p className="mt-10 text-compact text-muted">
          Related:{" "}
          <Link href="/portfolio" className="text-foreground underline decoration-border-strong underline-offset-4 hover:text-accent">
            ShemarooMe in the design gallery
          </Link>{" "}
          ·{" "}
          <Link href="/work/ambient-memory" className="text-foreground underline decoration-border-strong underline-offset-4 hover:text-accent">
            Ambient Memory, another concept carried to every screen
          </Link>
        </p>
      </Section>

      <CaseCta title="Designing for a family, many languages or the TV?" />
    </article>
  );
}
