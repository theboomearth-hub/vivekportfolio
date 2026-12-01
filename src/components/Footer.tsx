"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BriefcaseBusiness, Check, Copy, FileText, House, Mail } from "lucide-react";
import { Spark, useAgent } from "@/components/agent/Agent";
import { CONTACT_EMAIL, RESUME_HREF } from "@/lib/site";

const elsewhere = [
  { href: "https://www.linkedin.com/in/vivekanand-choudhari-817829118/", label: "LinkedIn" },
  { href: "https://dribbble.com/VivekanandChoudhari", label: "Dribbble" },
  { href: "https://github.com/vivekanandchoudhari", label: "GitHub" },
];

const linkClass = "inline-flex min-h-8 items-center text-muted transition-colors hover:text-foreground";

/**
 * The shell's footer, pinned to the bottom of the main column (.shell-footer in globals.css).
 * Desktop: one slim bar, with the email one click from anywhere. Phones and tablets: a tab bar, so the five
 * destinations a visitor needs are always visible (hidden menus are found less often than visible ones).
 */
export default function Footer() {
  return (
    <footer className="shell-footer border-t border-border bg-background/95 backdrop-blur">
      <DesktopBar />
      <TabBar />
    </footer>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <span className="inline-flex items-center gap-1">
      <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline decoration-border-strong underline-offset-4 hover:text-accent">
        {CONTACT_EMAIL}
      </a>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          } catch {
            // Clipboard blocked: the address is right there to select.
          }
        }}
        aria-label={copied ? "Email address copied" : "Copy email address"}
        title={copied ? "Copied" : "Copy"}
        className="grid h-8 w-8 place-items-center rounded-md text-muted hover:bg-surface hover:text-foreground"
      >
        {copied ? <Check aria-hidden="true" className="h-3.5 w-3.5 text-accent" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </span>
  );
}

function DesktopBar() {
  return (
    <div className="shell-footer-inner container-premium hidden h-full items-center justify-between gap-4 text-caption lg:flex">
      <p className="flex min-w-0 items-center gap-3 text-muted">
        <span className="whitespace-nowrap">© {new Date().getFullYear()} Vivekanand Choudhari</span>
        <span aria-hidden="true" className="h-3 w-px bg-border-strong" />
        <CopyEmail />
      </p>
      <nav aria-label="Elsewhere" className="shrink-0">
        <ul className="flex items-center gap-x-5">
          {elsewhere.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {l.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li>
            <a href="/llms.txt" className={linkClass} title="Agent-ready: a plain-text map of this site for AI assistants">
              llms.txt
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

function TabBar() {
  const pathname = usePathname() ?? "/";
  const { openAgent, open } = useAgent();
  const tab = "flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] leading-none transition-colors";
  const on = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const cls = (active: boolean) => `${tab} ${active ? "text-foreground" : "text-muted hover:text-foreground"}`;
  return (
    <nav aria-label="Quick links" className="h-full lg:hidden">
      <ul className="mx-auto flex h-full max-w-[560px] items-stretch px-2">
        <li className="flex flex-1">
          <Link href="/" aria-current={on("/") ? "page" : undefined} className={cls(on("/"))}>
            <House aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            Home
          </Link>
        </li>
        <li className="flex flex-1">
          <Link href="/work" aria-current={on("/work") ? "page" : undefined} className={cls(on("/work"))}>
            <BriefcaseBusiness aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            Work
          </Link>
        </li>
        <li className="flex flex-1">
          <button type="button" onClick={openAgent} aria-expanded={open} aria-controls="agent-panel" className={cls(open)}>
            <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-foreground text-background">
              <Spark className="h-3.5 w-3.5" />
            </span>
            Ask
          </button>
        </li>
        <li className="flex flex-1">
          <a href={RESUME_HREF} download="Vivekanand-Choudhari-Resume.pdf" className={cls(false)}>
            <FileText aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            Résumé
          </a>
        </li>
        <li className="flex flex-1">
          <Link href="/contact" aria-current={on("/contact") ? "page" : undefined} className={cls(on("/contact"))}>
            <Mail aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
