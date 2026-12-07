"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  BriefcaseBusiness,
  Download,
  FileText,
  FlaskConical,
  House,
  Images,
  Mail,
  PanelLeftClose,
  PanelLeftOpen,
  PenLine,
  Store,
  TestTubes,
  UserRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { HEADLINE, RESUME_HREF } from "@/lib/site";
import { NAV_LABEL, START_HERE, isMoreWork } from "@/lib/work/start-here";
import type { PageSection } from "@/lib/agent/script";
import { readSections } from "@/components/shell/toc";

const MAIN: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Home", icon: House },
  { href: "/work", label: "Work", icon: BriefcaseBusiness },
  { href: "/process", label: "Process", icon: Workflow },
  { href: "/blog", label: "Writing", icon: PenLine },
  { href: "/about", label: "About", icon: UserRound },
  { href: "/resume", label: "Résumé", icon: FileText },
  { href: "/contact", label: "Contact", icon: Mail },
];

// Side projects and labs: reachable from here and the footer, kept below the main destinations.
const MORE: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/portfolio", label: "Design gallery", icon: Images },
  { href: "/craft", label: "Craft labs", icon: FlaskConical },
  { href: "/research/forma", label: "Forma research", icon: BookOpen },
  { href: "/research/lokul", label: "Lokul research", icon: Store },
  { href: "/experiments", label: "Experiments", icon: TestTubes },
];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

const itemClass = (active: boolean) =>
  `flex min-h-9 items-center gap-3 rounded-lg px-[10px] text-compact transition-colors ${
    active ? "bg-surface font-medium text-foreground" : "text-muted hover:bg-surface hover:text-foreground"
  }`;

const groupLabel = "sb-wide px-[10px] pb-1.5 font-mono text-xs uppercase tracking-[0.06em] text-muted";

/** The page's sections, and which one is being read. Re-read after each navigation. */
function useOutline(pathname: string) {
  const [sections, setSections] = useState<PageSection[]>([]);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    // After the new page has rendered (and its entrance has started).
    const t = setTimeout(() => setSections(readSections()), 350);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (sections.length < 3) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  return { sections: sections.length >= 3 ? sections : [], active };
}

/**
 * Every case study under Work in reading order (the order the top bar's ‹ n / N › steps through): the ones with
 * screens first, then the text-led ones folded under "More work", open when the page being read is one of them.
 */
function WorkList({ pathname, order, onNavigate }: { pathname: string; order: string[]; onNavigate?: () => void }) {
  const first = new Map(START_HERE.map((c) => [c.slug, c.label]));
  const slugs = order.map((h) => h.replace(/^\/work\//, ""));
  const name = (slug: string) => first.get(slug) ?? NAV_LABEL[slug] ?? slug.replace(/-/g, " ");
  const featured = slugs.filter((s) => !isMoreWork(s));
  const more = slugs.filter((s) => isMoreWork(s));
  const inMore = more.some((s) => pathname === `/work/${s}`);

  const item = (slug: string) => {
    const cur = pathname === `/work/${slug}`;
    return (
      <li key={slug}>
        <Link
          href={`/work/${slug}`}
          onClick={onNavigate}
          data-work
          aria-current={cur ? "page" : undefined}
          className={`flex min-h-8 items-center rounded-md px-2 text-caption transition-colors ${cur ? "bg-surface text-foreground" : "text-muted hover:text-foreground"}`}
        >
          <span className="truncate">{name(slug)}</span>
        </Link>
      </li>
    );
  };

  return (
    <ul aria-label="Case studies" className="sb-wide mb-2 mt-1 ml-[18px] grid border-l border-border pl-3">
      {featured.map(item)}
      {more.length > 0 && (
        <li>
          {/* Remounts when the reader moves into or out of the group, so it opens on a "More work" page. */}
          <details key={inMore ? "open" : "closed"} open={inMore} className="group">
            <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-2 rounded-md px-2 text-caption text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
              <span>More work</span>
              <span className="flex items-center gap-1 font-mono text-[11px]">
                {more.length}
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3 w-3 transition-transform group-open:rotate-90" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </span>
            </summary>
            <ul aria-label="More work" className="grid">
              {more.map(item)}
            </ul>
          </details>
        </li>
      )}
    </ul>
  );
}

export default function Sidebar({
  pathname,
  order,
  variant,
  collapsed = false,
  onToggle,
  onNavigate,
}: {
  pathname: string;
  /** Case-study hrefs in reading order, the same list the top bar's ‹ n / N › steps through. */
  order: string[];
  /** "column": the desktop menu (can collapse to icons). "drawer": the phone menu, always expanded. */
  variant: "column" | "drawer";
  collapsed?: boolean;
  onToggle?: () => void;
  onNavigate?: () => void;
}) {
  const { sections, active } = useOutline(pathname);
  const navRef = useRef<HTMLElement>(null);

  // The Work list is long: bring the case study being read into view in the menu (the menu only, never the page).
  useEffect(() => {
    const nav = navRef.current;
    const cur = nav?.querySelector<HTMLElement>("[data-work][aria-current='page']");
    if (!nav || !cur) return;
    const top = cur.offsetTop - nav.offsetTop;
    if (top < nav.scrollTop || top + cur.offsetHeight > nav.scrollTop + nav.clientHeight) nav.scrollTop = Math.max(0, top - nav.clientHeight / 3);
  }, [pathname]);
  // Icon-only links still need a visible name on hover: the label is kept for screen readers by .sb-label.
  const tip = (label: string) => (collapsed ? label : undefined);

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Identity */}
      <Link
        href="/"
        onClick={onNavigate}
        title={tip("Vivekanand Choudhari")}
        className="flex h-[var(--topbar-h)] shrink-0 items-center gap-2.5 border-b border-border px-[14px]"
      >
        <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface font-mono text-[11px] text-muted ring-1 ring-border-strong ring-inset">
          VC
        </span>
        <span className="sb-label min-w-0 leading-tight">
          <b className="block truncate text-sm font-medium tracking-[-0.01em]">Vivekanand Choudhari</b>
          <span className="block truncate text-caption text-muted">{HEADLINE.split(" · ")[0]}</span>
        </span>
      </Link>

      <nav ref={navRef} aria-label="Main" data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
        <ul className="grid gap-0.5">
          {MAIN.map(({ href, label, icon: Icon }) => {
            const on = isActive(pathname, href);
            return (
              <li key={href}>
                <Link href={href} onClick={onNavigate} aria-current={on ? "page" : undefined} title={tip(label)} className={itemClass(on)}>
                  <Icon aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <span className="sb-label">{label}</span>
                </Link>
                {href === "/work" && <WorkList pathname={pathname} order={order} onNavigate={onNavigate} />}
              </li>
            );
          })}
        </ul>

        {sections.length > 0 && (
          <div className="sb-wide mt-6">
            <p className={groupLabel}>On this page</p>
            <ul className="grid border-l border-border">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={onNavigate}
                    aria-current={active === s.id ? "location" : undefined}
                    className={`-ml-px flex min-h-8 items-center border-l pl-3 pr-2 text-caption transition-colors ${
                      active === s.id ? "border-accent text-foreground" : "border-transparent text-muted hover:text-foreground"
                    }`}
                  >
                    <span className="truncate">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6">
          <p className={groupLabel}>More</p>
          <ul className="grid gap-0.5">
            {MORE.map(({ href, label, icon: Icon }) => {
              const on = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link href={href} onClick={onNavigate} aria-current={on ? "page" : undefined} title={tip(label)} className={itemClass(on)}>
                    <Icon aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                    <span className="sb-label">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Pinned: availability and the collapse control, on one line (the résumé is in the top bar). */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-border px-3 py-2.5">
        <p className="sb-wide flex min-w-0 items-center gap-2 px-[10px] text-caption text-muted">
          <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 rounded-full bg-accent" />
          <span className="leading-snug">Open to Head of Design roles</span>
        </p>
        {variant === "column" && onToggle && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Expand menu" : "Collapse menu"}
            title={collapsed ? "Expand menu" : "Collapse menu"}
            className="grid h-9 w-10 shrink-0 place-items-center rounded-lg text-muted hover:bg-surface hover:text-foreground"
          >
            {collapsed ? (
              <PanelLeftOpen aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <PanelLeftClose aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        )}
        {variant === "drawer" && (
          <a href={RESUME_HREF} download="Vivekanand-Choudhari-Resume.pdf" className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-caption text-muted ring-1 ring-border ring-inset">
            <Download aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
            Résumé
          </a>
        )}
      </div>
    </div>
  );
}
