// Free Horary Astrology Calculator — casts a live Regiomontanus shield chart
// for the moment of your question, checks William Lilly's Strictures Before
// Judgement, identifies Querent & Quesited significators, and bridges to
// human horary judgement at Archaic Yames ($19).

import { useMemo, useState } from "react";
import { Link } from "react-router";
import { useSky } from "@/sky/sky-context";
import { computeChart, tzForLocation } from "@/astro/engine";
import { PLANET_GLYPH, PLANET_LABEL, SIGN_GLYPH, SIGN_LABEL } from "@/astro/constants";
import { RULER } from "@/astro/traditional";
import { SquareChart } from "@/components/SquareChart";
import { useMeta } from "@/hooks/useMeta";
import { STATIC_META } from "@/site/pageMeta";
import { currentVocStatus } from "@/site/vocMoon";
import {
  HORARY_TOPICS,
  bodyByKey,
  degOfLon,
  evaluateStrictures,
  signOfLon,
} from "@/site/horary";
import { archaicYamesUrl, trackOutbound } from "@/site/analytics";

function toLocalInputVal(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function HoraryPage() {
  useMeta(STATIC_META["/horary"].title, STATIC_META["/horary"].description);
  const { now, loc } = useSky();
  const [question, setQuestion] = useState("");
  const [topicHouse, setTopicHouse] = useState<number>(7);
  const [useCustomTime, setUseCustomTime] = useState(false);
  const [customTime, setCustomTime] = useState(() => toLocalInputVal(now));

  const castDate = useMemo(() => {
    if (useCustomTime) {
      const parsed = new Date(customTime);
      if (!Number.isNaN(parsed.getTime())) return parsed;
    }
    // Snap live horary chart to current minute
    return new Date(Math.floor(now.getTime() / 60000) * 60000);
  }, [useCustomTime, customTime, now]);

  const chart = useMemo(
    () => computeChart(castDate, loc.lat, loc.lng),
    [castDate, loc.lat, loc.lng],
  );
  const voc = useMemo(
    () => currentVocStatus(castDate, loc.lat, loc.lng),
    [castDate, loc.lat, loc.lng],
  );
  const strictures = useMemo(
    () => evaluateStrictures(chart, voc.isVoc),
    [chart, voc.isVoc],
  );

  const ascSign = signOfLon(chart.asc);
  const querentRuler = RULER[ascSign];
  const querentBody = bodyByKey(chart, querentRuler);
  const moonBody = bodyByKey(chart, "moon");

  const quesitedCuspLon = chart.cusps[topicHouse - 1];
  const quesitedSign = signOfLon(quesitedCuspLon);
  const quesitedRuler = RULER[quesitedSign];
  const quesitedBody = bodyByKey(chart, quesitedRuler);

  const directAspect = chart.aspectsGrid.find(
    (a) =>
      (a.p1 === querentRuler && a.p2 === quesitedRuler) ||
      (a.p1 === quesitedRuler && a.p2 === querentRuler),
  );
  const moonToQuesited = chart.aspectsGrid.find(
    (a) =>
      (a.p1 === "moon" && a.p2 === quesitedRuler) ||
      (a.p1 === quesitedRuler && a.p2 === "moon"),
  );

  const triggeredCount = strictures.filter((s) => s.triggered).length;
  const horaryReadingUrl = archaicYamesUrl("horary_tool", "horary_reading", "/");
  const tz = tzForLocation(loc.lat, loc.lng);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-1 font-display font-smallcaps">
        Free Horary Astrology Calculator
      </h1>
      <p className="text-[14px] text-ink-soft max-w-3xl mb-5">
        Cast a traditional Regiomontanus horary chart for the exact moment of your question, automatically
        check William Lilly's Strictures Before Judgement (1647), and identify your Querent and Quesited
        significators — computed live in your browser.
      </p>

      {/* Controls */}
      <section className="border-2 border-line bg-card p-4 mb-6 space-y-4">
        <div>
          <label htmlFor="horary-q" className="block text-[13px] font-bold mb-1">
            Your question (optional — stays only in your browser)
          </label>
          <input
            id="horary-q"
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. Will I get the job offer? Should I move forward with this partnership?"
            className="w-full border border-line bg-parchment px-3 py-2 text-[14px]"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="horary-house" className="block text-[13px] font-bold mb-1">
              House of the question (Quesited)
            </label>
            <select
              id="horary-house"
              value={topicHouse}
              onChange={(e) => setTopicHouse(Number(e.target.value))}
              className="w-full border border-line bg-parchment px-2 py-2 text-[13px]"
            >
              {HORARY_TOPICS.map((t) => (
                <option key={t.house} value={t.house}>
                  {t.label}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-ink-soft mt-1">
              {HORARY_TOPICS.find((t) => t.house === topicHouse)?.examples}
            </p>
          </div>

          <div>
            <span className="block text-[13px] font-bold mb-1">Chart moment ({loc.name}, {tz})</span>
            <div className="flex items-center gap-3 mb-1.5 text-[13px]">
              <label className="flex items-center gap-1.5">
                <input
                  type="radio"
                  checked={!useCustomTime}
                  onChange={() => setUseCustomTime(false)}
                />
                Cast for right now
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="radio"
                  checked={useCustomTime}
                  onChange={() => {
                    setCustomTime(toLocalInputVal(now));
                    setUseCustomTime(true);
                  }}
                />
                Set question time
              </label>
            </div>
            {useCustomTime && (
              <input
                type="datetime-local"
                value={customTime}
                onChange={(e) => setCustomTime(e.target.value)}
                className="w-full border border-line bg-parchment px-2 py-1.5 text-[13px]"
              />
            )}
          </div>
        </div>
      </section>

      {/* Chart + Significators */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="border-2 border-line bg-card p-3">
          <SquareChart
            chart={chart}
            showOuters={false}
            centralTitle={question.trim() ? question.trim().slice(0, 32) : "Horary Chart"}
          />
          <p className="text-[12px] text-ink-soft text-center mt-2">
            {chart.wallDateStr} · {chart.wallClock} {chart.tzLabel} · {loc.name} · Regiomontanus
          </p>
        </div>

        <div className="space-y-4">
          <section className="border-2 border-line bg-card p-4">
            <h2 className="text-lg font-bold font-smallcaps mb-2">Primary Significators</h2>
            <dl className="space-y-2 text-[13px]">
              <div className="border-l-2 border-seal pl-3">
                <dt className="font-bold">
                  Querent (You — 1st House: {SIGN_GLYPH[ascSign]} {SIGN_LABEL[ascSign]}{" "}
                  {degOfLon(chart.asc).toFixed(1)}°)
                </dt>
                <dd className="text-ink-soft">
                  Ruled by{" "}
                  <b>
                    {PLANET_GLYPH[querentRuler]} {PLANET_LABEL[querentRuler]}
                  </b>{" "}
                  at {querentBody ? `${querentBody.deg}° ${SIGN_LABEL[querentBody.sign]} (House ${querentBody.house}${querentBody.retro ? ", Rx" : ""})` : "—"}.
                </dd>
              </div>
              <div className="border-l-2 border-line pl-3">
                <dt className="font-bold">Co-Significator — The Moon</dt>
                <dd className="text-ink-soft">
                  {moonBody ? `${moonBody.deg}° ${SIGN_LABEL[moonBody.sign]} (House ${moonBody.house})` : "—"} ·{" "}
                  {voc.isVoc ? "Void of Course" : `Next aspect: ${voc.nextAspect?.aspect} to ${voc.nextAspect ? PLANET_LABEL[voc.nextAspect.other] : ""}`}.
                </dd>
              </div>
              <div className="border-l-2 border-seal pl-3">
                <dt className="font-bold">
                  Quesited (House {topicHouse}: {SIGN_GLYPH[quesitedSign]} {SIGN_LABEL[quesitedSign]}{" "}
                  {degOfLon(quesitedCuspLon).toFixed(1)}°)
                </dt>
                <dd className="text-ink-soft">
                  Ruled by{" "}
                  <b>
                    {PLANET_GLYPH[quesitedRuler]} {PLANET_LABEL[quesitedRuler]}
                  </b>{" "}
                  at {quesitedBody ? `${quesitedBody.deg}° ${SIGN_LABEL[quesitedBody.sign]} (House ${quesitedBody.house}${quesitedBody.retro ? ", Rx" : ""})` : "—"}.
                </dd>
              </div>
              <div className="border-l-2 border-line pl-3">
                <dt className="font-bold">Testimony Between Significators</dt>
                <dd className="text-ink-soft">
                  {querentRuler === quesitedRuler ? (
                    <>Same planet ({PLANET_LABEL[querentRuler]}) rules both houses — look to the Moon as co-significator.</>
                  ) : directAspect ? (
                    <>
                      <b>
                        {PLANET_LABEL[querentRuler]} {directAspect.aspectKey} {PLANET_LABEL[quesitedRuler]}
                      </b>{" "}
                      (orb {directAspect.orb.toFixed(1)}°, {directAspect.applying ? "applying — active perfection" : "separating — past"}).
                    </>
                  ) : (
                    <>No immediate Ptolemaic aspect in orb between {PLANET_LABEL[querentRuler]} and {PLANET_LABEL[quesitedRuler]}.</>
                  )}
                  {moonToQuesited && (
                    <>
                      {" "}
                      Moon is in <b>{moonToQuesited.aspectKey}</b> to {PLANET_LABEL[quesitedRuler]} (
                      {moonToQuesited.applying ? "applying" : "separating"}, {moonToQuesited.orb.toFixed(1)}°).
                    </>
                  )}
                </dd>
              </div>
            </dl>
          </section>

          {/* Direct conversion CTA */}
          <section className="border-2 border-seal bg-parchment-deep p-4">
            <p className="text-[11px] uppercase tracking-[0.25em] text-seal mb-1">
              Human Traditional Judgement
            </p>
            <h2 className="text-lg font-bold font-smallcaps mb-1">
              Want a Traditional Astrologer to Judge This Horary Question?
            </h2>
            <p className="text-[13px] text-ink-soft leading-relaxed mb-3">
              Charts show the bones — real horary judgement weighs reception, translation of light,
              prohibitions, and your natal timing. Get a hand-written answer, your best &amp; worst days over
              the next 30 days, and a personal voice note within 48 hours.
            </p>
            <a
              href={horaryReadingUrl}
              onClick={() => trackOutbound("cta_horary_one_question", horaryReadingUrl)}
              className="inline-block border-2 border-seal bg-seal text-card font-bold px-4 py-2 text-[13px] hover:bg-seal-deep"
            >
              Get a Human Horary Reading — $19 (48h) →
            </a>
          </section>
        </div>
      </div>

      {/* Lilly's Strictures Before Judgement */}
      <section className="mb-8">
        <h2 className="text-xl font-bold font-smallcaps mb-2">
          Lilly's Strictures Before Judgement ({triggeredCount === 0 ? "All Clear" : `${triggeredCount} Caution${triggeredCount > 1 ? "s" : ""} Flagged`})
        </h2>
        <div className="grid md:grid-cols-2 gap-3">
          {strictures.map((s) => (
            <article
              key={s.id}
              className={`border p-3.5 ${
                s.triggered ? "border-seal bg-parchment-deep" : "border-line bg-card"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="font-bold text-[14px]">{s.label}</h3>
                <span
                  className={`text-[10px] uppercase tracking-widest px-1.5 py-0.5 ${
                    s.triggered ? "bg-seal text-card" : "border border-line text-ink-soft"
                  }`}
                >
                  {s.triggered ? "Caution" : "Clear"}
                </span>
              </div>
              <p className="text-[13px] text-ink-soft">{s.detail}</p>
              <p className="text-[11px] italic text-ink-soft mt-1">{s.source}</p>
            </article>
          ))}
        </div>
      </section>

      <nav aria-label="Next steps" className="border-t-2 border-line mt-6 pt-4 text-[13px]">
        <b>Next:</b>{" "}
        <Link to="/void-of-course-moon" className="underline">Void of Course Moon Today</Link> ·{" "}
        <Link to="/launches" className="underline">Electional Astrology Calculator</Link> ·{" "}
        <Link to="/profections" className="underline">Annual Profections Calculator</Link>
      </nav>
    </div>
  );
}
