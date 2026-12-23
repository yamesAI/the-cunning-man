// Plain-text answers under the live clock (Ranked Batch 2, Dec 21 2026):
// the three exact questions people search, answered in words on the page —
// the live hour and the Moon's void state named from the same chart the
// shield draws. Traditional doctrine only: seven planets, Ptolemaic
// aspects, whole-sign tradition as the site states it.

import { Link } from "react-router";
import type { ChartData } from "@/astro/engine";
import { PLANET_LABEL, SIGN_LABEL, type PlanetKey } from "@/astro/constants";
import { angleDiff, fmtDur, fmtTimeTz } from "@/astro/format";
import { aspectName } from "@/astro/election";

const PTOLEMAIC = [0, 60, 90, 120, 180];

// The Moon's next perfecting Ptolemaic aspect before she leaves her sign —
// the same test the election scanner runs. Null means void of course.
function moonRoad(chart: ChartData) {
  const moon = chart.bodies.find((b) => b.key === "moon");
  if (!moon || moon.speed <= 0) return null;
  const degLeft = 30 - (moon.lon % 30);
  let best: { other: PlanetKey; angle: number; x: number } | null = null;
  const STEP = 0.25;
  for (const p of chart.bodies) {
    if (p.key === "moon") continue;
    const ratio = p.speed / moon.speed;
    let prevG = angleDiff(moon.lon, p.lon);
    for (let x = STEP; x <= degLeft + 1e-9; x += STEP) {
      const g = prevG + angleDiff(angleDiff(moon.lon + x, p.lon + ratio * x), prevG);
      const lo = Math.min(prevG, g);
      const hi = Math.max(prevG, g);
      for (const a of PTOLEMAIC) {
        for (let k = -1; k <= 1; k++) {
          const goal = a + 360 * k;
          if (goal > lo && goal <= hi && (!best || x < best.x)) {
            best = { other: p.key, angle: a, x };
          }
        }
      }
      prevG = g;
    }
  }
  return { moon, degLeft, next: best };
}

const ordinal = (n: number) =>
  n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`;

const H2 = "text-xl font-bold font-display mt-8 mb-2";
const P = "text-[15px] leading-relaxed mb-3";
const Q = "font-bold";

export function ClockQuestions({
  chart,
  locName,
}: {
  chart: ChartData;
  locName: string;
}) {
  const { curHour, hourOfDay, rulerOfDay } = chart;
  const road = moonRoad(chart);
  const ingressMs = road ? (road.degLeft / road.moon.speed) * 86400000 : 0;
  return (
    <section
      aria-label="Questions the clock answers"
      className="max-w-6xl mx-auto px-4 py-6 font-ui text-ink"
    >
      <h2 className={H2}>What planetary hour is it right now?</h2>
      {curHour ? (
        <p className={P}>
          Right now, for {locName}, it is the <strong>hour of {PLANET_LABEL[curHour.ruler]}</strong>
          {hourOfDay
            ? <> — the {ordinal(hourOfDay.n)} hour of the {hourOfDay.isDay ? "day" : "night"}</>
            : null}
          , running {fmtTimeTz(curHour.start, chart.tzName)} to {fmtTimeTz(curHour.end, chart.tzName)}.
          Today is the day of {PLANET_LABEL[rulerOfDay]}. The hour ruler colours the hour:
          start the work that fits the ruler, and let the rest wait for its own hour.
        </p>
      ) : (
        <p className={P}>
          The clock above names the current planetary hour for your place, recomputed every second.
        </p>
      )}
      <p className={P}>
        <span className={Q}>How do planetary hours work?</span> The day is not cut into equal
        hours. The stretch from sunrise to sunset is divided into twelve parts — the hours of
        the day — and the stretch from sunset to the next sunrise into twelve more, the hours
        of the night. Each hour is ruled by one of the seven planets, and the work of the hour
        takes its colour from its ruler: Venus's hour for love and art, Jupiter's for money and
        favour, Mercury's for study, writing and messages, the Moon's for travel and common
        business, Mars's for cutting and contest, Saturn's for digging, building and endings.
      </p>
      <p className={P}>
        <span className={Q}>How are planetary hours calculated?</span> Take sunrise and sunset
        for the place, divide the daylight by twelve and the night by twelve, then count the
        rulers in the Chaldean order — Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon — the
        order of the spheres from slowest to swiftest. The first hour of the day belongs to the
        planet that names the day: the Sun on Sunday, the Moon on Monday, Mars on Tuesday,
        Mercury on Wednesday, Jupiter on Thursday, Venus on Friday, Saturn on Saturday. Count
        forward in the Chaldean order from there. <span className={Q}>Do planetary hours change
        every day?</span> Yes — sunrise and sunset move every day, so the hours lengthen and
        shorten with the seasons and no two days share the same table. The clock does the
        counting for your own horizon.
      </p>

      <h2 className={H2}>What does void of course Moon mean?</h2>
      {road ? (
        <p className={P}>
          {road.next ? (
            <>
              Right now the Moon is <strong>not</strong> void of course: she is in{" "}
              {SIGN_LABEL[road.moon.sign]} and next applies to the {aspectName(road.next.angle)}{" "}
              of {PLANET_LABEL[road.next.other]} before she leaves the sign. She enters the next
              sign in about {fmtDur(ingressMs)}.
            </>
          ) : (
            <>
              Right now the Moon <strong>is</strong> void of course in {SIGN_LABEL[road.moon.sign]}:
              she makes no more major aspect before she leaves the sign, in about{" "}
              {fmtDur(ingressMs)}. Until then the old counsel holds — finish what is begun;
              do not start what must come to something.
            </>
          )}
        </p>
      ) : null}
      <p className={P}>
        A Moon is void of course when she makes no more major (Ptolemaic) aspects — conjunction,
        sextile, square, trine or opposition — before she leaves the sign she is in. The
        tradition reads her then as running empty: matters begun under a void Moon tend to come
        to nothing, so the old books counsel finishing, resting and preparing rather than
        beginning. <span className={Q}>How long does void of course Moon last?</span> Only until
        she crosses into the next sign — a matter of hours, not days; the Moon changes sign
        about every two and a half days, and the void stretch is the tail of that stay. The
        clock above shows her state for your place, live.
      </p>

      <h2 className={H2}>What is traditional astrology?</h2>
      <p className={P}>
        Traditional astrology is the art as it was practised before the modern additions: the
        seven classical planets — Saturn, Jupiter, Mars, Sun, Venus, Mercury and the Moon — read
        with traditional sign rulerships, sect (whether the chart is of the day or the night),
        and the essential dignities (domicile, exaltation, triplicity, term and face) by which a
        planet is judged strong or weak. It is the astrology of Ptolemy, Bonatti and William
        Lilly, and it is the only kind used on this site.
      </p>
      <p className={P}>
        <span className={Q}>Which house system does traditional astrology use?</span> Hellenistic
        astrology (and our separate Jyotish/Vedic section) uses whole-sign houses, where the
        entire rising sign forms the first house. Renaissance horary and electional masters like
        William Lilly (1647) used <strong>Regiomontanus</strong> quadrant houses — which is the
        house system computed on this Shield Clock.{" "}
        <span className={Q}>How many planets in traditional astrology?</span> Seven — the five
        visible wanderers plus the Sun and Moon, the lights.{" "}
        <span className={Q}>Is Chiron in traditional astrology?</span> No — Chiron was discovered
        in 1977 and belongs to modern practice.{" "}
        <span className={Q}>Is Placidus traditional astrology?</span> Placidus became popular in
        the late seventeenth century and dominates modern astrology, whereas earlier Renaissance
        masters favoured Regiomontanus and Hellenistic masters used whole sign. Across every
        tool here, sign rulerships remain strictly traditional: Mars rules Scorpio, Saturn rules
        Aquarius, and Jupiter rules Pisces.
      </p>

      <p className={P}>
        For the sky of one chosen window drawn in full, see the{" "}
        <Link to="/sky" className="underline">Session Sky</Link>; to find the strongest hour to
        begin something in the next seven days, use the{" "}
        <Link to="/launches" className="underline">Launch Elections</Link> scanner. Our sister
        site Archaic Yames keeps a public record of timed calls on its{" "}
        <a href="https://archaic-yames.uk/scoreboard/" className="underline">
          Daily Sky Scoreboard
        </a>
        .
      </p>
    </section>
  );
}
