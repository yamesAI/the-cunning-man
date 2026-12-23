// Classical Horary Astrology helpers: William Lilly's Strictures Before Judgement
// (Christian Astrology, 1647, Book II, pp. 121-123) and house significator lookup.

import type { ChartData, BodyInfo } from "@/astro/engine";
import { norm360 } from "@/astro/format";
import { PLANET_LABEL, SIGNS, SIGN_LABEL, type PlanetKey, type SignKey } from "@/astro/constants";
import { RULER, TRIPLICITY, ELEMENT_OF } from "@/astro/traditional";

export interface HoraryStricture {
  id: string;
  label: string;
  triggered: boolean;
  detail: string;
  source: string;
}

export interface HoraryTopic {
  house: number;
  label: string;
  examples: string;
}

export const HORARY_TOPICS: HoraryTopic[] = [
  { house: 7, label: "7th House — Love, Partner, Lawsuit or Opponent", examples: "Will we get back together? Will I win the dispute? Should I sign with this partner?" },
  { house: 2, label: "2nd House — Money, Income & Movable Goods", examples: "Will I get paid? Is this purchase worth the price? Will my income rise?" },
  { house: 10, label: "10th House — Career, Business & Promotion", examples: "Will I get the job? Will this business succeed? Should I take the promotion?" },
  { house: 4, label: "4th House — Home, Real Estate & Family Roots", examples: "Will I buy or rent this house? Should I move? What is the end of the matter?" },
  { house: 5, label: "5th House — Romance, Children & Creative Speculation", examples: "Will this date go somewhere? Will the creative venture take off?" },
  { house: 6, label: "6th House — Daily Work, Staff & Minor Illness", examples: "Should I hire this person? Will the condition clear up soon?" },
  { house: 9, label: "9th House — Travel, Study, Publishing & Law", examples: "Will the visa or application pass? Should I publish or study abroad?" },
  { house: 11, label: "11th House — Hopes, Friends & Client Profits", examples: "Will the deal bring the profit I hope for? Can I trust this ally?" },
];

export function signOfLon(lon: number): SignKey {
  return SIGNS[Math.floor(norm360(lon) / 30)];
}

export function degOfLon(lon: number): number {
  return norm360(lon) % 30;
}

export function evaluateStrictures(chart: ChartData, isMoonVoc: boolean): HoraryStricture[] {
  const ascSign = signOfLon(chart.asc);
  const ascDeg = degOfLon(chart.asc);
  const ascRuler = RULER[ascSign];
  const moon = chart.bodies.find((b) => b.key === "moon");
  const saturn = chart.bodies.find((b) => b.key === "saturn");

  // Via Combusta: 15° Libra (195°) to 15° Scorpio (225°)
  const moonLon = moon ? norm360(moon.lon) : 0;
  const inViaCombusta = moonLon >= 195 && moonLon <= 225;

  // Radicality by planetary hour (Lilly CA p. 121): hour ruler = asc ruler, or same triplicity
  const hourRuler = chart.curHour?.ruler ?? chart.rulerOfDay;
  const ascElem = ELEMENT_OF[ascSign];
  const [dayTrip, nightTrip] = TRIPLICITY[ascElem];
  const samePlanet = hourRuler === ascRuler;
  const sameTriplicity = hourRuler === dayTrip || hourRuler === nightTrip;
  const radical = samePlanet || sameTriplicity;

  return [
    {
      id: "asc-early",
      label: "Ascendant under 3° (too early)",
      triggered: ascDeg < 3,
      detail:
        ascDeg < 3
          ? `Ascendant is at ${ascDeg.toFixed(1)}° ${SIGN_LABEL[ascSign]}. Lilly warns the matter is not yet ripe or too young to judge firmly.`
          : `Clear — Ascendant is at ${ascDeg.toFixed(1)}° ${SIGN_LABEL[ascSign]} (past 3°).`,
      source: "Lilly, Christian Astrology (1647), p. 121",
    },
    {
      id: "asc-late",
      label: "Ascendant over 27° (too late)",
      triggered: ascDeg > 27,
      detail:
        ascDeg > 27
          ? `Ascendant is at ${ascDeg.toFixed(1)}° ${SIGN_LABEL[ascSign]}. The matter may already be decided or past the point of turning.`
          : `Clear — Ascendant is at ${ascDeg.toFixed(1)}° ${SIGN_LABEL[ascSign]} (below 27°).`,
      source: "Lilly, Christian Astrology (1647), p. 121",
    },
    {
      id: "moon-voc",
      label: "Moon Void of Course",
      triggered: isMoonVoc,
      detail: isMoonVoc
        ? `The Moon (${moon ? SIGN_LABEL[moon.sign] : ""}) makes no major classical aspect before changing sign — Lilly writes "events go hardly on" (less impeded in Taurus, Cancer, Sagittarius, or Pisces).`
        : "Clear — the Moon still applies to a classical planet before leaving her sign.",
      source: "Lilly, Christian Astrology (1647), p. 112 & 122",
    },
    {
      id: "via-combusta",
      label: "Moon in the Via Combusta (15° Libra – 15° Scorpio)",
      triggered: inViaCombusta,
      detail: inViaCombusta
        ? `The Moon stands at ${moon ? `${moon.deg}° ${SIGN_LABEL[moon.sign]}` : ""}, inside the Burned Way — traditionally a sign of turmoil or erratic outcomes.`
        : `Clear — the Moon is at ${moon ? `${moon.deg}° ${SIGN_LABEL[moon.sign]}` : ""}, outside the Via Combusta.`,
      source: "Bonatti & Lilly, p. 122",
    },
    {
      id: "saturn-angle",
      label: "Saturn in the 1st or 7th House",
      triggered: saturn?.house === 1 || saturn?.house === 7,
      detail:
        saturn?.house === 1
          ? `Saturn stands in the 1st house (${saturn.retro ? "retrograde" : "direct"}): Lilly warns the matter seldom ends cleanly without delay or heaviness.`
          : saturn?.house === 7
            ? "Saturn stands in the 7th house: classical caution that the astrologer's judgement may be clouded or the other party obstructs."
            : `Clear — Saturn is in house ${saturn?.house ?? "?"}.`,
      source: "Lilly, Christian Astrology (1647), p. 122",
    },
    {
      id: "radicality",
      label: "Hour-Ruler Radicality Agreement",
      triggered: !radical,
      detail: radical
        ? `Radical — planetary hour ruler ${PLANET_LABEL[hourRuler]} agrees with Ascendant ruler ${PLANET_LABEL[ascRuler]} (${samePlanet ? "same planet" : `${ascElem} triplicity`}).`
        : `Planetary hour ruler (${PLANET_LABEL[hourRuler]}) differs from Ascendant ruler (${PLANET_LABEL[ascRuler]}) and its triplicity; proceed carefully and verify the chart describes the question.`,
      source: "Lilly, Christian Astrology (1647), p. 121",
    },
  ];
}

export function bodyByKey(chart: ChartData, key: PlanetKey): BodyInfo | undefined {
  return chart.bodies.find((b) => b.key === key);
}
