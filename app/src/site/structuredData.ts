// Route structured data (schema.org JSON-LD) and canonical URLs — SCHEMA-001 §3.
// One place for every route so url, canonical and @type stay in step.
// Rules: no Offer / price / MonetaryAmount anywhere (free tools use
// isAccessibleForFree); press items, including trading-clock, are Article,
// not NewsArticle (owner 2026-11-12 09:05). Unknown paths and slugs get no
// route JSON-LD and no canonical (HUB-FIX-001, QC-SITE-001 M-2). No
// publisher/creator. Visible disclaimers live in the page, not here (schema.org
// has no disclaimer property). The operator Organization (brand name only)
// appears on /about and /contact alone.

import { PRESS } from "./press";
import {
  LIBRARY_BOOKS, LIBRARY_DESCRIPTION, LIBRARY_PATH, LIBRARY_TERMS, LIBRARY_TITLE, TERM_SET_NAME,
  bookFromPath, bookPageDescription, bookPageName, bookPath, type FacetCode, type LibraryBook,
} from "./library";
import {
  DIGNITIES_DESCRIPTION, DIGNITIES_PATH, DIGNITIES_TITLE, DIGNITY_TERMS, LILLY_SOURCE, PLANET_CATALOGS,
  planetFromPath, planetPageDescription, planetPageName, planetPath, signDignities,
} from "./dignities";
import { PLANET_LABEL, SIGN_LABEL } from "../astro/constants";
import { artForPath, contentPath, creditText } from "./art";
import { learnMoreForName } from "./learnMore";
import {
  CHARTS_DESCRIPTION, CHARTS_PATH, CHARTS_PRESS_SLUG, CHARTS_TITLE, CHART_FIGURES,
  figureFromPath, figurePageDescription, figurePageName, figurePath, type ChartFigure,
} from "./charts";
import {
  ARTICLES, ARTICLES_DESCRIPTION, ARTICLES_PATH, ARTICLES_TITLE, articleFromPath, articlePath, type ArticleItem,
} from "./articles";
import {
  ABOUT_DESCRIPTION, ABOUT_PATH, ABOUT_TITLE, CONTACT_DESCRIPTION, CONTACT_PATH, CONTACT_TITLE, OPERATOR_NAME,
  PRICING_DESCRIPTION, PRICING_PATH, PRICING_TITLE,
  PRIVACY_DESCRIPTION, PRIVACY_PATH, PRIVACY_TITLE,
} from "./info";
import {
  GRAHAS, HUB_FAQ, VEDIC_DESCRIPTION, VEDIC_PATH, VEDIC_TITLE, grahaFromPath, grahaPageDescription,
  grahaPageName, grahaPath, type Graha,
} from "./vedic";
import { JSONLD_FAQ_ROUTES, pageFaq } from "./faqs";

export const SITE_ORIGIN = "https://cunning.archaic-yames.uk";
export const SITE_NAME = "The Cunning Man";

type Json = Record<string, unknown>;

const IS_PART_OF: Json = { "@type": "WebSite", name: SITE_NAME, url: `${SITE_ORIGIN}/` };

export function absUrl(path: string): string {
  return path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}

function base(type: string, path: string, name: string, description: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    url: absUrl(path),
    description,
    isPartOf: IS_PART_OF,
    inLanguage: "en",
  };
}

function webApp(path: string, name: string, description: string, featureList?: string[]): Json {
  return {
    ...base("WebApplication", path, name, description),
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Any (web browser)",
    isAccessibleForFree: true,
    ...(featureList ? { featureList } : {}),
  };
}

const MONTHS: Record<string, string> = {
  january: "01", february: "02", march: "03", april: "04", may: "05", june: "06",
  july: "07", august: "08", september: "09", october: "10", november: "11", december: "12",
};

/** "September 1, 2026" -> "2026-09-01"; null if the display date is not in that form. */
export function isoDate(display: string): string | null {
  const m = /^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/.exec(display.trim());
  if (!m) return null;
  const mm = MONTHS[m[1].toLowerCase()];
  const day = Number(m[2]);
  if (!mm || day < 1 || day > 31) return null;
  return `${m[3]}-${mm}-${String(day).padStart(2, "0")}`;
}

export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: "What is The Cunning Man?",
    a: "A free public grimoire of the old village arts: Renaissance astrology, chaos magic, and the Elder Futhark runes, computed live and honest in the browser. No coin asked, no account, no gate.",
  },
  {
    q: "Are the tools really free?",
    a: "All instruments are free of charge. Natal figures stay in your own browser; nothing is sold and no reading is charged for.",
  },
  {
    q: "What tradition does the astrology follow?",
    a: "The art of Lilly and the masters of the shield chart: tropical zodiac, Regiomontanus houses, essential dignities with Egyptian terms, planetary days and hours, and elections for the fit moment.",
  },
  {
    q: "How is traditional astrology different from modern astrology?",
    a: "Traditional astrology works with the seven classical visible planets (Sun through Saturn), traditional sign rulerships, chart sect (day vs. night), and William Lilly's essential dignities rather than modern outer-planet rulerships or psychological sun-sign archetypes.",
  },
  {
    q: "Does The Cunning Man blend Western and Vedic astrology?",
    a: "No. The Renaissance Western instruments (tropical zodiac, Regiomontanus houses) and the Vedic Remedies (Jyotish) section (classical Parashari upayas, whole-sign house lords) are kept in completely separate sections, each citing its own primary texts.",
  },
];

const FAQ: Json[] = HOME_FAQ.map((f) => ({
  "@type": "Question",
  name: f.q,
  acceptedAnswer: {
    "@type": "Answer",
    text: f.a,
  },
}));

// LIB-001 §4: /library is a CollectionPage whose mainEntity is an ItemList of
// metadata-only Books (the works data/tradition.ts already cites) and whose
// hasPart is the facet DefinedTermSet. Not schema.org Library/LibrarySystem;
// no invented types. Books carry author/translator as Person with name only.
const LIBRARY_URL = absUrl(LIBRARY_PATH);
const TERM_SET_REF: Json = { "@type": "DefinedTermSet", name: TERM_SET_NAME, url: `${LIBRARY_URL}#facets` };

function termUrl(code: FacetCode): string {
  return `${LIBRARY_URL}#term-${code}`;
}

function termRef(code: FacetCode): Json {
  const t = LIBRARY_TERMS.find((x) => x.code === code)!;
  return { "@type": "DefinedTerm", name: t.name, termCode: t.code, url: termUrl(t.code) };
}

function libraryBookNode(b: LibraryBook): Json {
  return {
    "@type": "Book",
    "@id": `${LIBRARY_URL}#${b.id}`,
    name: b.title,
    description: b.note,
    url: b.url,
    inLanguage: "en",
    isAccessibleForFree: true,
    keywords: termRef(b.facet),
    author: { "@type": "Person", name: b.author },
    ...(b.translator ? { translator: { "@type": "Person", name: b.translator } } : {}),
    datePublished: String(b.year),
  };
}

function libraryBookPage(b: LibraryBook): Json {
  const path = bookPath(b.id);
  const url = absUrl(path);
  const book = libraryBookNode(b);
  return {
    ...base("WebPage", path, bookPageName(b.title), bookPageDescription(b)),
    isAccessibleForFree: true,
    isBasedOn: book,
    about: book,
    mainEntity: book,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Library", item: LIBRARY_URL },
        { "@type": "ListItem", position: 3, name: b.title, item: url },
      ],
    },
    relatedLink: LIBRARY_BOOKS.filter((x) => x.id !== b.id).map((x) => absUrl(bookPath(x.id))),
  };
}

function libraryPage(): Json {
  return {
    ...base("CollectionPage", LIBRARY_PATH, LIBRARY_TITLE, LIBRARY_DESCRIPTION),
    isAccessibleForFree: true,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: LIBRARY_BOOKS.length,
      itemListElement: LIBRARY_BOOKS.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: libraryBookNode(b),
      })),
    },
    hasPart: {
      ...TERM_SET_REF,
      inLanguage: "en",
      isAccessibleForFree: true,
      isPartOf: IS_PART_OF,
      hasDefinedTerm: LIBRARY_TERMS.map((t) => ({
        "@type": "DefinedTerm",
        name: t.name,
        description: t.definition,
        termCode: t.code,
        url: termUrl(t.code),
        inDefinedTermSet: TERM_SET_REF,
      })),
    },
  };
}

// DIGNITIES-001 §4 (D-4, D-6): /dignities is a WebPage (not WebApplication,
// CollectionPage or Library). hasPart: three DefinedTermSets (planets, signs,
// essential dignities) and one CreativeWork per Lilly planet chapter. Each
// chapter section is about its planet term and mentions Occupation (name +
// description only), DayOfWeek, Country/City (name + description only) and the
// other planet terms it names as friends or enemies. Herbs, beasts, stones,
// sicknesses, angels, colours and the rest stay visible text only.
const DIG_URL = absUrl(DIGNITIES_PATH);
const LILLY_BOOK: Json = {
  "@type": "Book",
  name: LILLY_SOURCE.title,
  author: { "@type": "Person", name: LILLY_SOURCE.author },
  datePublished: String(LILLY_SOURCE.year),
  url: LILLY_SOURCE.url,
};
const DIG_PAGE_REF: Json = { "@type": "WebPage", name: DIGNITIES_TITLE, url: DIG_URL };
const DIG_SETS = {
  planets: { "@type": "DefinedTermSet", name: "Classical planets", url: `${DIG_URL}#planets` },
  signs: { "@type": "DefinedTermSet", name: "Zodiac signs", url: `${DIG_URL}#dignities` },
  dignities: { "@type": "DefinedTermSet", name: "Essential dignities", url: `${DIG_URL}#dignity-terms` },
};

type PlanetCat = (typeof PLANET_CATALOGS)[number];

function planetRef(key: string): Json {
  return {
    "@type": "DefinedTerm",
    "@id": `${DIG_URL}#${key}`,
    name: PLANET_LABEL[key as keyof typeof PLANET_LABEL],
    termCode: key,
    url: absUrl(planetPath(key)),
  };
}

function planetTerm(c: PlanetCat): Json {
  return {
    "@type": "DefinedTerm",
    "@id": `${DIG_URL}#${c.key}`,
    name: c.name,
    alternateName: c.alternateName,
    description: `The planet ${c.name} as Lilly describes it in Christian Astrology (1647), Book 1, ${c.pages}.`,
    termCode: c.key,
    url: absUrl(planetPath(c.key)),
    inDefinedTermSet: DIG_SETS.planets,
  };
}

function planetChapter(c: PlanetCat): Json {
  const where = `under ${c.name} in Lilly, Christian Astrology (1647), Book 1, ${c.pages}; a historical signification for study`;
  return {
    "@type": "CreativeWork",
    name: `${c.name}: significations (Lilly, Christian Astrology, 1647)`,
    url: absUrl(planetPath(c.key)),
    inLanguage: "en",
    isPartOf: DIG_PAGE_REF,
    isBasedOn: LILLY_BOOK,
    about: planetRef(c.key),
    mentions: [
      { "@type": "DayOfWeek", "@id": `https://schema.org/${c.day}`, name: c.day },
      ...c.occupations.map((name) => {
        const row = learnMoreForName(name);
        return { "@type": "Occupation", name, description: `Named ${where}.`, ...(row?.sameAs ? { sameAs: row.url } : {}) };
      }),
      ...c.places.map((pl) => {
        const row = learnMoreForName(pl.name);
        return { "@type": pl.type, name: pl.name, description: `Listed ${where}.`, ...(row?.sameAs ? { sameAs: row.url } : {}) };
      }),
      ...[...new Set([...c.friends, ...c.enemies])].map(planetRef),
    ],
  };
}

function planetPageGraph(c: PlanetCat): Json {
  const path = planetPath(c.key);
  const url = absUrl(path);
  const term = planetTerm(c);
  return {
    ...base("WebPage", path, planetPageName(c.name), planetPageDescription(c)),
    isAccessibleForFree: true,
    isBasedOn: LILLY_BOOK,
    about: term,
    mainEntity: term,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Dignities and Correspondences", item: DIG_URL },
        { "@type": "ListItem", position: 3, name: c.name, item: url },
      ],
    },
    relatedLink: PLANET_CATALOGS.filter((x) => x.key !== c.key).map((x) => absUrl(planetPath(x.key))),
    hasPart: planetChapter(c),
  };
}

function termSet(set: Json, about: string, terms: Json[]): Json {
  return {
    ...set,
    inLanguage: "en",
    isAccessibleForFree: true,
    isPartOf: DIG_PAGE_REF,
    about,
    isBasedOn: LILLY_BOOK,
    hasDefinedTerm: terms.map((t) => ({ "@type": "DefinedTerm", ...t, inDefinedTermSet: set })),
  };
}

function dignitiesPage(): Json {
  const planets = termSet(DIG_SETS.planets, "The seven traditional planets", PLANET_CATALOGS.map((c) => ({
    "@id": `${DIG_URL}#${c.key}`,
    name: c.name,
    alternateName: c.alternateName,
    description: `The planet ${c.name} as Lilly describes it in Christian Astrology (1647), Book 1, ${c.pages}.`,
    termCode: c.key,
    url: absUrl(planetPath(c.key)),
  })));
  const signs = termSet(DIG_SETS.signs, "The twelve signs of the zodiac", signDignities().map((r) => ({
    name: SIGN_LABEL[r.sign],
    description: [
      `House of ${PLANET_LABEL[r.house]}`,
      r.exaltation ? `exaltation of ${PLANET_LABEL[r.exaltation.planet]} (${r.exaltation.degree}°)` : null,
      `${r.element} triplicity, ruled by ${PLANET_LABEL[r.triplicity.day]} by day and ${PLANET_LABEL[r.triplicity.night]} by night`,
      `detriment of ${PLANET_LABEL[r.detriment]}`,
      r.fall ? `fall of ${PLANET_LABEL[r.fall]}` : null,
    ].filter(Boolean).join("; ") + ".",
    termCode: r.sign,
    url: `${DIG_URL}#sign-${r.sign}`,
  })));
  const dignities = termSet(DIG_SETS.dignities, "Essential dignities and debilities", DIGNITY_TERMS.map((t) => ({
    name: t.name,
    description: t.definition,
    termCode: t.code,
    url: `${DIG_URL}#dignity-${t.code}`,
  })));
  const sections: Json[] = PLANET_CATALOGS.map(planetChapter);
  return {
    ...base("WebPage", DIGNITIES_PATH, DIGNITIES_TITLE, DIGNITIES_DESCRIPTION),
    isAccessibleForFree: true,
    about: PLANET_CATALOGS.map((c) => planetRef(c.key)),
    isBasedOn: LILLY_BOOK,
    hasPart: [planets, signs, dignities, ...sections],
  };
}

// R-CHARTS-001 §7 (D-1, D-3, D-7): each figure page is a WebPage about one
// Person. The Person carries @id, name, birthDate (plain date), birthPlace
// (City or Place with sameAs) and sameAs [Wikipedia, Wikidata] only: no birth
// time, coordinates, image, jobTitle or awards. No publisher, creator or Offer.
const CHARTS_URL = absUrl(CHARTS_PATH);

export function personId(f: ChartFigure): string {
  return `${absUrl(figurePath(f.slug))}#person`;
}

function personNode(f: ChartFigure): Json {
  return {
    "@type": "Person",
    "@id": personId(f),
    name: f.name,
    birthDate: f.birthDate,
    birthPlace: { "@type": f.placeType, name: f.placeName, sameAs: f.placeSameAs },
    sameAs: [f.wikipediaUrl, `https://www.wikidata.org/wiki/${f.wikidataId}`],
  };
}

function adbNode(f: ChartFigure): Json {
  return { "@type": "WebPage", name: `Astro-Databank: ${f.name}`, url: f.adbUrl };
}

function figurePageGraph(f: ChartFigure): Json {
  const path = figurePath(f.slug);
  const person = personNode(f);
  return {
    ...base("WebPage", path, figurePageName(f), figurePageDescription(f)),
    isAccessibleForFree: true,
    about: person,
    mainEntity: person,
    isBasedOn: adbNode(f),
    ...(f.hook ? { citation: f.hook.url } : {}),
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Charts", item: CHARTS_URL },
        { "@type": "ListItem", position: 3, name: f.name, item: absUrl(path) },
      ],
    },
    relatedLink: CHART_FIGURES.filter((x) => x.slug !== f.slug).map((x) => absUrl(figurePath(x.slug))),
  };
}

function chartsPage(): Json {
  return {
    ...base("CollectionPage", CHARTS_PATH, CHARTS_TITLE, CHARTS_DESCRIPTION),
    isAccessibleForFree: true,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: CHART_FIGURES.length,
      itemListElement: CHART_FIGURES.map((f, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: f.name,
        url: absUrl(figurePath(f.slug)),
      })),
    },
    relatedLink: [absUrl("/natal"), absUrl(DIGNITIES_PATH)],
  };
}

/** R-CHARTS-001 §9: extra Article properties for a chart press release. */
function chartPressExtras(slug: string): Json | null {
  if (slug === CHARTS_PRESS_SLUG) {
    return { about: CHARTS_URL, isBasedOn: CHART_FIGURES.map(adbNode), isAccessibleForFree: true };
  }
  const f = CHART_FIGURES.find((x) => x.pressSlug === slug);
  if (!f) return null;
  return { about: [personNode(f), absUrl(figurePath(f.slug))], isBasedOn: adbNode(f), isAccessibleForFree: true };
}

// R-EDITORIAL-001 §3, §5 (D-1, D-2): /articles is a CollectionPage whose list
// starts with the celebrity beat (the /charts figure pages) and then the other
// beats' Article pages. Article pages are Article, not NewsArticle.
const ARTICLES_URL = absUrl(ARTICLES_PATH);

function articlesPage(): Json {
  const items = [
    ...CHART_FIGURES.map((f) => ({ name: f.name, url: absUrl(figurePath(f.slug)) })),
    ...ARTICLES.map((a) => ({ name: a.title, url: absUrl(articlePath(a)) })),
  ];
  return {
    ...base("CollectionPage", ARTICLES_PATH, ARTICLES_TITLE, ARTICLES_DESCRIPTION),
    isAccessibleForFree: true,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })),
    },
    relatedLink: [CHARTS_URL],
  };
}

function articleGraph(a: ArticleItem): Json {
  const path = articlePath(a);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    name: a.title,
    description: a.summary,
    datePublished: a.datePublished,
    url: absUrl(path),
    isPartOf: IS_PART_OF,
    inLanguage: "en",
    isAccessibleForFree: true,
    isBasedOn: a.sources.map((s) => ({ "@type": "WebPage", name: s.name, url: s.url })),
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Articles", item: ARTICLES_URL },
        { "@type": "ListItem", position: 3, name: a.title, item: absUrl(path) },
      ],
    },
    relatedLink: ARTICLES.filter((x) => x.beat === a.beat && x.slug !== a.slug).map((x) => absUrl(articlePath(x))),
  };
}

const OPERATOR: Json = { "@type": "Organization", name: OPERATOR_NAME, url: `${SITE_ORIGIN}/` };

/** Exact known static paths -> JSON-LD. Lower-case, no trailing slash. */

function faqGraph(faq: { q: string; a: string }[]): Json {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

// VEDIC-001: hub is a CollectionPage with an ItemList of the graha pages and
// the hub FAQ; each graha page is an Article carrying its own FAQPage graph.
function vedicHubPage(): Json {
  return {
    ...base("CollectionPage", VEDIC_PATH, VEDIC_TITLE, VEDIC_DESCRIPTION),
    hasPart: [faqGraph(HUB_FAQ)],
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: GRAHAS.length,
      itemListElement: GRAHAS.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absUrl(grahaPath(g.key)),
        name: grahaPageName(g),
      })),
    },
  };
}

function vedicGrahaPage(g: Graha): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: grahaPageName(g),
        name: grahaPageName(g),
        description: grahaPageDescription(g),
        url: absUrl(grahaPath(g.key)),
        isPartOf: IS_PART_OF,
        inLanguage: "en",
        about: { "@type": "Thing", name: `${g.name} (${g.sanskrit}) in Vedic astrology` },
      },
      { ...faqGraph(g.faq), url: absUrl(grahaPath(g.key)), isPartOf: IS_PART_OF, inLanguage: "en" },
    ],
  };
}

const STATIC: Record<string, () => Json> = {
  "/": () => ({
    ...base(
      "FAQPage",
      "/",
      "The Cunning Man — Free Renaissance Astrology, Chaos Magic & Rune Tools",
      "Free cunning-man arts online: a live Renaissance astrological clock, synastry meter, launch elections, chaos sigil engine, rune casting, and traditional spells for love and money."
    ),
    mainEntity: FAQ,
  }),
  "/clock": () =>
    webApp(
      "/clock",
      "The Cunning Man — Shield Astrological Clock",
      "A living Renaissance shield chart: Ascendant, houses, essential dignities, planetary hours, Moon, and the live aspectarian, recomputed every second for your horizon."
    ),
  "/void-of-course-moon": () =>
    webApp(
      "/void-of-course-moon",
      "The Cunning Man — Void of Course Moon Today",
      "Live classical Void-of-Course Moon checker using William Lilly's sign-boundary rule, 14-day schedule in your timezone, and free 30-day .ics calendar export."
    ),
  "/horary": () =>
    webApp(
      "/horary",
      "The Cunning Man — Free Horary Astrology Calculator",
      "Cast a traditional Regiomontanus horary chart for your question, check William Lilly's Strictures Before Judgement, and identify Querent and Quesited significators."
    ),
  "/profections": () =>
    webApp(
      "/profections",
      "The Cunning Man — Annual Profections Calculator",
      "Hellenistic Annual Profections calculator: compute your profected whole-sign house, Lord of the Year (Time Lord), active transits, and 12-year timeline."
    ),
  // SKY-001 §5: WebApplication, free, featureList limited to these three; no
  // Offer, no result CreativeWork in v0.
  "/sky": () =>
    webApp(
      "/sky",
      "The Cunning Man — Session Sky",
      "Traditional sky for a time window you choose: essential dignities, planetary hours and the Moon, computed in your browser. For entertainment and study.",
      ["Essential dignities", "Planetary hours", "Moon phase, sign and mansion"]
    ),
  "/natal": () =>
    webApp(
      "/natal",
      "The Cunning Man — Natal Chart & Live Transits",
      "Cast your natal chart by the traditional art and watch the living sky aspect it: exact transits, applying and separating, with testimony from Lilly, Ptolemy and the tradition. The figure stays in your browser."
    ),
  "/synastry": () =>
    webApp(
      "/synastry",
      "The Cunning Man — Synastry Meter",
      "Cast two birth charts and read their sympathy the old way: Sun, Moon, Venus, Mars and the Ascendant weighed into one synastry score."
    ),
  "/launches": () =>
    webApp(
      "/launches",
      "The Cunning Man — Launch Elections",
      "Traditional electional astrology for study and entertainment: a scanner that names the strongest electional moment in the next 7 days."
    ),
  "/sigil": () =>
    webApp(
      "/sigil",
      "The Cunning Man — Sigil Engine",
      "The Austin Spare method, automated: write your intention, strike the vowels, keep each letter once, and the engine draws your sigil."
    ),
  "/runes": () =>
    webApp(
      "/runes",
      "The Cunning Man — Rune Cast",
      "Cast the Elder Futhark runes: a single lot for a quick answer, or the three-Norn spread of what has been, what is, and what may come."
    ),
  "/spells/love": () => ({
    ...base(
      "WebPage",
      "/spells/love",
      "The Cunning Man — The Love Working",
      "A traditional love working timed by the hour of Venus: candle, rune, and chaos sigil method, with the next Venus hours computed live for your place."
    ),
    about: "traditional love working",
  }),
  "/spells/money": () =>
    base(
      "WebPage",
      "/spells/money",
      "The Cunning Man — The Money Working",
      "A traditional money working timed by the hour of Jupiter: candle, rune, and chaos sigil method, with the next Jupiter hours computed live for your place."
    ),
  "/press": () => ({
    ...base(
      "CollectionPage",
      "/press",
      "Press Releases — The Cunning Man",
      "Press releases from The Cunning Man: free Renaissance astrology, chaos magic, and rune tools."
    ),
    relatedLink: [absUrl("/charts"), absUrl("/articles")],
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: PRESS.length,
      itemListElement: PRESS.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absUrl(`/press/${p.slug}`),
        name: p.title,
      })),
    },
  }),
  [LIBRARY_PATH]: libraryPage,
  [DIGNITIES_PATH]: dignitiesPage,
  [CHARTS_PATH]: chartsPage,
  [ARTICLES_PATH]: articlesPage,
  [VEDIC_PATH]: vedicHubPage,
  "/vedic/houses": () => base("WebPage", "/vedic/houses", "How to Strengthen a House — The House-Lord Rule", "To strengthen a house in Vedic astrology, strengthen its lord: the full rule, worked examples for every house, and the complete table of house lords for all twelve Ascendants."),
  "/vedic/navagraha": () => base("WebPage", "/vedic/navagraha", "Navagraha Mantra — All Nine Planet Mantras", "The Navagraha mantra set: all nine graha mantras in order with beej forms, chanting counts, and the Navagraha puja list."),
  "/vedic/sade-sati": () => base("WebPage", "/vedic/sade-sati", "Sade Sati Remedies", "Sade Sati remedies from the classical tradition: what it is, how long it lasts, why it is not always bad, and the Shani remedies that answer it."),
  // HUB-FIX-001: About (AboutPage) and Contact (ContactPage) are about the
  // operator, an Organization with the brand name only (no person, no contact
  // point: the site has none). Privacy is a plain WebPage.
  [ABOUT_PATH]: () => ({ ...base("AboutPage", ABOUT_PATH, ABOUT_TITLE, ABOUT_DESCRIPTION), about: OPERATOR, mainEntity: OPERATOR }),
  [CONTACT_PATH]: () => ({ ...base("ContactPage", CONTACT_PATH, CONTACT_TITLE, CONTACT_DESCRIPTION), about: OPERATOR }),
  [PRIVACY_PATH]: () => base("WebPage", PRIVACY_PATH, PRIVACY_TITLE, PRIVACY_DESCRIPTION),
  [PRICING_PATH]: () => base("WebPage", PRICING_PATH, PRICING_TITLE, PRICING_DESCRIPTION),
};

/** Normalise a location pathname for lookup: strip trailing slashes. */
function norm(pathname: string): string {
  const p = pathname.replace(/\/+$/, "");
  return p === "" ? "/" : p;
}

export interface RouteHead {
  /** Absolute canonical URL for the content this path renders; null for a not-found page. */
  canonical: string | null;
  /** Route JSON-LD, or null when the path or slug is unknown. */
  jsonLd: Json | null;
}

function routeHeadRaw(pathname: string): RouteHead {
  const p = norm(pathname);
  const key = p.toLowerCase();
  if (STATIC[key]) return { canonical: absUrl(key), jsonLd: STATIC[key]() };

  const m = /^\/press\/([^/]+)$/i.exec(p);
  if (m) {
    // Slug match is exact, as in PressRelease.tsx.
    const item = PRESS.find((x) => x.slug === m[1]);
    if (!item) {
      // Unknown slug: the not-found page (M-2): no canonical, no JSON-LD.
      return { canonical: null, jsonLd: null };
    }
    const canonical = absUrl(`/press/${item.slug}`);
    const date = isoDate(item.date);
    return {
      canonical,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: item.title,
        name: item.title,
        description: item.excerpt,
        ...(date ? { datePublished: date } : {}),
        url: canonical,
        isPartOf: IS_PART_OF,
        inLanguage: "en",
        ...chartPressExtras(item.slug),
      },
    };
  }

  // R-CHARTS-001 §2: exact lowercase /charts/<slug> only. Any other child path
  // is a miss: no JSON-LD, no canonical (HUB-FIX-002 MN-1).
  if (/^\/charts\//i.test(p)) {
    const f = figureFromPath(p);
    if (!f) return { canonical: null, jsonLd: null };
    return { canonical: absUrl(figurePath(f.slug)), jsonLd: figurePageGraph(f) };
  }

  // R-EDITORIAL-001 §3: exact lowercase /articles/<beat>/<slug> only; any other
  // child path is a miss: no JSON-LD, no canonical (HUB-FIX-002 MN-1).
  if (/^\/articles\//i.test(p)) {
    const a = articleFromPath(p);
    if (!a) return { canonical: null, jsonLd: null };
    return { canonical: absUrl(articlePath(a)), jsonLd: articleGraph(a) };
  }

  // VEDIC-001: exact lowercase /vedic/<graha> only.
  if (/^\/vedic\//i.test(p)) {
    const g = grahaFromPath(p);
    if (!g) return { canonical: null, jsonLd: null };
    return { canonical: absUrl(grahaPath(g.key)), jsonLd: vedicGrahaPage(g) };
  }

  // DIGNITIES-002: exact lowercase /dignities/<key> only. Any other child
  // path is a miss: no JSON-LD, no canonical (HUB-FIX-002 MN-1).
  if (/^\/dignities\//i.test(p)) {
    const catalog = planetFromPath(p);
    if (!catalog) return { canonical: null, jsonLd: null };
    const path = planetPath(catalog.key);
    return { canonical: absUrl(path), jsonLd: planetPageGraph(catalog) };
  }

  // HUB-PAGES-001 library: exact lowercase /library/<id> only. Any other child
  // path is a miss: no JSON-LD, no canonical (HUB-FIX-002 MN-1).
  if (/^\/library\//i.test(p)) {
    const book = bookFromPath(p);
    if (!book) return { canonical: null, jsonLd: null };
    const path = bookPath(book.id);
    return { canonical: absUrl(path), jsonLd: libraryBookPage(book) };
  }

  // Unknown path: the catch-all renders the not-found page (M-2): no canonical,
  // no route JSON-LD.
  return { canonical: null, jsonLd: null };
}

function pageImageObject(pathname: string): Json | null {
  const hit = artForPath(pathname);
  if (!hit) return null;
  const { work, assignment } = hit;
  const about = assignment.about.length === 1 ? assignment.about[0] : assignment.about;
  const img: Json = {
    "@type": "ImageObject",
    contentUrl: absUrl(contentPath(work)),
    url: work.sourceRecord,
    license: work.license,
    acquireLicensePage: work.acquireLicensePage,
    creditText: creditText(work),
    about,
  };
  if (work.creatorName) img.creator = { "@type": "Person", name: work.creatorName };
  if (work.dateCreated) img.dateCreated = work.dateCreated;
  return img;
}

// QC-SITE-001 m-2: primaryImageOfPage belongs to WebPage types only, so a
// WebApplication carries the still as `image` (a Thing property).
function attachArt(pathname: string, head: RouteHead): RouteHead {
  if (!head.jsonLd) return head;
  const img = pageImageObject(pathname);
  if (!img) return head;
  const key = head.jsonLd["@type"] === "WebApplication" ? "image" : "primaryImageOfPage";
  return { canonical: head.canonical, jsonLd: { ...head.jsonLd, [key]: img } };
}

/** Site default share image (the home still) for routes without their own. */
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/art/beham-astrologia.webp`;

const VEDIC_OG_IMAGE: Record<string, string> = {
  "/vedic/saturn": "beham-saturn.webp",
  "/vedic/jupiter": "beham-jupiter.webp",
  "/vedic/mars": "beham-mars.webp",
  "/vedic/sun": "beham-sol.webp",
  "/vedic/venus": "beham-venus.webp",
  "/vedic/mercury": "beham-mercury.webp",
  "/vedic/moon": "beham-luna.webp",
  "/vedic/sade-sati": "beham-saturn.webp",
};

/** Absolute share image (og:image / twitter:image) for a pathname (M-3). */
export function ogImage(pathname: string): string {
  const p = pathname.replace(/\/+$/, "") || "/";
  const hit = artForPath(p);
  if (hit) return absUrl(contentPath(hit.work));
  const vedicFile = VEDIC_OG_IMAGE[p.toLowerCase()];
  return vedicFile ? `${SITE_ORIGIN}/art/${vedicFile}` : DEFAULT_OG_IMAGE;
}

function attachFaq(pathname: string, head: RouteHead): RouteHead {
  if (!head.jsonLd) return head;
  const p = norm(pathname).toLowerCase();
  if (!JSONLD_FAQ_ROUTES.has(p)) return head;
  const items = pageFaq(p);
  if (!items || items.length === 0) return head;
  const faq = faqGraph(items);
  const existing = head.jsonLd.hasPart;
  const hasPart = Array.isArray(existing)
    ? [...existing, faq]
    : existing
      ? [existing, faq]
      : [faq];
  return { canonical: head.canonical, jsonLd: { ...head.jsonLd, hasPart } };
}

export function routeHead(pathname: string): RouteHead {
  const p = pathname.replace(/\/+$/, "") || "/";
  const normalized = p === "" ? "/" : p;
  return attachFaq(normalized, attachArt(normalized, routeHeadRaw(pathname)));
}
