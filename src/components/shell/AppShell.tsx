"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Download, Menu, X } from "lucide-react";
import { AgentDock, AgentProvider } from "@/components/agent/Agent";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import ScrollProgress from "@/components/ScrollProgress";
import { isAppPath } from "@/components/SiteChrome";
import Sidebar from "@/components/shell/Sidebar";
import { setStoredPref, useMedia, useStoredPref } from "@/components/shell/toc";
import type { PageContext } from "@/lib/agent/script";
import { RESUME_HREF } from "@/lib/site";

/**
 * The app shell: a menu on the left, the page in the middle (top bar, content, footer) and the site agent on the
 * right. Layout and breakpoints live in globals.css (APP SHELL); this component holds the state and the markup.
 * Full-screen app routes (/hosamane) render bare.
 */
export default function AppShell({ children, pages, order }: { children: ReactNode; pages: PageContext[]; order: string[] }) {
  const pathname = usePathname();
  if (isAppPath(pathname)) {
    return (
      <main id="main-content" className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
    );
  }
  return (
    <AgentProvider pages={pages}>
      <Shell pages={pages} order={order}>
        {children}
      </Shell>
    </AgentProvider>
  );
}

/** "auto" follows the screen (open from 1280px, icons below); "open" / "rail" are the visitor's choice. */
type Menu = "auto" | "open" | "rail";
/** Below 1280px the menu can only be opened over the page for a moment; it's not remembered. */
type Overlay = "closed" | "open";
const RAIL_KEY = "menu-rail";

function Shell({ children, pages, order }: { children: ReactNode; pages: PageContext[]; order: string[] }) {
  const pathname = usePathname() ?? "/";
  const roomy = useMedia("(min-width: 1280px)", true);
  const [overlay, setOverlay] = useState<Overlay>("closed");
  const [drawer, setDrawer] = useState(false);
  const drawerButton = useRef<HTMLButtonElement>(null);
  // A visitor who collapsed the menu keeps it collapsed (saved, and read like any external store).
  const railSaved = useStoredPref(RAIL_KEY) === "1";
  const menu: Menu = overlay === "open" ? "open" : railSaved ? "rail" : "auto";

  useEffect(() => {
    const html = document.documentElement;
    if (menu === "auto") html.removeAttribute("data-sb");
    else html.setAttribute("data-sb", menu);
  }, [menu]);

  const collapsed = roomy ? menu === "rail" : menu !== "open";
  // Between 1024 and 1279px an opened menu lies over the page; it closes on navigation, Escape or a click outside.
  const overlayMenu = !roomy && overlay === "open";

  const toggleMenu = useCallback(() => {
    if (roomy) setStoredPref(RAIL_KEY, railSaved ? null : "1");
    else setOverlay((o) => (o === "open" ? "closed" : "open"));
  }, [railSaved, roomy]);

  // Close the drawer and the overlay menu when the route changes (state adjusted during render, React's pattern).
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setDrawer(false);
    if (overlayMenu) setOverlay("closed");
  }

  useEffect(() => {
    if (!drawer && !overlayMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (drawer) {
        setDrawer(false);
        drawerButton.current?.focus();
      } else setOverlay("closed");
    };
    document.addEventListener("keydown", onKey);
    if (!drawer) return () => document.removeEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [drawer, overlayMenu]);

  return (
    <div className="shell">
      <aside className="shell-side" aria-label="Site menu">
        <div className="shell-menu">
          <Sidebar pathname={pathname} order={order} variant="column" collapsed={collapsed} onToggle={toggleMenu} />
        </div>
        {overlayMenu && (
          <button type="button" aria-label="Close menu" tabIndex={-1} onClick={() => setOverlay("closed")} className="fixed inset-0 left-[var(--sb-open)] z-[-1] cursor-default" />
        )}
      </aside>

      <div className="shell-main">
        <ScrollProgress />
        <TopBar pathname={pathname} pages={pages} order={order} onMenu={() => setDrawer(true)} menuButton={drawerButton} drawerOpen={drawer} />
        {/* relative + clip: wide or absolutely positioned page content stays inside the main column, as the old page wrapper did. */}
        <main id="main-content" className="relative flex-1 overflow-x-clip">
          <PageTransition>{children}</PageTransition>
          <NextCase pathname={pathname} pages={pages} order={order} />
        </main>
        <Footer />
        <BackToTop />
      </div>

      <div className="shell-agent">
        <AgentDock />
      </div>

      {drawer && (
        <div id="site-drawer" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[90] lg:hidden">
          <button type="button" aria-label="Close menu" onClick={() => setDrawer(false)} className="absolute inset-0 bg-foreground/25" />
          <div className="absolute inset-y-0 left-0 flex w-[min(320px,86vw)] flex-col bg-background shadow-[0_30px_80px_-24px_rgb(15_15_16/0.35)]">
            <button
              type="button"
              autoFocus
              onClick={() => {
                setDrawer(false);
                drawerButton.current?.focus();
              }}
              aria-label="Close menu"
              className="absolute top-2 right-2 z-10 grid h-10 w-10 place-items-center rounded-lg text-muted hover:bg-surface hover:text-foreground"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
            <Sidebar pathname={pathname} order={order} variant="drawer" onNavigate={() => setDrawer(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Top bar ─────────────────────────────────────────────────────── */

const SECTION: Record<string, { label: string; href: string }> = {
  work: { label: "Work", href: "/work" },
  blog: { label: "Writing", href: "/blog" },
  research: { label: "Research", href: "/research/forma" },
};

function crumbs(pathname: string, pages: PageContext[]) {
  if (pathname === "/") return [{ label: "Home", href: "/" }];
  const label = (href: string) => pages.find((p) => p.href === href)?.label;
  const [first] = pathname.split("/").filter(Boolean);
  const own = label(pathname) ?? first.charAt(0).toUpperCase() + first.slice(1);
  const section = SECTION[first];
  return section && section.href !== pathname ? [section, { label: own, href: pathname }] : [{ label: own, href: pathname }];
}

function TopBar({
  pathname,
  pages,
  order,
  onMenu,
  menuButton,
  drawerOpen,
}: {
  pathname: string;
  pages: PageContext[];
  order: string[];
  onMenu: () => void;
  menuButton: React.RefObject<HTMLButtonElement | null>;
  drawerOpen: boolean;
}) {
  const near = neighbours(pathname, order, pages);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const trail = crumbs(pathname, pages);

  return (
    <header
      className={`shell-topbar border-b transition-[border-color,background-color] duration-300 ${
        scrolled ? "border-border bg-background/95 backdrop-blur" : "border-transparent bg-background"
      }`}
    >
      <div className="container-premium flex h-full items-center justify-between gap-4">
        {/* Phones and tablets: menu + name */}
        <div className="flex min-w-0 items-center gap-1 lg:hidden">
          <button
            ref={menuButton}
            type="button"
            onClick={onMenu}
            aria-expanded={drawerOpen}
            aria-controls="site-drawer"
            aria-label="Open menu"
            className="-ml-2 grid h-11 w-11 place-items-center rounded-lg text-foreground hover:bg-surface"
          >
            <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <Link href="/" className="truncate py-2.5 text-compact font-medium tracking-[-0.01em]">
            Vivekanand Choudhari
          </Link>
        </div>

        {/* Desktop: where you are */}
        <nav aria-label="Breadcrumb" className="hidden min-w-0 lg:block">
          <ol className="flex min-w-0 items-center gap-1.5 text-compact">
            {trail.map((c, i) => {
              const last = i === trail.length - 1;
              return (
                <li key={c.href} className="flex min-w-0 items-center gap-1.5">
                  {i > 0 && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-muted" />}
                  {last ? (
                    <span aria-current="page" className="truncate font-medium text-foreground">
                      {c.label}
                    </span>
                  ) : (
                    <Link href={c.href} className="shrink-0 text-muted hover:text-foreground">
                      {c.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Case studies: step through them in reading order without going back to the list. */}
        {near && (
          <div className="hidden shrink-0 items-center gap-1 text-caption text-muted xl:flex">
            <Link href={near.prev.href} title={`Previous: ${near.prev.label}`} aria-label={`Previous case study: ${near.prev.label}`} className="grid h-8 w-8 place-items-center rounded-lg hover:bg-surface hover:text-foreground">
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </Link>
            <span className="tabular-nums">
              {near.index + 1} / {order.length}
            </span>
            <Link href={near.next.href} title={`Next: ${near.next.label}`} aria-label={`Next case study: ${near.next.label}`} className="grid h-8 w-8 place-items-center rounded-lg hover:bg-surface hover:text-foreground">
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        )}

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a
            href={RESUME_HREF}
            download="Vivekanand-Choudhari-Resume.pdf"
            className="hidden min-h-9 items-center gap-2 rounded-lg px-3 text-compact text-muted ring-1 ring-border ring-inset transition-colors hover:text-foreground sm:inline-flex"
          >
            <Download aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
            Résumé
          </a>
          <Link
            href="/contact"
            className="hidden min-h-9 items-center rounded-lg bg-foreground px-3.5 text-compact font-medium text-background transition-colors hover:bg-accent sm:inline-flex"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </header>
  );
}

/* ── Reading order ───────────────────────────────────────────────── */

function neighbours(pathname: string, order: string[], pages: PageContext[]) {
  const index = order.indexOf(pathname);
  if (index < 0 || order.length < 2) return null;
  const at = (i: number) => {
    const href = order[(i + order.length) % order.length];
    return pages.find((p) => p.href === href) ?? { href, label: href.split("/").pop() ?? href };
  };
  return { index, prev: at(index - 1), next: at(index + 1) };
}

/** The end of every case study: the next one in reading order, one click away, with its cover when it has one. */
function NextCase({ pathname, pages, order }: { pathname: string; pages: PageContext[]; order: string[] }) {
  const near = neighbours(pathname, order, pages);
  if (!near) return null;
  const { next, prev, index } = near;
  return (
    <nav aria-label="More case studies" className="border-t border-border bg-surface py-14 md:py-16">
      <div className="container-premium">
        <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted">
          Next case study · {((index + 1) % order.length) + 1} of {order.length}
        </p>
        <Link href={next.href} className="group mt-5 grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-10">
          <div className="min-w-0">
            <p className="text-title font-medium leading-tight tracking-[-0.02em] transition-colors group-hover:text-accent">{next.label}</p>
            {next.summary && <p className="mt-3 line-clamp-2 max-w-[52ch] text-muted">{next.summary}</p>}
            <span className="mt-5 inline-flex items-center gap-2 font-medium underline decoration-foreground underline-offset-[6px] group-hover:text-accent group-hover:decoration-accent">
              Read it
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-[3px]" />
            </span>
          </div>
          {"image" in next && next.image && (
            <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-background ring-1 ring-border">
              <Image src={next.image} alt="" fill sizes="(min-width: 768px) 560px, 92vw" className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]" />
            </span>
          )}
        </Link>
        <Link href={prev.href} className="mt-8 inline-flex min-h-9 items-center gap-2 text-compact text-muted hover:text-foreground">
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          Previous: {prev.label}
        </Link>
      </div>
    </nav>
  );
}
