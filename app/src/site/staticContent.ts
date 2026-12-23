// Static body content for the build-time pre-render (SEO fix, Dec 11 2026):
// the served HTML for every route carries a crawlable header nav, the page's
// own text (guide, press body, or title + description), and a full site-index
// footer with plain <a href> links. It is injected inside #root by
// scripts/prerender.ts; React replaces #root's contents when the app boots,
// so visitors with JavaScript see the app exactly as before, while crawlers
// and no-JS readers get real text and real links. Astrology here follows the
// site's rule: traditional sources only — seven planets, traditional
// rulerships, Ptolemaic aspects, Lilly/Bonatti doctrine.

import { PRESS } from "./press";
import { pageMeta } from "./pageMeta";
import { GRAHAS, HOUSES, HUB_FAQ, SIGNS, grahaPath, houseLord } from "./vedic";
import { RUNES } from "./runes";
import { HOME_FAQ } from "./structuredData";
import { pageFaq } from "./faqs";
import {
  DIGNITIES_SUBTITLE, DISCLAIMER, LILLY_LABEL, PLANET_CATALOGS,
  planetFromPath, planetPath, signDignities,
} from "./dignities";
import { LIBRARY_BOOKS, LIBRARY_SUBTITLE, LIBRARY_TERMS, bookFromPath, bookPath } from "./library";
import {
  CHARTS_SUBTITLE, CHART_FIGURES, SCORE_NOTE, SITE_INTRO,
  figureChart, figureFromPath, figurePath, figureReads,
} from "./charts";
import { ARTICLES_SUBTITLE } from "./articles";
import { OPERATOR_NAME } from "./info";
import { PLANET_LABEL, SIGN_LABEL } from "../astro/constants";

export interface StaticLink {
  to: string;
  label: string;
}

export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  table?: GuideTable;
}

export interface Guide {
  heading: string;
  intro: string[];
  sections: GuideSection[];
  related: StaticLink[];
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function cleanTitle(path: string): string {
  return pageMeta(path).title.replace(/\s+—\s+The Cunning Man$/, "");
}

function labelFor(path: string): string {
  if (path === "/") return "Home — all the free tools";
  const press = /^\/press\/([^/]+)$/.exec(path);
  if (press) {
    const item = PRESS.find((x) => x.slug === press[1]);
    if (item) return item.title;
  }
  return cleanTitle(path);
}

const TOOL_PATHS = [
  "/clock",
  "/void-of-course-moon",
  "/horary",
  "/profections",
  "/sky",
  "/natal",
  "/synastry",
  "/launches",
  "/sigil",
  "/runes",
  "/spells/love",
  "/spells/money",
];

const LIBRARY_PATHS = [
  "/library",
  "/library/christian-astrology",
  "/library/tetrabiblos",
  "/library/astrologia-restaurata",
  "/library/liber-astronomiae",
];

const DIGNITY_PATHS = [
  "/dignities",
  "/dignities/saturn",
  "/dignities/jupiter",
  "/dignities/mars",
  "/dignities/sun",
  "/dignities/venus",
  "/dignities/mercury",
  "/dignities/moon",
];

const VEDIC_PATHS = [
  "/vedic",
  "/vedic/saturn",
  "/vedic/rahu",
  "/vedic/sun",
  "/vedic/jupiter",
  "/vedic/ketu",
  "/vedic/venus",
  "/vedic/moon",
  "/vedic/mars",
  "/vedic/mercury",
  "/vedic/houses",
  "/vedic/navagraha",
  "/vedic/sade-sati",
];

const CHART_PATHS = [
  "/charts",
  "/charts/charles-iii",
  "/charts/liza-minnelli",
  "/charts/billy-idol",
  "/charts/queen-latifah",
];

/** Full site index, grouped — rendered as the static footer on every page. */
export const SITE_INDEX: { heading: string; paths: string[] }[] = [
  { heading: "Free tools", paths: TOOL_PATHS },
  { heading: "Press releases", paths: ["/press", ...PRESS.map((p) => `/press/${p.slug}`)] },
  { heading: "The library", paths: LIBRARY_PATHS },
  { heading: "Dignities and correspondences", paths: DIGNITY_PATHS },
  { heading: "Charts of public figures", paths: CHART_PATHS },
  { heading: "Vedic remedies (Jyotish)", paths: VEDIC_PATHS },
  { heading: "More", paths: ["/articles", "/about", "/contact", "/pricing", "/privacy"] },
];

/** Compact top navigation — the main sections, on every page. */
export const MAIN_NAV_PATHS = [
  "/",
  "/clock",
  "/void-of-course-moon",
  "/horary",
  "/profections",
  "/sky",
  "/natal",
  "/synastry",
  "/launches",
  "/sigil",
  "/runes",
  "/press",
  "/library",
  "/dignities",
  "/vedic",
  "/charts",
  "/articles",
  "/about",
  "/contact",
];

export const GUIDES: Record<string, Guide> = {
  "/clock": {
    heading: "Planetary Hours Today: How to Read an Astrological Clock",
    intro: [
      "An astrological clock is the oldest kind of clock there is. Before hours were equal, they were planetary: the day was divided by the Sun's rising and setting, each stretch given to one of the seven classical planets in turn, and the work of the hour took its colour from its ruler. The Shield Clock above keeps that reckoning live. It draws the Ascendant, the seven planets in their signs and houses, their essential dignities, the Moon's condition and road, the applying and separating aspects, and the planetary hour — all recomputed every second for your own horizon. This guide teaches you to read it the way the old books teach: planet by planet, testimony by testimony.",
    ],
    sections: [
      {
        heading: "The planetary hours",
        paragraphs: [
          "A planetary hour is not sixty minutes. Take the time from sunrise to sunset and divide it by twelve: those are the twelve hours of the day, long in summer and short in winter. Divide the night, sunset to sunrise, by twelve the same way. Each hour is ruled by one planet, following the Chaldean order — Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon — the order of the planets from slowest to swiftest, outermost sphere to innermost. The first hour of the day belongs to the planet that names the day: the Sun on Sunday, the Moon on Monday, Mars on Tuesday, Mercury on Wednesday, Jupiter on Thursday, Venus on Friday, Saturn on Saturday. Count forward in the Chaldean order from there and every hour of the week falls into place; the clock does the counting for you and names the current ruler at a glance.",
          "The doctrine is practical. Work is begun, where it can be, in an hour whose ruler befriends it: Venus's hour for love, art, music and pleasure; Jupiter's for money, law, favour and petitioning the great; Mercury's for study, writing, trade and messages; the Moon's for travel, change and all common business. Mars's hour serves cutting, iron and contest, and Saturn's serves digging, building, endings and dealings with the old — the malefics are not useless, they are specialised. An hour does not compel; it leans. The clock shows you which way the lean runs, hour by hour, all day.",
        ],
      },
      {
        heading: "Reading the shield: Ascendant, signs and planets",
        paragraphs: [
          "The outer ring is the zodiac in order, Aries through Pisces, each sign ruled by its traditional lord: Mars rules Aries, Venus Taurus, Mercury Gemini, the Moon Cancer, the Sun Leo, Mercury Virgo, Venus Libra, Mars Scorpio, Saturn Capricorn and Aquarius, Jupiter Pisces. The marker in the east is the Ascendant — the sign rising on your horizon at this moment — and it changes roughly every two hours, which is why the clock never sits still. The planets are plotted by their true ecliptic degree inside their signs, and the houses are counted from the Ascendant. The planet ruling the Ascendant sign is the ruler of the moment: find it first, and note where it stands and how it is dignified, because its condition colours everything else on the shield.",
        ],
      },
      {
        heading: "Dignity: a strong planet and a weak one",
        paragraphs: [
          "The tradition weighs every planet by essential dignity. A planet in its own domicile — the sign it rules — is a man in his own house, able to act. A planet in exaltation is an honoured guest, lifted up: the Sun in Aries, the Moon in Taurus, Mercury in Virgo, Venus in Pisces, Mars in Capricorn, Jupiter in Cancer, Saturn in Libra. Triplicity, term and face add smaller dignities, point by point, in Lilly's table. Against these stand detriment, the sign opposite a planet's domicile, and fall, opposite its exaltation, where it is weakened and out of its element; a planet with no dignity at all is peregrine, a wanderer with no standing in that sign. When the clock marks a planet dignified, its significations run clean and strong; when it marks one debilitated, expect that planet's business — love for Venus, money for Jupiter, messages for Mercury — to run crooked for as long as it lasts. The site's Dignities pages give Lilly's own table and each planet's full account.",
        ],
      },
      {
        heading: "The Moon and the aspectarian",
        paragraphs: [
          "The Moon is the swiftest body in the sky and the great translator of the art: she gathers the light and influence of each planet she aspects and carries it to the next. The clock's aspectarian lists her aspects and the planets' aspects to one another, applying — still coming together, the event still forming — or separating, already spent. Only the five Ptolemaic aspects are counted: conjunction, sextile, square, trine and opposition. Squares and oppositions testify to friction and force; trines and sextiles to ease and flow; the conjunction takes the nature of the planet joined. Watch also for the Moon void of course in the Hellenistic sense used here: making no Ptolemaic aspect before she leaves her sign. In those stretches the old books counsel beginning nothing new — she runs empty, and work begun under her tends to come to nothing.",
        ],
      },
      {
        heading: "Putting the clock to work",
        paragraphs: [
          "Read any moment in four passes. First the hour ruler: what kind of work does this hour befriend? Second the Ascendant and its ruler: who governs the moment, and are they dignified or debilitated? Third the Moon: her sign, her dignity, whether she applies to a friend or an enemy of your purpose, and whether she is void. Fourth the planet that signifies your matter — Venus for love, Jupiter for money and favour, Mercury for study and trade — and its condition. Four passes, seven planets, no modern additions: that is the whole method, and the clock lays every piece of it in front of you at once. For choosing a future moment rather than reading the present one, use the Launch Elections scanner; for one chosen window drawn in full, use the Session Sky.",
        ],
      },
      {
        heading: "Planetary days and Chaldean hour order at a glance",
        paragraphs: [
          "Every day starts at local sunrise with its day ruler, then steps through the Chaldean order — Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon — across 12 daytime hours and 12 nighttime hours.",
        ],
        table: {
          caption: "The seven planetary days, Chaldean sequence, and traditional matters",
          headers: ["Day", "Day ruler (1st hour)", "First 7 daytime hours (Chaldean order)", "Traditional matters"],
          rows: [
            ["Sunday", "Sun", "Sun, Venus, Mercury, Moon, Saturn, Jupiter, Mars", "Authority, leadership, favour, honours, clarity"],
            ["Monday", "Moon", "Moon, Saturn, Jupiter, Mars, Sun, Venus, Mercury", "Travel, domestic affairs, change, common business"],
            ["Tuesday", "Mars", "Mars, Sun, Venus, Mercury, Moon, Saturn, Jupiter", "Courage, cutting, ironwork, contest, decisive action"],
            ["Wednesday", "Mercury", "Mercury, Moon, Saturn, Jupiter, Mars, Sun, Venus", "Study, writing, trade, messages, accounts"],
            ["Thursday", "Jupiter", "Jupiter, Mars, Sun, Venus, Mercury, Moon, Saturn", "Money, law, petitions, patronage, expansion"],
            ["Friday", "Venus", "Venus, Mercury, Moon, Saturn, Jupiter, Mars, Sun", "Love, friendship, art, music, pleasure, harmony"],
            ["Saturday", "Saturn", "Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon", "Building, boundaries, endings, study of the old, patience"],
          ],
        },
      },
      {
        heading: "What planetary hour is it right now?",
        paragraphs: [
          "The clock above names it, in words and glyphs, for your own horizon: the current hour's ruler, which hour of the day or night it is, and when the next hour begins. Right now, wherever you are reading this, one of the seven planets rules the hour — and the hour ruler colours the hour: start the work that fits the ruler, and let the rest wait for its own hour. Venus's hour befriends love, art and pleasure; Jupiter's, money, law and favour; Mercury's, study, writing, trade and messages; the Moon's, travel and all common business; Mars's serves cutting, iron and contest; Saturn's, digging, building, endings and dealings with the old.",
          "How do planetary hours work, and how are they calculated? The stretch from sunrise to sunset is divided by twelve — those are the hours of the day, long in summer, short in winter — and the night, sunset to sunrise, is divided by twelve the same way. The rulers follow in the Chaldean order, Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon, beginning each day with the planet that names it: the Sun on Sunday, the Moon on Monday, Mars on Tuesday, Mercury on Wednesday, Jupiter on Thursday, Venus on Friday, Saturn on Saturday. Do planetary hours change every day? Yes: sunrise moves daily, so the table is rebuilt every morning for every place, which is why the clock computes it live rather than printing it.",
        ],
      },
      {
        heading: "What does void of course Moon mean?",
        paragraphs: [
          "The Moon is void of course when she makes no more major aspects before she leaves her sign — no conjunction, sextile, square, trine or opposition to another planet perfects in the degrees she has left to travel. The clock above states her condition for your place at this moment: whether she is void, and if she is not, the next aspect she applies to. The tradition's reading is plain: a void Moon runs empty, and matters begun under her tend to come to nothing — finish what is begun, rest, prepare, and do not start what must come to something.",
          "How long does void of course Moon last? Only until she crosses into the next sign — hours, not days. The Moon changes sign about every two and a half days, and the void stretch is the tail of a stay, sometimes a few minutes, sometimes most of a day. Is there a void of course Moon right now, or is today a void of course day? The clock answers for the moment you ask, not for the calendar date: a day can hold a void morning and a busy afternoon, and the change comes at her ingress, which the clock counts down.",
        ],
      },
      {
        heading: "What is traditional astrology?",
        paragraphs: [
          "Traditional astrology is the art as the old books hand it down — Ptolemy, Bonatti, Lilly and their line — before the modern additions. It works with seven classical planets: Saturn, Jupiter, Mars, the Sun, Venus, Mercury and the Moon. It judges every planet by the essential dignities — domicile, exaltation, triplicity, term and face, against detriment and fall — weighs sect (day chart against night chart), and gives each sign its traditional ruler: Mars over Aries and Scorpio, Venus over Taurus and Libra, Mercury over Gemini and Virgo, the Moon over Cancer, the Sun over Leo, Saturn over Capricorn and Aquarius, Jupiter over Sagittarius and Pisces.",
          "Which house system does traditional astrology use? Hellenistic astrology (and our separate Jyotish/Vedic section) uses whole-sign houses, where the entire rising sign is the first house. Renaissance horary and electional masters like William Lilly (1647) used Regiomontanus quadrant houses — which is the house system computed on this Shield Clock. How many planets in traditional astrology? Seven, the two lights among them. Is Chiron in traditional astrology? No — Chiron was discovered in 1977, three centuries after Lilly. Is Placidus traditional astrology? Placidus gained favour later and dominates modern charts, whereas Renaissance masters favoured Regiomontanus and Hellenistic masters used whole sign.",
        ],
      },
    ],
    related: [
      { to: "/press/trading-clock", label: "Press: the clock's three-day electional scanner" },
      { to: "/launches", label: "Launch Elections — find the strongest hour in the next 7 days" },
      { to: "/sky", label: "Session Sky — one chosen window, drawn in full" },
      { to: "/dignities", label: "Dignities and Correspondences — Lilly's table, planet by planet" },
      { to: "/synastry", label: "Synastry Meter — weigh two charts for sympathy" },
      { to: "https://archaic-yames.uk/scoreboard/", label: "Daily Sky Scoreboard — Archaic Yames' timed calls, scored in public" },
    ],
  },

  "/synastry": {
    heading: "Free Synastry: How to Compare Two Charts the Traditional Way",
    intro: [
      "Long before compatibility scores, astrologers compared two nativities by the doctrine of sympathy: do the two charts behold one another kindly, planet to planet, or do they stand in aversion and friction? The Synastry Meter above casts both charts and weighs the testimony the old way — Sun, Moon, Venus, Mars, the Ascendants and their rulers, with Saturn and Jupiter given their full weight — and shows every testimony before it settles on a score. This guide explains what it is weighing, so the number at the end means something.",
    ],
    sections: [
      {
        heading: "Traditional synastry hierarchy at a glance",
        paragraphs: [
          "Rather than dumping an unweighted list of aspects, traditional synastry reads cross-chart contacts in clear order of importance.",
        ],
        table: {
          caption: "Order of testimony in traditional synastry comparison",
          headers: ["Priority", "Cross-chart contacts", "What it weighs"],
          rows: [
            ["1. The Lights", "Sun–Moon, Moon–Moon, Sun–Sun", "Core recognition, daily rhythm, shared instincts"],
            ["2. Ascendants & Rulers", "Ascendant sign beholding, Ascendant ruler contacts, reception", "First-impression rapport, hospitality, mutual welcome"],
            ["3. Personal Planets", "Venus–Mars, Venus–Venus, Mars–Mars, Mercury contacts", "Desire, affection, temperament, conversation"],
            ["4. Social & Binding", "Jupiter and Saturn to lights, Venus, or Ascendant", "Generosity and forgiveness (Jupiter); commitment and durability (Saturn)"],
          ],
        },
      },
      {
        heading: "First, cast both charts honestly",
        paragraphs: [
          "Synastry is only as good as its birth data. The date and place fix the planets in their signs; the birth time fixes the Ascendant, the houses, and the Moon's degree, which moves about a degree every two hours. Cast both charts on the natal page first and look at each on its own terms: which planets are dignified, which debilitated, who rules each Ascendant. A chart with a strong Venus will love differently from one where Venus is in fall, whatever the other chart holds. The tradition reads a relationship as two whole nativities in conversation, not as two Sun signs — Sun-sign compatibility is a newspaper invention and plays no part here.",
        ],
      },
      {
        heading: "The lights: Sun and Moon between the charts",
        paragraphs: [
          "The first testimony is between the two lights. One partner's Sun aspecting the other's Moon — above all by conjunction, trine or sextile — is the classic signature of a pair who recognise each other: the Sun's purpose and the Moon's habits pull in the same direction. Moon to Moon matters as much for daily life: Moons in signs of the same triplicity, or beholding one another by a Ptolemaic aspect, tend to want the same food, the same hours, the same kind of home. Squares and oppositions between the lights do not forbid a bond — they mark where it will be argued about. An applying aspect, still perfecting, describes a testimony still growing into itself; a separating one, something established earlier that is passing.",
        ],
      },
      {
        heading: "Ascendants, rulers, and signs that behold",
        paragraphs: [
          "Compare the Ascendants next. Signs in sextile, square, trine or opposition behold one another — they are in aspect by sign and can, in the old image, see each other across the chart. Signs side by side or five apart stand in aversion: they cannot see each other, and pairs whose Ascendants are in aversion often report talking past one another on first meeting, whatever the rest of the comparison says. Then follow the rulers: if one partner's Ascendant ruler sits in the other's first house, or aspects the other's Ascendant or its ruler with reception — being received into a sign where the other planet has domicile or exaltation — the bond has a host and a welcome. Reception is the tradition's great softener: a hard aspect with reception is a difficult guest well received, and it reads very differently from the same aspect without it.",
        ],
      },
      {
        heading: "Venus, Mars, Mercury: desire, affection and talk",
        paragraphs: [
          "Venus and Mars between the charts describe the weather of attraction. Venus in one chart aspecting Mars in the other, especially by conjunction or trine, is the old signature of desire meeting affection; Venus to Venus shows whether the two take pleasure in the same things, and Mars to Mars whether their tempers and drives run at the same speed or clash. Mercury is the underrated witness: most of a long relationship is conversation, and Mercury contacts — to the other chart's Moon, Ascendant or Mercury — show whether the talking is easy, whether messages land as they were meant. A pair can survive difficult Mars testimony more easily than a Mercury that never beholds anything in the other chart at all.",
        ],
      },
      {
        heading: "Saturn and Jupiter: what binds and what blesses",
        paragraphs: [
          "Saturn's testimony is heavy and double-edged, and the meter weighs it as such. Saturn aspecting the other chart's Moon, Venus or Ascendant can feel cold at first — reserve, delay, a slow thaw — yet Saturn is also the planet of vows, and his contacts are over-represented in charts of couples who stay: he binds what he touches. The question is whether the rest of the comparison supplies enough warmth to make the binding a shelter rather than a weight. Jupiter works the other way: his aspects to the other's lights and Venus bring generosity, forgiveness and room to grow, and a well-placed Jupiter contact can redeem a surprising amount of friction elsewhere. The old books never read one testimony alone, and neither does the meter: it counts the whole court.",
        ],
      },
      {
        heading: "How the score is weighed",
        paragraphs: [
          "Each cross-chart testimony is scored by the aspect's nature, the planets involved, the closeness of the orb, and whether the aspect is applying or separating; contacts involving the Ascendant and its ruler count for more, because they touch the person directly. Hard aspects are not simply subtracted — a square between two Marses is information about how a couple fights, not a verdict that they should not. Read your result the way the tradition reads a chart: the strongest three testimonies first, in either direction, and let them tell you where the ease and the work are. Then cast the charts again in a year and see what the transits are saying. For the full method behind any single planet's condition, the Dignities pages give Lilly's account; to see the method worked on known lives, the Charts section reads public figures the same way.",
        ],
      },
    ],
    related: [
      { to: "/press/synastry-meter", label: "Press: the Synastry Meter and the doctrine of sympathy" },
      { to: "/natal", label: "Natal Chart & Live Transits — cast each chart on its own first" },
      { to: "/charts", label: "Charts — public figures read by the same rules" },
      { to: "/dignities/venus", label: "Venus, as Lilly describes her" },
      { to: "/dignities/mars", label: "Mars, as Lilly describes him" },
      { to: "/spells/love", label: "Love Spell Timing — a working in the hour of Venus" },
      { to: "/clock", label: "Planetary Hours Calculator — the live astrological clock" },
    ],
  },
};

GUIDES["/pricing"] = {
  heading: "What The Cunning Man Costs: Nothing",
  intro: [
    "Every instrument on The Cunning Man is free of charge. The live astrological clock, the Session Sky, the natal chart with its transits, the synastry meter, the electional launch scanner, the chaos sigil engine, the Elder Futhark rune cast and the spell timings for love and money are computed live in your own browser and charged for at no point. There is no account to open, no paywall, no premium tier and nothing to unlock.",
  ],
  sections: [
    {
      heading: "Why the site is free",
      paragraphs: [
        `The Cunning Man is a free public grimoire of Renaissance astrology, chaos magic and the Elder Futhark runes, published openly by ${OPERATOR_NAME} in the manner of the almanacs that once hung by every cottage door. What the site knows, it shows; the showing is the whole of the business here. The site's own pages say it on every instrument: no coin asked, no account, no gate.`,
      ],
    },
    {
      heading: "Paid readings live elsewhere",
      paragraphs: [
        "This site sells nothing, and no reading is charged for here. Personal human-written readings and timed work — your own days mapped in full — are offered separately under the Archaic Yames name at archaic-yames.uk. What is charged there is stated there, and nothing bought there is needed to use anything here: every tool on this site works in full without it.",
      ],
    },
    {
      heading: "What is never charged for",
      paragraphs: [
        "Your data. There is no account, no sign-up and no fee, and no chart is sent to the site: birth details and places stay in your own browser, as the privacy page sets out in full. The instruments are offered for entertainment and study, and nothing on this site is financial, medical or legal advice.",
      ],
    },
  ],
  related: [
    { to: "/clock", label: "Planetary Hours Calculator — the live astrological clock" },
    { to: "/launches", label: "Electional Astrology Calculator — find your best time" },
    { to: "/about", label: "About The Cunning Man" },
    { to: "/privacy", label: "Privacy — what stays in your browser" },
  ],
};

GUIDES["/sigil"] = {
  heading: "How to Make a Chaos Magic Sigil, Step by Step",
  intro: [
    "A sigil is an intention compressed into a single mark, charged at a moment of single-pointed intensity, and then deliberately forgotten so it can work below the level of fretting. The method taught here is Austin Osman Spare's letter reduction, the foundation stone of modern chaos magic: write the desire as a sentence, strike the vowels, keep each surviving letter once, and bind those letters into one glyph. The engine above automates the reduction and draws the glyph on the letter wheel, showing every step; this guide walks the same road slowly, by hand, the way you would do it with paper and pencil — because a sigil you understand is a sigil you can make anywhere, engine or no engine.",
  ],
  sections: [
    {
      heading: "Step 1 — Write the statement of intent",
      paragraphs: [
        "Begin with one desire, stated once, plainly. Spare's form is a statement of will in the present tense, as though the thing were already true: \u201cIt is my will to find steady work,\u201d \u201cIt is my will to be calm in the interview.\u201d Present tense matters: a sigil phrased as a future hope (\u201cI will someday\u2026\u201d) pictures the desire as permanently out of reach, and the unconscious obliges. Keep it positive — aim at what you want, not at what you want to escape — and keep it to one thing. Two desires in one sigil pull the glyph in two directions and it goes nowhere with twice the conviction. If you have three desires, make three sigils, on three occasions.",
      ],
    },
    {
      heading: "Step 2 — Strike the vowels",
      paragraphs: [
        "Write the statement out in capital letters and strike every vowel — A, E, I, O, U. What survives of \u201cIT IS MY WILL TO BE CALM\u201d is a skeleton of consonants: T S M Y W L L T B C L M. The vowels are the breath and music of the sentence, the part you could chant; the consonants are its bones. Removing them is the first act of forgetting: the sentence stops reading as language and starts behaving as raw material. The engine shows this stage openly, letter by letter, so you can check its work against your own.",
      ],
    },
    {
      heading: "Step 3 — Keep each letter once",
      paragraphs: [
        "Now strike every repeated letter, keeping only its first appearance. The skeleton above reduces to T, S, M, Y, W, L, B, C — eight letters, each present once. This is the whole alphabet of your sigil. The reduction usually lands between five and ten letters: enough to build a distinctive mark, few enough to draw without thinking. If your statement reduces to almost nothing, it was too short or too vowel-heavy; lengthen it with honest detail (\u201c\u2026in the interview on Thursday\u201d) rather than padding.",
      ],
    },
    {
      heading: "Step 4 — Bind the letters into one glyph",
      paragraphs: [
        "Draw the surviving letters on top of one another, sharing strokes wherever they can: the crossbar of the T becomes the spine of the S, the arms of the Y fold into the W, and so on, until the set collapses into a single figure. Then simplify — remove doubled lines, straighten what wobbles, turn the result until it looks like a thing in itself, a seal or a knot, rather than a pile of letters. The engine does this on the wheel of the alphabet, joining the letters in order around the circle and marking where the path begins and ends; the hand method does it by overlay. Either way, the test of a finished sigil is that you can no longer read it. The moment it stops saying words, it starts being a sigil.",
      ],
    },
    {
      heading: "Step 5 — Charge it, and let it go",
      paragraphs: [
        "Charging is the deliberate loading of the glyph at a moment when the conscious mind is too occupied to interfere — Spare's gnosis. Traditions differ on the road: intense focus on the mark until nothing else exists, physical exhaustion, ecstatic dance, laughter, or the held breath at the point of stillness. At the peak, gaze at the sigil and let it be the only thing in the world. Then the older instruction, and the one beginners skip: destroy or bury the drawing, and put the matter out of mind. Do not hang it over your desk. Do not check daily whether it has \u201cworked.\u201d Lust of result — Spare's own warning — is the anchor that holds a sigil in port. Charge, forget, and get on with the ordinary work that gives the sigil something to work with.",
      ],
    },
    {
      heading: "Austin Spare letter reduction at a glance",
      paragraphs: [
        "The classic letter method turns any plain present-tense statement of will into a unique set of consonants in three steps.",
      ],
      table: {
        caption: "Worked example of Austin Osman Spare's sigil letter reduction",
        headers: ["Stage", "Action", "Example result"],
        rows: [
          ["1. Statement of intent", "Write one present-tense, positive desire", "IT IS MY WILL TO BE CALM"],
          ["2. Strike vowels", "Remove A, E, I, O, U and spaces", "T S M Y W L L T B C L M"],
          ["3. Deduplicate", "Keep each surviving letter once", "T S M Y W L B C"],
          ["4. Bind & charge", "Join the 8 letters into one abstract glyph, charge in gnosis, then forget", "One non-readable monogram"],
        ],
      },
    },
    {
      heading: "Timing and companions",
      paragraphs: [
        "Chaos magic is pragmatic about timing: if a planetary hour befriends your purpose, use it. Work for love in the hour of Venus, for money and favour in the hour of Jupiter, for messages and study in the hour of Mercury — the live clock names the current hour and the site's spell-timing pages compute the next fit hours of Venus and Jupiter for your place, with a full candle, rune and sigil working for each. A drawn rune can stand beside the sigil as a second witness — Fehu for wealth, Gebo for a fair exchange, Ansuz for a message that must land. None of this replaces the mundane half of any working: the sigil for steady work still expects you to send the applications. The craft, old and new alike, is offered here for study and entertainment — but those who practise it have always insisted it works best on people who also do.",
      ],
    },
  ],
  related: [
    { to: "/press/sigil-engine", label: "Press: the Sigil Engine and the Austin Spare method" },
    { to: "/spells/love", label: "Love Spell Timing — a full working in the hour of Venus" },
    { to: "/spells/money", label: "Money Spell Timing — a full working in the hour of Jupiter" },
    { to: "/clock", label: "Planetary Hours Calculator — charge your sigil in the right hour" },
    { to: "/runes", label: "Rune Cast — a second witness for the working" },
  ],
};

GUIDES["/runes"] = {
  heading: "Elder Futhark Rune Meanings for a Cast",
  intro: [
    "The Elder Futhark is the oldest rune row: twenty-four staves, in three families of eight, carved on sticks, weapons, stones and jewellery across the Germanic world. Cunning folk read them as lots — a handful drawn from a bag and cast on cloth, each stave drawn once, none repeated, which is exactly how the cast above draws. This guide gives all twenty-four staves in a reference table, then explains the two casts the site offers: the single lot for a swift answer, and the three-Norn spread of what has been, what is, and what may come.",
  ],
  sections: [
    {
      heading: "All twenty-four Elder Futhark runes and their meanings",
      table: {
        caption: "Complete 24-rune Elder Futhark reference table",
        headers: ["Rune", "Name", "Sound", "Core meaning", "In love", "In money"],
        rows: RUNES.map((r) => [r.glyph, r.name, r.phonetic, r.meaning, r.love, r.money]),
      },
    },
    {
      heading: "Historical Elder Futhark vs. modern rune casting (and reversed runes)",
      paragraphs: [
        "Historically, the Elder Futhark (c. 2nd–8th centuries CE) was a phonetic writing alphabet for Proto-Norse and early Germanic languages; each stave carried an acrophonic name preserved in later medieval Rune Poems. Modern rune casting draws on Tacitus's Germania (lot-casting with marked twigs) and those Rune Poem meanings. This tool draws upright staves without replacement rather than inverted (merkstave) reversals, reading tension from the stave's own nature and its position in the spread.",
      ],
    },
    {
      heading: "The single lot",
      paragraphs: [
        "For one question and a swift answer, draw one stave. The method is older than any spread: hold the question plainly in mind, draw without looking, and read the stave as the shape of the matter — not a yes or a no, but a what. Fehu on a question about a debt says the matter is money in motion and will be settled by earning and paying, not by waiting; Isa on a question about a journey says the road is frozen and the delay itself is the answer. If the stave seems to miss the question entirely, the old readers would say the lot is answering the question underneath it — sit with it before you draw again. Drawing repeatedly until you like the answer is not casting; it is arguing.",
      ],
    },
    {
      heading: "The three-Norn spread",
      paragraphs: [
        "The fuller cast lays three staves for the three Norns who sit at the well of fate: Urd, what has been; Verdandi, what is becoming; Skuld, what may come — literally, what is owed. Read left to right as a sentence. The first stave names the root: the past condition that still governs the matter, often the one the querent has stopped noticing. The second names the present stance, the force actually in play now. The third names the direction of travel if nothing changes — Skuld is a debt coming due, not a sentence passed, and the tradition is plain that a cast shows the road, not the prison. A hard third stave read early is a gift: it is the one part of the spread you still have time to change, by changing the second.",
      ],
    },
    {
      heading: "Reading in love and in money",
      paragraphs: [
        "Each stave on this site is read three ways: its core meaning first, then its counsel in love, then in money, in the manner of the old cunning-folk readers who were consulted on exactly those two subjects more than all others combined. The order matters. Start with the core — Gebo is exchange, everywhere and always — then let the matter colour it: in love, a gift that asks an equal heart back; in money, a partnership or contract whose terms must balance or sour. A stave means one thing; a life gives it somewhere to stand. And a cast, like every instrument here, is offered for study and entertainment: it will show you the shape of a question clearly, which is most of what any oracle has ever honestly done.",
      ],
    },
  ],
  related: [
    { to: "/press/rune-cast", label: "Press: the Rune Cast and the three-Norn spread" },
    { to: "/spells/love", label: "Love Spell Timing — runes, sigil and the hour of Venus" },
    { to: "/spells/money", label: "Money Spell Timing — runes, sigil and the hour of Jupiter" },
    { to: "/sigil", label: "Sigil Engine — bind the answer into a mark" },
    { to: "/clock", label: "The Shield Astrological Clock, live" },
  ],
};

GUIDES["/launches"] = {
  heading: "Electional Astrology: How to Pick a Launch Time",
  intro: [
    "Electional astrology is the art of choosing the moment to begin: you cannot pick the sky, but you can pick which sky your venture is born under, and the chart of that first moment — the launch, the signing, the opening, the sending — is read like a nativity for the venture itself. The scanner above works the next seven days for the strongest beginnings by the classical rules. This guide states those rules plainly, in the order the old authors — Bonatti and Lilly among them — applied them, so you can see why one hour is marked golden and the next is marked leave-it-alone.",
  ],
  sections: [
    {
      heading: "Electional rules by purpose (launches, weddings, travel & study)",
      paragraphs: [
        "In traditional texts, the house and planetary significator shift with the kind of beginning being studied. This scanner models general auspicious windows for study and entertainment — never medical, surgical, or financial advice.",
      ],
      table: {
        caption: "Classical electional significators by topic (Bonatti & Lilly)",
        headers: ["Topic", "Primary houses", "Key significators", "What to avoid"],
        rows: [
          ["Launching a project or public opening", "1st & 10th", "Ascendant ruler, Moon, Sun/Jupiter", "Void Moon, combust ruler, malefics on angles"],
          ["Signing contracts & partnerships", "1st & 7th", "Mercury, 7th ruler, Moon", "Mercury retrograde or combust, 7th ruler debilitated"],
          ["Weddings & unions", "1st, 7th & 5th", "Venus, Moon, 1st & 7th rulers", "Venus retrograde/combust, Moon applying hard to Saturn or Mars"],
          ["Journeys & travel", "1st, 3rd & 9th", "Moon, Mercury, 3rd/9th ruler", "Afflicted 9th ruler, malefics in 1st or 9th"],
        ],
      },
    },
    {
      heading: "The Moon first, always",
      paragraphs: [
        "Every election begins with the Moon, because she is the fastest planet, the significator of the common course of events, and the body that applies every other testimony to earth. For a venture meant to grow, choose her increasing in light, swift in motion, and in a sign where she has dignity — best of all her domicile Cancer or her exaltation Taurus, and at least a sign whose lord befriends the enterprise. She must not be void of course in the Hellenistic sense: making no Ptolemaic aspect before she leaves her sign, for a void Moon signifies that nothing will come of the matter. She must not be combust, burnt up in the Sun's beams, nor applying to a malefic without reception. Her next applying aspect is the election's plot in miniature: if she perfects first with Jupiter or Venus, the venture's road runs through favour and increase; if with Saturn or Mars, through delay, cost or conflict — unless the venture is itself Saturn's or Mars's work, a building, a discipline, a contest, where a strong malefic testimony is the right tool for the job.",
      ],
    },
    {
      heading: "The Ascendant and its ruler",
      paragraphs: [
        "The Ascendant of the elected moment is the venture's body and face; its ruler is the venture itself, wherever it stands. Choose a rising sign that fits the purpose — fixed signs for things meant to last, cardinal signs for things meant to move fast and first, mutable signs for things meant to adapt and trade — and a sign whose lord is strong. The ruler should be dignified by domicile or exaltation, angular or succedent rather than cadent, direct in motion, and free of affliction from the malefics. A beautiful Moon cannot rescue an election whose Ascendant ruler is peregrine, combust and cadent: the venture would have luck it cannot hold. Conversely, a strong ruler with a decent Moon is the backbone of most good elections, and the scanner weights it accordingly.",
      ],
    },
    {
      heading: "The house of the matter",
      paragraphs: [
        "Next, place the significator of the thing itself. Money and trade look to the second house and its lord; contracts, partners and open dealings to the seventh; reputation, career and public ventures to the tenth; creative works and pleasures to the fifth; study and publishing carry Mercury and the third and ninth. The lord of the relevant house should be dignified, well placed, and ideally in aspect with the Ascendant ruler or the Moon, with reception where you can get it — reception being the tradition's word for a planet welcomed into a sign where another has dignity, the difference between a door opened and a door knocked on. If the venture's own lord applies to a benefic, the matter applies to help. If it applies to a malefic without reception, expect the matter's road to run through that malefic's territory: delay for Saturn, heat and haste for Mars.",
      ],
    },
    {
      heading: "Benefics up, malefics placed, and the sect of the chart",
      paragraphs: [
        "The finishing rules are placement and sect. Venus and Jupiter do their best work angular — on the Ascendant or Midheaven — or in aspect to the Moon and the Ascendant ruler; a benefic on the Ascendant is the old image of a venture born with friends at the door. Saturn and Mars are best cadent, succedent at most, and out of aspect with the lights and the ruler, unless the venture belongs to them. Mind the sect as well: in a day chart the Sun's party — Sun, Jupiter, Saturn — carries the day more easily, and in a night chart the Moon's party — Moon, Venus, Mars. And mind the hour: begin in the planetary hour of the planet whose work it is, Jupiter for money and law, Venus for art and love, Mercury for study, messages and trade, when the rest of the figure allows. No single rule makes an election; the art is the pile of testimonies leaning the same way.",
      ],
    },
    {
      heading: "How the scanner works, and what an election can and cannot do",
      paragraphs: [
        "The scanner tests the coming seven days hour by hour against this doctrine: the Moon's sign, dignity, light and next aspect; her void stretches, marked plainly as hours to begin nothing new; the Ascendant and its ruler through the day; the angularity of the benefics; and the condition of the lord of ventures. Windows are scored, not blessed — the highest score is the hour where the most testimony leans your way, and the scanner shows its reasons so you can overrule it like a practitioner, not obey it like an oracle. A last honesty, which the old books themselves insist on: an election improves a beginning, it does not guarantee an ending. It is the difference between planting in season and planting in frost — the work still has to be done, the seed still has to be good. Choose the hour, then do the work as if the hour had never been chosen. For the sky of one specific window drawn in full, use the Session Sky; for the doctrine behind any planet's strength, the Dignities pages give Lilly's own account.",
      ],
    },
  ],
  related: [
    { to: "/press/launch", label: "Press: The Cunning Man opens — the free grimoire" },
    { to: "/press/double-station-december", label: "Press: the two teachers turn in one weekend, December 10–13" },
    { to: "/press/mars-retrograde-2027", label: "Press: Mars turns retrograde, January 10, 2027" },
    { to: "/clock", label: "Planetary Hours Calculator — the live astrological clock" },
    { to: "/sky", label: "Session Sky — one chosen window, drawn in full" },
    { to: "/natal", label: "Natal Chart & Live Transits — cast the nativity behind the moment" },
    { to: "/dignities", label: "Dignities and Correspondences — Lilly's table" },
  ],
};


// VEDIC-001 guides, generated from src/site/vedic.ts so the pre-rendered
// body carries the same mantras, remedies and tables as the live pages.
GUIDES["/vedic"] = {
  heading: "Vedic Astrology Remedies: Strengthen the Planets",
  intro: [
    "Upaya is the Jyotish art of the remedy: when a graha (planet) is weak in the birth chart (kundli), the classical texts — Brihat Parashara Hora Shastra first among them — prescribe measures in four families. Mantra: the planet's sacred sound, counted in japa. Dana: charity of the planet's own items, given on its weekday to the people it signifies. Vrata: fasting on that weekday. Ratna: the planet's gemstone, worn with the cautions the ratna texts attach to it. Rudraksha stands beside the four. Start with the mantra: it costs nothing and carries no caution.",
    "To strengthen a house, strengthen its lord. A house is only as strong as the graha who rules the sign on its cusp: to strengthen the 2nd house — money, savings, speech — you strengthen the 2nd lord. Find his page below and do his remedies. The houses guide on this site gives the full rule and the complete table of house lords for all twelve Ascendants.",
  ],
  sections: [
    {
      heading: "The nine grahas and their remedies at a glance",
      table: {
        caption: "Navagraha upaya master table (Brihat Parashara Hora Shastra tradition)",
        headers: ["Graha", "Weekday", "Vedic mantra", "Traditional japa", "Key dana (offerings)", "Gemstone & Rudraksha"],
        rows: GRAHAS.map((g) => [
          `${g.name} (${g.sanskrit})`,
          g.weekday,
          g.mantra,
          g.japa,
          g.offerings.slice(0, 3).join(", "),
          `${g.gemstone}; ${g.rudraksha}`,
        ]),
      },
    },
    ...HUB_FAQ.map((f) => ({ heading: f.q, paragraphs: [f.a] })),
  ],
  related: [
    { to: "/vedic/houses", label: "How to strengthen a house — the house-lord rule and full table" },
    { to: "/vedic/navagraha", label: "Navagraha mantra — all nine mantras on one page" },
    { to: "/vedic/sade-sati", label: "Sade Sati remedies" },
    { to: "/dignities", label: "Dignities and Correspondences — the Western traditional planet pages" },
  ],
};

for (const g of GRAHAS) {
  GUIDES[grahaPath(g.key)] = {
    heading: `${g.name} Remedies (${g.sanskrit}): the ${g.searchMantra}, offerings, fasting and gemstone`,
    intro: [
      `The ${g.searchMantra}: ${g.mantra}. Beej (seed) mantra: ${g.beej}. Traditional count: ${g.japa}. Chant 108 times — one mala — on ${g.weekday}${g.key === "rahu" || g.key === "ketu" ? " in the evening" : " in the morning"}, facing east. Deity: ${g.deity}.`,
    ],
    sections: [
      { heading: `Signs ${g.name} is weak`, list: g.weakSigns },
      {
        heading: "Offerings, fasting, gemstone, rudraksha",
        paragraphs: [
          `Dana (offerings and charity) on ${g.weekday}: ${g.offerings.join("; ")}. Grain of the day: ${g.grain}. Colour: ${g.colour}.`,
          `Vrata (fasting): ${g.fasting}.`,
          `Ratna (gemstone): ${g.gemstone}, in ${g.metal}.${g.gemCaution ? " " + g.gemCaution : ""}`,
          `Rudraksha: ${g.rudraksha}.`,
        ],
      },
      { heading: "Practice", list: g.practice },
      ...(g.extra ? [{ heading: "Note", paragraphs: [g.extra] }] : []),
      ...g.faq.map((f) => ({ heading: f.q, paragraphs: [f.a] })),
      {
        heading: `${g.name} as a house lord`,
        paragraphs: [
          `To strengthen a house you strengthen its lord, so ${g.name}'s remedies are also house remedies wherever ${g.name} lords a house in your chart. The houses guide gives the rule, the worked 2nd-house example, and the full table for all twelve Ascendants.`,
        ],
      },
    ],
    related: [
      { to: "/vedic/houses", label: "How to strengthen a house — strengthen its lord" },
      { to: "/vedic", label: "Vedic Astrology Remedies — the hub and the nine grahas" },
      { to: "/vedic/navagraha", label: "Navagraha mantra — all nine mantras" },
    ],
  };
}

const GRAHA_NAME_BY_KEY = Object.fromEntries(GRAHAS.map((g) => [g.key, g.name]));

GUIDES["/vedic/houses"] = {
  heading: "How to Strengthen a House: Strengthen Its Lord",
  intro: [
    "The house-lord rule of Jyotish: a house is only as strong as the graha who rules it. Take the house you want to strengthen, find the sign on its cusp (in whole-sign houses, the sign counted from the Ascendant), take that sign's ruler — that graha is the house's lord — and strengthen the lord: his mantra, his weekday, his dana, his fast. The house is strengthened through him, never directly.",
    "Worked example — the 2nd house, of money, savings, speech and family. Leo Ascendant: the 2nd house is Virgo, whose lord is Mercury, so you strengthen Mercury — the Budha mantra on Wednesdays, moong and book dana, study. Aries Ascendant: the 2nd is Taurus, lord Venus — the Shukra remedies. Same house, different lord, different remedy.",
  ],
  sections: [
    {
      heading: "House lords for all twelve Ascendants (whole-sign Parashari table)",
      table: {
        caption: "Lord of each house (1–12) by Ascendant sign (whole-sign Jyotish)",
        headers: ["Ascendant", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"],
        rows: SIGNS.map((s, ascIdx) => [
          s.name,
          ...Array.from({ length: 12 }, (_, h) => GRAHA_NAME_BY_KEY[houseLord(ascIdx, h + 1)] ?? houseLord(ascIdx, h + 1)),
        ]),
      },
    },
    { heading: "Every house and its matters", list: HOUSES.map((h) => `House ${h.n} — ${h.matters}. ${h.example}`) },
    {
      heading: "The cautions",
      list: [
        "Dusthana lords (6, 8, 12) are strengthened by mantra and dana, rarely by gemstone.",
        "Gemstones follow the Ascendant: the Lagna lord's stone, or a friendly trikona or kendra lord's — never a dusthana or maraka lord's stone on a guess.",
        "Lord first, karaka second: marriage is the 7th lord, then Venus; career the 10th lord, then the Sun.",
        "Rahu and Ketu rule no sign in the Parashari scheme; the table uses the classical lords only.",
      ],
    },
  ],
  related: [
    { to: "/vedic", label: "Vedic Astrology Remedies — the hub" },
    { to: "/vedic/saturn", label: "Saturn remedies — the Shani mantra" },
    { to: "/vedic/jupiter", label: "Jupiter remedies — the Guru mantra" },
  ],
};

GUIDES["/vedic/navagraha"] = {
  heading: "Navagraha Mantra — All Nine Planet Mantras",
  intro: [
    "The nine grahas prayed to in order, Sun first and Ketu last. The set can be chanted every day: 9 or 11 times through, or one mala (108) of the whole cycle, in the morning, facing east.",
  ],
  sections: [
    {
      heading: "All nine Navagraha mantras in order",
      table: {
        caption: "Navagraha Vedic & Beej mantras with traditional BPHS japa counts",
        headers: ["Graha", "Sanskrit", "Vedic mantra", "Beej mantra", "Weekday", "BPHS japa"],
        rows: GRAHAS.map((g) => [g.name, g.sanskrit, g.mantra, g.beej, g.weekday, g.japa]),
      },
    },
    {
      heading: "Navagraha puja",
      paragraphs: [
        "In a Navagraha puja (Graha Shanti) the nine are offered their grains, cloths and flowers together. The hub table on this site is the puja list in brief: each graha's weekday, mantra, offering, gemstone and rudraksha from the Brihat Parashara Hora Shastra tradition.",
      ],
    },
  ],
  related: [
    { to: "/vedic", label: "Vedic Astrology Remedies — the hub" },
    { to: "/vedic/sade-sati", label: "Sade Sati remedies" },
  ],
};

GUIDES["/vedic/sade-sati"] = {
  heading: "Sade Sati Remedies",
  intro: [
    "Sade Sati is Saturn's transit through the sign before the natal Moon, the Moon's own sign, and the sign after — about two and a half years in each, seven and a half in all. It is not always bad: the texts judge it by Saturn's lordship for the Ascendant, the Moon's strength, and the ashtakavarga of the signs crossed. A yogakaraka Saturn can raise a chart in his seven years.",
  ],
  sections: [
    {
      heading: "The remedies",
      list: [
        "Mantra: Om Sham Shanaishcharaya Namah — 23,000 repetitions in the BPHS tradition; 108 on Saturdays through the period.",
        "Dana on Saturdays: black sesame, mustard oil, black urad, iron, dark cloth, and help given to the old, the poor and labourers.",
        "Vrata: Saturday fasting, one meal after sunset or a full fast.",
        "Hanuman worship on Saturdays — the Hanuman Chalisa is the classic shelter in Shani's periods.",
        "A mustard-oil lamp under a Peepal tree on Saturday evenings.",
        "Blue Sapphire (Neelam) only with the tradition's trial first — never on a guess.",
      ],
    },
  ],
  related: [
    { to: "/vedic/saturn", label: "Saturn remedies — the Shani mantra in full" },
    { to: "/vedic", label: "Vedic Astrology Remedies — the hub" },
  ],
};

// Extra in-content links for routes with no guide body (SEO push, Dec 17 2026):
const EXTRA_RELATED: Record<string, StaticLink[]> = {
  "/": [
    { to: "/clock", label: "Planetary hours calculator — the live astrological clock" },
    { to: "/runes", label: "Rune casting online — cast the Elder Futhark free" },
    { to: "/natal", label: "Natal chart & live transits — cast your birth chart" },
    { to: "/spells/love", label: "Love spell timing — candle, rune and sigil in the hour of Venus" },
    { to: "/sigil", label: "Sigil generator — turn an intention into a chaos sigil" },
    { to: "/launches", label: "Electional astrology calculator — find the best time to begin" },
  ],
  "/sky": [
    { to: "/clock", label: "Planetary Hours Calculator — the live astrological clock" },
    { to: "/natal", label: "Natal Chart & Live Transits — cast the chart this sky passes over" },
    { to: "/runes", label: "Rune Cast — cast the Elder Futhark free" },
  ],
  "/dignities/saturn": [{ to: "/vedic/saturn", label: "Saturn in Vedic astrology — Shani mantra and remedies (Jyotish)" }],
  "/dignities/jupiter": [{ to: "/vedic/jupiter", label: "Jupiter in Vedic astrology — Guru mantra and remedies (Jyotish)" }],
  "/dignities/mars": [{ to: "/vedic/mars", label: "Mars in Vedic astrology — Mangal mantra and remedies (Jyotish)" }],
  "/dignities/sun": [{ to: "/vedic/sun", label: "Sun in Vedic astrology — Surya mantra and remedies (Jyotish)" }],
  "/dignities/venus": [{ to: "/vedic/venus", label: "Venus in Vedic astrology — Shukra mantra and remedies (Jyotish)" }],
  "/dignities/mercury": [{ to: "/vedic/mercury", label: "Mercury in Vedic astrology — Budha mantra and remedies (Jyotish)" }],
  "/dignities/moon": [{ to: "/vedic/moon", label: "Moon in Vedic astrology — Chandra mantra and remedies (Jyotish)" }],
  "/spells/money": [
    { to: "/spells/love", label: "Love Spell Timing — a working in the hour of Venus" },
    { to: "/clock", label: "Planetary Hours Calculator — find the next fit hour" },
    { to: "/runes", label: "Rune Cast — a second witness for the working" },
  ],
};

const STATIC_STYLE = `<style>
.cm-static{max-width:52rem;margin:0 auto;padding:1.25rem 1rem 2rem;font-family:Georgia,'Times New Roman',serif;line-height:1.65;color:#1c1917}
.cm-static nav ul,.cm-static footer ul{list-style:none;padding:0;margin:.25rem 0 1rem;display:flex;flex-wrap:wrap;gap:.35rem .9rem}
.cm-static a{color:#7c2d12;text-underline-offset:2px}
.cm-static h1{font-size:1.7rem;line-height:1.25;margin:.5rem 0}
.cm-static h2{font-size:1.25rem;margin:1.6rem 0 .4rem}
.cm-static h3{font-size:1.05rem;margin:1.2rem 0 .3rem}
.cm-static .cm-lede{font-size:1.08rem}
.cm-static table{width:100%;border-collapse:collapse;margin:1rem 0;font-size:.9rem}
.cm-static th,.cm-static td{border-bottom:1px solid #d6d3d1;padding:.4rem .5rem;text-align:left;vertical-align:top}
.cm-static th{border-bottom:2px solid #78716c;font-weight:700}
.cm-static footer{border-top:1px solid #d6d3d1;margin-top:2.5rem;padding-top:1rem}
.cm-static footer h2{font-size:1rem;margin:1rem 0 .2rem}
</style>`;

function linkList(paths: string[]): string {
  return `<ul>${paths
    .map((p) => `<li><a href="${esc(p)}">${esc(labelFor(p))}</a></li>`)
    .join("")}</ul>`;
}

function relatedBlock(links: StaticLink[]): string {
  if (!links.length) return "";
  return `<h2>Keep exploring</h2><ul>${links
    .map((l) => `<li><a href="${esc(l.to)}">${esc(l.label)}</a></li>`)
    .join("")}</ul>`;
}

function tableHtml(t: GuideTable): string {
  const cap = t.caption ? `<caption>${esc(t.caption)}</caption>` : "";
  const head = `<thead><tr>${t.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>`;
  const body = `<tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>`;
  return `<table>${cap}${head}${body}</table>`;
}

function guideHtml(guide: Guide): string {
  const parts: string[] = [`<h2>${esc(guide.heading)}</h2>`];
  for (const p of guide.intro) parts.push(`<p>${esc(p)}</p>`);
  for (const s of guide.sections) {
    if (s.heading) parts.push(`<h3>${esc(s.heading)}</h3>`);
    for (const p of s.paragraphs ?? []) parts.push(`<p>${esc(p)}</p>`);
    if (s.list) parts.push(`<ul>${s.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>`);
    if (s.table) parts.push(tableHtml(s.table));
  }
  parts.push(relatedBlock(guide.related));
  return parts.join("\n");
}

function pressHtml(path: string): string {
  if (path === "/press") {
    const items = PRESS.map(
      (item) =>
        `<h3><a href="/press/${esc(item.slug)}">${esc(item.title)}</a></h3><p>${esc(item.date)} — ${esc(item.excerpt)}</p>`,
    ).join("\n");
    return `<h2>All press releases</h2>\n${items}`;
  }
  const m = /^\/press\/([^/]+)$/.exec(path);
  if (!m) return "";
  const item = PRESS.find((x) => x.slug === m[1]);
  if (!item) return "";
  const parts = [
    `<p>${esc(item.dateline)}, ${esc(item.date)} — ${esc(item.excerpt)}</p>`,
    ...item.body.map((p) => `<p>${esc(p)}</p>`),
  ];
  const links = item.links ?? [];
  parts.push(
    relatedBlock(
      links.length
        ? links
        : [
            { to: "/clock", label: "The Shield Astrological Clock, live" },
            { to: "/launches", label: "Launch Elections — elect the hour to begin" },
            { to: "/press", label: "All press releases" },
          ],
    ),
  );
  return parts.join("\n");
}

/** Rich static HTML for routes without a GUIDES entry, derived directly from the site's data modules. */
function extraBodyHtml(path: string): string {
  if (path === "/") {
    const faqItems = HOME_FAQ.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("\n");
    return [
      `<p>In every village there was one who kept the old arts — reading the stars, casting the runes, and knowing the hour to act. The Cunning Man makes those arts free for all: Renaissance astrology, Vedic remedies (Jyotish), chaos magic, and the Elder Futhark, computed live in your browser. No coin asked. No account. No gate.</p>`,
      `<h2>The Free Arts</h2>`,
      `<ul>`,
      `<li><a href="/clock">Shield Astrological Clock &amp; Planetary Hours Calculator</a> — Ascendant, Regiomontanus houses, essential dignities, planetary hours and Moon phase, recomputed every second for your horizon.</li>`,
      `<li><a href="/sky">Session Sky</a> — Inspect the traditional sky across any time window up to 48 hours: essential dignities, planetary hours, and Moon ingresses.</li>`,
      `<li><a href="/natal">Natal Chart &amp; Live Transits</a> — Cast your natal chart once (stored only in your browser) and watch live transits aspect it with verbatim testimony from Lilly, Ptolemy, Bonatti and Ramesey.</li>`,
      `<li><a href="/synastry">Synastry Chart Calculator</a> — Weigh two birth moments by the classical doctrine of sympathy and antipathy.</li>`,
      `<li><a href="/launches">Electional Astrology Calculator (Launch Elections)</a> — Scan the next seven days for the strongest hours to begin and the hours best avoided.</li>`,
      `<li><a href="/sigil">Chaos Sigil Engine</a> — Turn an intention into a chaos magic sigil using Austin Osman Spare's letter-reduction method.</li>`,
      `<li><a href="/runes">Elder Futhark Rune Cast</a> — Cast one lot for counsel or the three-Norn spread from all twenty-four staves.</li>`,
      `<li><a href="/vedic">Vedic Astrology Remedies (Jyotish)</a> — Classical upayas (mantras, dana, fasting, gemstones and rudraksha) for all nine grahas and twelve houses.</li>`,
      `<li><a href="/spells/love">Love Spell Timing</a> &amp; <a href="/spells/money">Money Spell Timing</a> — Traditional planetary-hour workings for Venus and Jupiter.</li>`,
      `</ul>`,
      `<h2>The Four Traditions</h2>`,
      `<p><strong>Renaissance Astrology:</strong> The art of William Lilly, Ficino, and the shield chart — tropical zodiac, Regiomontanus houses, essential dignities, planetary days and hours, and electional timing.</p>`,
      `<p><strong>Vedic Remedies (Jyotish):</strong> Kept separate in its own classical tradition from Brihat Parashara Hora Shastra — mantra, dana, vrata, gemstones, and the house-lord rule.</p>`,
      `<p><strong>Chaos Magic:</strong> Pragmatic sigil work by Austin Osman Spare's letter-reduction method, charged in gnosis and released.</p>`,
      `<p><strong>The Runes:</strong> All twenty-four Elder Futhark staves cast without replacement for a single lot or the three-Norn spread.</p>`,
      `<h2>Frequently Asked Questions</h2>`,
      faqItems,
    ].join("\n");
  }

  if (path === "/sky") {
    return [
      `<p>Session Sky maps the traditional sky across any time window you choose (up to 48 hours), for any city or coordinate pair, displayed in any timezone. Everything computes locally in your browser for study and entertainment.</p>`,
      `<h2>What Session Sky computes across your window</h2>`,
      `<ul>`,
      `<li><strong>Essential dignities of the seven classical planets:</strong> Domicile, exaltation, triplicity, Egyptian term, face, detriment, fall, and peregrine status at window start, plus any sign ingresses during the window.</li>`,
      `<li><strong>Every planetary day and planetary hour:</strong> Unequal sunrise-to-sunset daytime hours and sunset-to-sunrise nighttime hours in Chaldean order, with exact start and end times in your chosen timezone.</li>`,
      `<li><strong>Moon phase, sign, lunar mansion &amp; aspects:</strong> Void-of-course stretches, applying Ptolemaic aspects, and exact quarter/ingress timestamps inside the window.</li>`,
      `</ul>`,
    ].join("\n");
  }

  if (path === "/natal") {
    return [
      `<p>Cast a traditional Renaissance natal chart (tropical zodiac, Regiomontanus houses, seven classical planets, Egyptian terms) and watch live transits aspect your birth placements in real time. Your birth data stays in your browser's local storage and is never sent to any server.</p>`,
      `<h2>What the Natal &amp; Live Transits tool shows</h2>`,
      `<ul>`,
      `<li><strong>Full traditional natal placements:</strong> Sign, exact degree, house, sect (day or night chart), and William Lilly's essential dignity score for Sun, Moon, Mercury, Venus, Mars, Jupiter, and Saturn.</li>`,
      `<li><strong>Live applying &amp; separating transits:</strong> Real-time orb tracking and exact-hit dates for all five Ptolemaic aspects (conjunction 8°, sextile 5°, square 6°, trine 7°, opposition 8°).</li>`,
      `<li><strong>Primary-source testimony:</strong> Verbatim public-domain citations from William Lilly (Christian Astrology, 1647), Claudius Ptolemy (Tetrabiblos), Guido Bonatti (146 Considerations), and William Ramesey (Astrologia Restaurata, 1653).</li>`,
      `</ul>`,
      relatedBlock([
        { to: "/clock", label: "Planetary Hours Calculator — live Shield Clock" },
        { to: "/synastry", label: "Synastry Chart Calculator — compare two birth charts" },
        { to: "/dignities", label: "Dignities and Correspondences — Lilly's essential dignity table" },
        { to: "/charts", label: "Charts — public-figure natal studies read by Lilly's rules" },
      ]),
    ].join("\n");
  }

  if (path === "/void-of-course-moon") {
    return [
      `<p>Check live whether the Moon is void of course right now in your local time zone using William Lilly's classical sign-boundary rule (Sun through Saturn, Ptolemaic aspects), view the next 14 days of void-of-course Moon windows, and download a free 30-day .ics calendar for Google Calendar, Apple Calendar, or Outlook.</p>`,
      `<h2>How classical Void-of-Course Moon works</h2>`,
      `<p>In William Lilly's Christian Astrology (1647), the Moon is void of course after completing her last applying Ptolemaic aspect (conjunction, sextile, square, trine, or opposition) before leaving her current zodiac sign. Traditional electional astrologers avoid launching new businesses or signing contracts during void windows, while noting Lilly's exception that the Moon performs somewhat in Taurus, Cancer, Sagittarius, and Pisces.</p>`,
      relatedBlock([
        { to: "/launches", label: "Electional Astrology Calculator — find the best time to start a business" },
        { to: "/horary", label: "Free Horary Astrology Calculator — Lilly strictures & shield chart" },
        { to: "/clock", label: "Planetary Hours Calculator — live Shield Clock" },
      ]),
    ].join("\n");
  }

  if (path === "/horary") {
    return [
      `<p>Free traditional horary astrology calculator: cast a Regiomontanus horary shield chart for the exact moment of your question, check all six of William Lilly's Strictures Before Judgement (Christian Astrology, 1647), and identify the Querent (1st house) and Quesited house significators automatically in your browser.</p>`,
      `<h2>What this horary calculator checks</h2>`,
      `<ul>`,
      `<li><strong>Lilly's Strictures Before Judgement:</strong> Ascendant under 3° (too early) or over 27° (too late), Void-of-Course Moon, Moon in the Via Combusta (15° Libra–15° Scorpio), Saturn in the 1st or 7th house, and planetary hour radicality agreement.</li>`,
      `<li><strong>House Significators:</strong> Automatic ruler lookup for 2nd (money), 4th (home), 5th (romance), 6th (health/staff), 7th (partner/lawsuit), 9th (travel/study), 10th (career/business), and 11th (hopes/profits) houses, plus applying/separating aspects.</li>`,
      `</ul>`,
      relatedBlock([
        { to: "/void-of-course-moon", label: "Void of Course Moon Today — live status & 30-day .ics calendar" },
        { to: "/launches", label: "Electional Astrology Calculator — best day to start a business" },
        { to: "/profections", label: "Annual Profections Calculator — Hellenistic Time Lord" },
      ]),
    ].join("\n");
  }

  if (path === "/profections") {
    return [
      `<p>Free Hellenistic Annual Profections calculator (Vettius Valens, Anthology): advance your Rising Sign one whole-sign house per birthday year to find your active Profected House, Lord of the Year (Time Lord), natal dignity score, live classical sky transits to your Time Lord, and complete 12-year profection schedule.</p>`,
      `<h2>How Annual Profections work</h2>`,
      `<p>At ages 0, 12, 24, 36, 48, and 60 you are in a 1st-house profection year ruled by your Ascendant ruler. Each birthday moves one whole-sign house forward—(age mod 12) + 1—activating that house's life topics and elevating its traditional domicile ruler (Sun through Saturn) as Lord of the Year.</p>`,
      relatedBlock([
        { to: "/natal", label: "Natal Chart & Live Transits — cast your birth chart" },
        { to: "/horary", label: "Free Horary Astrology Calculator — cast a chart for one question" },
        { to: "/dignities", label: "Dignities and Correspondences — Lilly's essential dignity table" },
      ]),
    ].join("\n");
  }

  if (path === "/spells/love" || path === "/spells/money") {
    const isLove = path === "/spells/love";
    const planet = isLove ? "Venus" : "Jupiter";
    const day = isLove ? "Friday" : "Thursday";
    const runesText = isLove ? "Gebo (union and equal gift), Kenaz (warmth), Wunjo (shared joy)" : "Fehu (wealth in motion), Jera (harvest in season), Othala (lasting estate)";
    const candle = isLove ? "green or rose candle" : "deep blue, purple, or green candle";
    return [
      `<p>This page computes the next fit hours of ${planet} for your location live in the browser — avoiding hours when the Moon is void of course or severely afflicted — and pairs the timing with a simple traditional candle, rune, and chaos sigil working. Offered for study and entertainment.</p>`,
      `<h2>Timing the working: ${day} and the hour of ${planet}</h2>`,
      `<p>In classical planetary magic, ${day} is the day of ${planet}, and the first hour after local sunrise on ${day} belongs to ${planet} — as do recurring ${planet} hours throughout the week in the Chaldean sequence. Waxing Moon periods are traditionally chosen for increase and drawing in, avoiding void-of-course Moon stretches.</p>`,
      `<h2>Three-part traditional method (candle, rune &amp; sigil)</h2>`,
      `<ol>`,
      `<li><strong>Prepare the hour:</strong> Wait for the next elected ${planet} hour shown above for your city or coordinates, with a ${candle}.</li>`,
      `<li><strong>Draw a witness rune:</strong> Cast from the Elder Futhark (${runesText}) on the <a href="/runes">Rune Cast</a> page.</li>`,
      `<li><strong>Distill and charge a sigil:</strong> Write one present-tense statement of intent in the <a href="/sigil">Chaos Sigil Engine</a>, focus on the glyph at the chosen hour, then put it away and out of mind.</li>`,
      `</ol>`,
      relatedBlock([
        { to: "/clock", label: `Planetary Hours Calculator — check live ${planet} hours` },
        { to: "/sigil", label: "Chaos Sigil Engine — distill your statement of intent" },
        { to: "/runes", label: "Elder Futhark Rune Cast — draw a witness stave" },
        { to: isLove ? "/dignities/venus" : "/dignities/jupiter", label: `${planet}'s classical significations in Lilly (1647)` },
      ]),
    ].join("\n");
  }

  if (path === "/dignities") {
    const rows = signDignities();
    const tbl: GuideTable = {
      caption: "William Lilly's Table of Essential Dignities (Christian Astrology, 1647, p. 104 — Egyptian terms)",
      headers: ["Sign", "House (Domicile)", "Exaltation", "Triplicity (Day / Night)", "Detriment", "Fall"],
      rows: rows.map((r) => [
        SIGN_LABEL[r.sign],
        PLANET_LABEL[r.house],
        r.exaltation ? `${PLANET_LABEL[r.exaltation.planet]}${r.exaltation.degree !== undefined ? ` ${r.exaltation.degree}°` : ""}` : "—",
        `${PLANET_LABEL[r.triplicity.day]} / ${PLANET_LABEL[r.triplicity.night]}`,
        PLANET_LABEL[r.detriment],
        r.fall ? PLANET_LABEL[r.fall] : "—",
      ]),
    };
    const planetItems = PLANET_CATALOGS.map(
      (c) => `<li><a href="${esc(planetPath(c.key))}">${esc(c.name)} (${esc(c.chapter)}, ${esc(c.pages)})</a> — Day: ${esc(c.day)}; also called ${esc(c.alternateName.join(", "))}.</li>`,
    ).join("");
    return [
      `<p>${esc(DIGNITIES_SUBTITLE)}</p>`,
      `<p><em>${esc(DISCLAIMER)}</em></p>`,
      `<h2>Essential Dignities Table (Seven Classical Planets)</h2>`,
      tableHtml(tbl),
      `<h2>Lilly's Seven Planet Chapters (Book 1, 1647)</h2>`,
      `<ul>${planetItems}</ul>`,
    ].join("\n");
  }

  if (/^\/dignities\/[a-z]+$/.test(path)) {
    const c = planetFromPath(path);
    if (c) {
      const entries = c.entries
        .map((e) => `<h3>${esc(e.heading)} (p. ${e.page})</h3><p>${esc(e.text)}</p>`)
        .join("\n");
      return [
        `<p>Source: ${esc(LILLY_LABEL)}, Book 1, ${esc(c.chapter)}, ${esc(c.pages)}. Also called: ${esc(c.alternateName.join(", "))}. Planetary day: ${esc(c.day)}. <em>${esc(DISCLAIMER)}</em></p>`,
        `<h2>Significations from William Lilly (1647)</h2>`,
        entries,
      ].join("\n");
    }
  }

  if (path === "/library") {
    const books = LIBRARY_BOOKS.map(
      (b) => `<h3><a href="${esc(bookPath(b.id))}">${esc(b.title)}</a> — ${esc(b.author)} (${esc(b.yearLabel)})</h3><p>${esc(b.note)} ${b.scanNote ? esc(b.scanNote) : ""}</p>`,
    ).join("\n");
    const facets = LIBRARY_TERMS.map((t) => `<li><strong>${esc(t.name)}:</strong> ${esc(t.definition)}</li>`).join("");
    return [
      `<p>${esc(LIBRARY_SUBTITLE)}</p>`,
      `<h2>Cited Classical Works</h2>`,
      books,
      `<h2>Library Facets</h2>`,
      `<ul>${facets}</ul>`,
    ].join("\n");
  }

  if (/^\/library\/[a-z-]+$/.test(path)) {
    const b = bookFromPath(path);
    if (b) {
      const by = b.translator ? `${b.author}, translated by ${b.translator}` : b.author;
      return [
        `<p><strong>Author:</strong> ${esc(by)} · <strong>Year:</strong> ${esc(b.yearLabel)} · <strong>Facet:</strong> ${esc(b.facet)}.</p>`,
        `<p>${esc(b.note)}</p>`,
        b.scanNote ? `<p>${esc(b.scanNote)}</p>` : "",
        `<p>This is a metadata study page in The Cunning Man library; no full text is hosted here. Public-domain source: <a href="${esc(b.url)}">${esc(b.url)}</a>.</p>`,
        relatedBlock([
          { to: "/library", label: "All books in the Library" },
          { to: "/dignities", label: "Dignities and Correspondences — Lilly's tables" },
          { to: "/natal", label: "Natal Chart & Live Transits — see verbatim citations live" },
        ]),
      ].join("\n");
    }
  }

  if (path === "/charts") {
    const figs = CHART_FIGURES.map(
      (f) => `<h3><a href="${esc(figurePath(f.slug))}">${esc(f.name)}</a> (Rodden ${esc(f.roddenRating)})</h3><p>Born ${esc(f.birthDate)} at ${esc(f.birthTimeText)} ${esc(f.tzAbbr)}, ${esc(f.placeName)}, ${esc(f.placeRegion)}. Data source: Astro-Databank (${esc(f.dataSource)}).</p>`,
    ).join("\n");
    return [
      `<p>${esc(SITE_INTRO)}</p>`,
      `<p>${esc(CHARTS_SUBTITLE)}</p>`,
      `<p>${esc(SCORE_NOTE)}</p>`,
      `<h2>Public-Figure Natal Chart Studies</h2>`,
      figs,
    ].join("\n");
  }

  if (/^\/charts\/[a-z0-9-]+$/.test(path)) {
    const f = figureFromPath(path);
    if (f) {
      const chart = figureChart(f);
      const reads = figureReads(chart);
      const tbl: GuideTable = {
        caption: `${f.name} — seven classical planets scored by Lilly's essential dignities (${chart.sect} chart)`,
        headers: ["Planet", "Position", "Essential dignity", "Lilly score"],
        rows: reads.map((r) => [r.name, r.position, r.condition, r.score > 0 ? `+${r.score}` : String(r.score)]),
      };
      return [
        `<p>${esc(SITE_INTRO)}</p>`,
        `<p><strong>Birth data (Astro-Databank, Rodden rating ${esc(f.roddenRating)}):</strong> ${esc(f.birthDate)}, ${esc(f.birthTimeText)} ${esc(f.tzAbbr)}, ${esc(f.placeName)}, ${esc(f.placeRegion)} (${esc(f.latLongText)}). Chart sect: ${esc(chart.sect)} chart.</p>`,
        f.dataNote ? `<p>${esc(f.dataNote)}</p>` : "",
        f.patternNote ? `<p>${esc(f.patternNote)}</p>` : "",
        `<h2>Planetary Positions &amp; Essential Dignities</h2>`,
        tableHtml(tbl),
        `<p>${esc(SCORE_NOTE)}</p>`,
        relatedBlock([
          { to: "/charts", label: "All public-figure natal chart studies" },
          { to: "/natal", label: "Cast your own Natal Chart & Live Transits" },
          { to: "/dignities", label: "Lilly's Table of Essential Dignities" },
        ]),
      ].join("\n");
    }
  }

  if (path === "/articles") {
    const figs = CHART_FIGURES.map(
      (f) => `<li><a href="${esc(figurePath(f.slug))}">${esc(f.name)} — Natal Chart Study (Rodden ${esc(f.roddenRating)})</a></li>`,
    ).join("");
    return [
      `<p>${esc(ARTICLES_SUBTITLE)}</p>`,
      `<h2>Editorial Beats</h2>`,
      `<ul>`,
      `<li><strong>Astro Celebrity (<a href="/charts">/charts</a>):</strong> Natal chart studies of public figures using Astro-Databank birth data and William Lilly's essential dignities.</li>`,
      `<li><strong>Businesses:</strong> Historical founding-chart studies (forthcoming).</li>`,
      `<li><strong>Magic &amp; Occult:</strong> Primary-source historical studies of Renaissance planetary magic, runes, and sigils (forthcoming).</li>`,
      `</ul>`,
      `<h2>Published Studies</h2>`,
      `<ul>${figs}</ul>`,
    ].join("\n");
  }

  if (path === "/about") {
    return [
      `<p>A free public grimoire of the old village arts: Renaissance astrology, chaos magic, and the Elder Futhark runes, computed live in your browser. No coin asked, no account, no gate. For entertainment &amp; study. Not financial, medical, or legal advice.</p>`,
      `<h2>Who runs it</h2>`,
      `<p>The Cunning Man is run by ${esc(OPERATOR_NAME)}.</p>`,
      `<h2>Method</h2>`,
      `<p>The art of Lilly and the masters of the shield chart: tropical zodiac, geocentric positions, Regiomontanus houses, essential dignities with Egyptian terms, planetary days and hours, and elections for the fit moment. Nothing on this site is a trading signal, a price or financial advice.</p>`,
    ].join("\n");
  }

  if (path === "/contact") {
    return [
      `<p>For entertainment &amp; study. Not financial, medical, or legal advice.</p>`,
      `<h2>How to reach us</h2>`,
      `<p>Write to <a href="mailto:support@archaic-yames.uk">support@archaic-yames.uk</a> with questions about the site or personal readings. Personal human-written readings live at <a href="https://archaic-yames.uk/?utm_source=cunning&amp;utm_medium=contact&amp;utm_campaign=readings">archaic-yames.uk</a>. The site is run by ${esc(OPERATOR_NAME)}.</p>`,
    ].join("\n");
  }

  if (path === "/privacy") {
    return [
      `<p>What The Cunning Man stores and sends. There is no account, no sign-up and no fee.</p>`,
      `<h2>What stays in your browser</h2>`,
      `<p>Your chosen location is saved locally under cunning-man:location, and any saved natal chart stays in your browser under cunning-man:natal. Neither is sent to our servers. All charts, sigils, rune casts, and spell timings compute locally in your browser.</p>`,
      `<h2>What is sent to others</h2>`,
      `<p>City search on the natal and Session Sky pages sends your query to OpenStreetMap Nominatim (nominatim.openstreetmap.org). Fonts load from Google Fonts, and the site is hosted on Vercel with Vercel Web Analytics and Microsoft Clarity (clarity.ms) for anonymized interaction analytics. No personal birth chart data is collected.</p>`,
    ].join("\n");
  }

  return "";
}

function faqHtml(path: string): string {
  const items = pageFaq(path);
  if (!items || items.length === 0) return "";
  const body = items.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("\n");
  return `<h2>Frequently Asked Questions</h2>\n${body}`;
}

/** Static body HTML for one route, injected into #root at pre-render time. */
export function staticBodyHtml(rawPath: string): string {
  const path = rawPath.replace(/\/+$/, "") || "/";
  const meta = pageMeta(path);
  const title = cleanTitle(path);
  const nav = `<header><nav aria-label="Main"><ul>${MAIN_NAV_PATHS.map(
    (p) => `<li><a href="${esc(p)}">${esc(p === "/" ? "Home" : labelFor(p))}</a></li>`,
  ).join("")}</ul></nav></header>`;
  const main = [
    `<main>`,
    `<h1>${esc(title)}</h1>`,
    `<p class="cm-lede">${esc(meta.description)}</p>`,
    GUIDES[path] ? guideHtml(GUIDES[path]) : extraBodyHtml(path),
    EXTRA_RELATED[path] ? relatedBlock(EXTRA_RELATED[path]) : "",
    pressHtml(path),
    faqHtml(path),
    `</main>`,
  ].join("\n");
  const footer = `<footer><h2>Explore The Cunning Man</h2>${SITE_INDEX.map(
    (s) => `<h3>${esc(s.heading)}</h3>${linkList(s.paths)}`,
  ).join("")}</footer>`;
  return `${STATIC_STYLE}\n<div class="cm-static">\n${nav}\n${main}\n${footer}\n</div>`;
}

/** Word count of a guide's text (for the 600–1,000 word guide bar). */
export function guideWordCount(path: string): number {
  const g = GUIDES[path];
  if (!g) return 0;
  const text = [
    g.heading,
    ...g.intro,
    ...g.sections.flatMap((s) => [
      s.heading ?? "",
      ...(s.paragraphs ?? []),
      ...(s.list ?? []),
      ...(s.table ? [s.table.caption ?? "", ...s.table.headers, ...s.table.rows.flat()] : []),
    ]),
  ].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}
