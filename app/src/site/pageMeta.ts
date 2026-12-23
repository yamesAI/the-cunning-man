// Per-route <title> and meta description (QC-SITE-001 M-3, M-4, m-1). One table
// for the pages, RouteHead (og/twitter tags) and the build-time pre-render.

import { PRESS } from "./press";
import { LIBRARY_DESCRIPTION, LIBRARY_PATH, bookFromPath, bookPageDescription } from "./library";
import { DIGNITIES_DESCRIPTION, DIGNITIES_PATH, DIGNITIES_TITLE, planetFromPath, planetPageDescription } from "./dignities";
import { CHARTS_DESCRIPTION, CHARTS_PATH, figureFromPath, figurePageDescription } from "./charts";
import { ARTICLES_DESCRIPTION, ARTICLES_PATH, articleFromPath } from "./articles";
import { VEDIC_DESCRIPTION, VEDIC_PATH, VEDIC_TITLE, grahaFromPath, grahaPageDescription, grahaPageName } from "./vedic";
import {
  ABOUT_DESCRIPTION, ABOUT_PATH, ABOUT_TITLE, CONTACT_DESCRIPTION, CONTACT_PATH, CONTACT_TITLE,
  NOT_FOUND_DESCRIPTION, NOT_FOUND_TITLE, PRICING_DESCRIPTION, PRICING_PATH, PRICING_TITLE,
  PRIVACY_DESCRIPTION, PRIVACY_PATH, PRIVACY_TITLE,
} from "./info";

export interface PageMeta {
  title: string;
  description: string;
}

export const STATIC_META = {
  "/": {
    title: "The Cunning Man — Free Astrology, Magic & Rune Tools",
    description: "Free cunning-man arts online: a live Renaissance astrological clock, synastry meter, launch elections, chaos sigils and rune casts.",
  },
  "/clock": {
    title: "Planetary Hours Calculator — Live Astrological Clock",
    description: "Free planetary hours calculator: today's planetary day, hour ruler and a live Renaissance astrological clock for your location.",
  },
  "/void-of-course-moon": {
    title: "Void of Course Moon Today — Live Status & 2027 Calendar",
    description: "Is the Moon void of course right now? Live traditional Void-of-Course Moon checker (Lilly's rule), 14-day local schedule, and free 30-day .ics calendar download.",
  },
  "/horary": {
    title: "Free Horary Astrology Calculator — Lilly Chart & Strictures",
    description: "Free horary astrology calculator: cast a live Regiomontanus chart for your question, check William Lilly's Strictures Before Judgement, and identify house significators.",
  },
  "/profections": {
    title: "Annual Profections Calculator — Free Hellenistic Time Lord",
    description: "Free annual profections calculator: find your active profected house, Lord of the Year (Time Lord), live transits, and complete 12-year Hellenistic timeline.",
  },
  "/sky": {
    title: "Session Sky — Traditional Astrology Window & Hours",
    description: "Traditional sky for a time window you choose: essential dignities, planetary hours and the Moon, computed in your browser. For entertainment and study.",
  },
  "/natal": {
    title: "Natal Chart & Live Transits — The Cunning Man",
    description: "Cast your natal chart by the old art and watch the living sky aspect it: exact transits, applying and separating, read by the tradition's rules.",
  },
  "/synastry": {
    title: "Synastry Chart Calculator — Free Compatibility Reading",
    description: "Free synastry chart calculator: compare two birth charts by the old rules — aspects, dignities and a straight compatibility verdict.",
  },
  "/launches": {
    title: "Electional Astrology Calculator — Best Day to Start a Business",
    description: "Free electional astrology calculator: scan ahead for the best day and hour to start a business, launch, or sign — judged by traditional Moon and dignity rules.",
  },
  "/sigil": {
    title: "Sigil Generator — Free Chaos Magic Sigil Engine",
    description: "Free online sigil generator: turn an intention into a chaos magic sigil, then charge it in the right planetary hour.",
  },
  "/runes": {
    title: "Rune Casting Online — Free Elder Futhark Cast",
    description: "Cast the Elder Futhark runes online, free: one, three and nine-rune casts with the old meanings. No account needed.",
  },
  "/spells/love": {
    title: "Free Love Spell Timing — Venus Hours, Runes & Sigils",
    description: "A traditional love working timed by the hour of Venus: candle, rune, and chaos sigil method, with the next fit Venus hours computed live for your place.",
  },
  "/spells/money": {
    title: "Free Money Spell Timing — Jupiter Hours, Runes & Sigils",
    description: "A traditional prosperity working timed by the hour of Jupiter: candle, rune, and chaos sigil method, with the next fit Jupiter hours for your place.",
  },
  "/press": {
    title: "Press Releases — The Cunning Man",
    description: "Press releases from The Cunning Man: free Renaissance astrology, chaos magic and rune tools — launch news, new instruments and readings of the sky.",
  },
  [LIBRARY_PATH]: { title: "Traditional Astrology Library — Classical Books & Scans", description: LIBRARY_DESCRIPTION },
  [DIGNITIES_PATH]: { title: DIGNITIES_TITLE, description: DIGNITIES_DESCRIPTION },
  [CHARTS_PATH]: { title: "Celebrity Natal Charts — Lilly's Essential Dignities", description: CHARTS_DESCRIPTION },
  [ARTICLES_PATH]: { title: "Traditional Astrology & Occult Studies — Articles", description: ARTICLES_DESCRIPTION },
  [VEDIC_PATH]: { title: VEDIC_TITLE, description: VEDIC_DESCRIPTION },
  "/vedic/houses": {
    title: "How to Strengthen a House in Vedic Astrology (House Lords)",
    description: "To strengthen a house in Vedic astrology, strengthen its lord: worked examples for every house and the full table of house lords for all 12 Ascendants.",
  },
  "/vedic/navagraha": {
    title: "Navagraha Mantra — All Nine Planet Mantras in Order",
    description: "The Navagraha mantra set: all nine graha mantras with beej forms, how many times to chant, and the Navagraha puja list — Sun to Ketu.",
  },
  "/vedic/sade-sati": {
    title: "Sade Sati Remedies — Saturn's Seven and a Half Years",
    description: "Classical Sade Sati remedies: what it is, how long it lasts, why it is not always bad, and the Shani mantra, dana, fasting and Hanuman remedies.",
  },
  [ABOUT_PATH]: { title: ABOUT_TITLE, description: ABOUT_DESCRIPTION },
  [CONTACT_PATH]: { title: CONTACT_TITLE, description: CONTACT_DESCRIPTION },
  [PRIVACY_PATH]: { title: PRIVACY_TITLE, description: PRIVACY_DESCRIPTION },
  [PRICING_PATH]: { title: PRICING_TITLE, description: PRICING_DESCRIPTION },
} satisfies Record<string, PageMeta>;

export const NOT_FOUND_META: PageMeta = { title: NOT_FOUND_TITLE, description: NOT_FOUND_DESCRIPTION };

/**
 * Title and description for a pathname, matching what the page renders:
 * known pages get their own; unknown paths and section misses get the
 * not-found pair (HUB-FIX-002 MN-1).
 */
export function pageMeta(pathname: string): PageMeta {
  const p = pathname.replace(/\/+$/, "") || "/";
  const key = p.toLowerCase() as keyof typeof STATIC_META;
  if (STATIC_META[key]) return STATIC_META[key];
  const press = /^\/press\/([^/]+)$/.exec(p);
  if (press) {
    const item = PRESS.find((x) => x.slug === press[1]);
    return item ? { title: item.metaTitle ?? `${item.title} — The Cunning Man`, description: item.metaDescription ?? item.excerpt } : NOT_FOUND_META;
  }
  if (/^\/charts\//i.test(p)) {
    const f = figureFromPath(p);
    return f ? { title: `${f.name} Natal Chart — Lilly's Dignities Study`, description: figurePageDescription(f) } : NOT_FOUND_META;
  }
  if (/^\/articles\//i.test(p)) {
    const a = articleFromPath(p);
    return a ? { title: `${a.title} — The Cunning Man`, description: a.summary } : NOT_FOUND_META;
  }
  if (/^\/vedic\//i.test(p)) {
    const g = grahaFromPath(p);
    return g ? { title: grahaPageName(g), description: grahaPageDescription(g) } : NOT_FOUND_META;
  }
  if (/^\/dignities\//i.test(p)) {
    const c = planetFromPath(p);
    return c ? { title: `${c.name} Essential Dignities & Significations (Lilly 1647)`, description: planetPageDescription(c) } : NOT_FOUND_META;
  }
  if (/^\/library\//i.test(p)) {
    const b = bookFromPath(p);
    if (!b) return NOT_FOUND_META;
    const base = `${b.title} (${b.year})`;
    const title = base.length > 36 ? `${base} — Study` : `${base} — Traditional Astrology Study`;
    return { title, description: bookPageDescription(b) };
  }
  return NOT_FOUND_META;
}
