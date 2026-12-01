"use client";

/** Routes that run a full-screen app (the Hosamane agent) instead of a portfolio page. */
export const isAppPath = (pathname: string | null) => !!pathname && (pathname === "/hosamane" || pathname.startsWith("/hosamane/"));
