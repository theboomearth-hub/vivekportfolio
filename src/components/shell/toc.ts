"use client";

import { useSyncExternalStore } from "react";
import type { PageSection } from "@/lib/agent/script";

/**
 * The current page's sections, read from the DOM: every `section[id]` in the main column, labelled by its
 * `data-toc` attribute (case-study eyebrows), its aria-label or its first heading.
 */
export function readSections(): PageSection[] {
  const main = document.getElementById("main-content");
  if (!main) return [];
  return [...main.querySelectorAll<HTMLElement>("section[id]")]
    .map((sec) => {
      const raw = sec.dataset.toc || sec.getAttribute("aria-label") || sec.querySelector("h2, h3")?.textContent || "";
      const label = raw.replace(/\s+/g, " ").trim();
      return { id: sec.id, label: label.length > 48 ? `${label.slice(0, 46).trimEnd()}…` : label };
    })
    // A page can repeat an id; keep the first, so the list (and its keys) stay unique.
    .filter((s, i, all) => s.label && all.findIndex((t) => t.id === s.id) === i);
}

const PREF_EVENT = "shell-pref";

/** A saved layout preference (localStorage) as React state; null on the server and when unset. */
export function useStoredPref(key: string) {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("storage", onChange);
      window.addEventListener(PREF_EVENT, onChange);
      return () => {
        window.removeEventListener("storage", onChange);
        window.removeEventListener(PREF_EVENT, onChange);
      };
    },
    () => {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null,
  );
}

/** Save (or clear, with null) a layout preference and tell every useStoredPref reader. */
export function setStoredPref(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Storage blocked (private mode): the choice lasts for this page view only.
  }
  window.dispatchEvent(new Event(PREF_EVENT));
}

/** A media query as React state, safe for server rendering (the server snapshot is `fallback`). */
export function useMedia(query: string, fallback = false) {
  return useSyncExternalStore(
    (onChange) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", onChange);
      return () => m.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}
