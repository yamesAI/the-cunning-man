// Free Annual Profections Calculator — Hellenistic / Traditional Time Lord
// system (Vettius Valens, Anthology; Paulus Alexandrinus). Computes current
// profected house, whole-sign sign, Lord of the Year, natal dignity, live
// transits to the Time Lord, and a full 12-year profection timeline.

import { useMemo, useState } from "react";
import { Link } from "react-router";
import { computeChart } from "@/astro/engine";
import {
  ASPECT_DEFS,
  PLANET_GLYPH,
  PLANET_LABEL,
  SIGNS,
  SIGN_GLYPH,
  SIGN_LABEL,
  type PlanetKey,
} from "@/astro/constants";
import { RULER } from "@/astro/traditional";
import { angleDiff, norm360 } from "@/astro/format";
import { loadNatal, saveNatal, type NatalProfile } from "@/lib/natal";
import { CITIES } from "@/data/cities";
import { useSky } from "@/sky/sky-context";
import { useMeta } from "@/hooks/useMeta";
import { STATIC_META } from "@/site/pageMeta";
import { archaicYamesUrl, trackOutbound } from "@/site/analytics";

const HOUSE_TOPICS: Record<number, string> = {
  1: "Self, vitality, body, personal direction, and new beginnings",
  2: "Income, cash flow, movable resources, and financial foundations",
  3: "Communication, siblings, writing, short trips, and daily craft",
  4: "Home, real estate, parents, ancestry, and private roots",
  5: "Romance, children, creative output, pleasure, and speculation",
  6: "Daily work, health routines, staff, obligations, and skill-building",
  7: "Marriage, committed partners, open contracts, clients, and rivals",
  8: "Shared finances, debt, inheritance, taxes, and deep transformation",
  9: "Long travel, higher study, publishing, law, and spiritual teachers",
  10: "Career, public standing, reputation, business authority, and calling",
  11: "Allies, patrons, communities, business profits, and long-term hopes",
  12: "Retreat, solitude, hidden matters, closure, and quiet preparation",
};

const CLASSICAL_SET = new Set<PlanetKey>(["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn"]);

function ageAtDate(birth: Date, onDate: Date): number {
  let age = onDate.getUTCFullYear() - birth.getUTCFullYear();
  const mDiff = onDate.getUTCMonth() - birth.getUTCMonth();
  if (mDiff < 0 || (mDiff === 0 && onDate.getUTCDate() < birth.getUTCDate())) {
    age -= 1;
  }
  return Math.max(0, age);
}

export default function ProfectionsPage() {
  useMeta(STATIC_META["/profections"].title, STATIC_META["/profections"].description);
  const { now } = useSky();
  const [saved, setSaved] = useState<NatalProfile | null>(() => loadNatal());

  // Quick inline form if no natal profile saved yet
  const [birthDate, setBirthDate] = useState("1991-01-17");
  const [birthTime, setBirthTime] = useState("17:34");
  const [cityName, setCityName] = useState("London");
  const [customAgeOverride, setCustomAgeOverride] = useState<string>("");

  const activeProfile: NatalProfile = useMemo(() => {
    if (saved) return saved;
    const city = CITIES.find((c) => c.name === cityName) ?? CITIES[0];
    const iso = new Date(`${birthDate}T${birthTime || "12:00"}:00Z`).toISOString();
    return {
      birth: iso,
      lat: city.lat,
      lng: city.lng,
      placeName: city.name,
    };
  }, [saved, birthDate, birthTime, cityName]);

  const natalChart = useMemo(
    () => computeChart(new Date(activeProfile.birth), activeProfile.lat, activeProfile.lng),
    [activeProfile],
  );
  const liveChart = useMemo(
    () => computeChart(new Date(Math.floor(now.getTime() / 3600000) * 3600000), activeProfile.lat, activeProfile.lng),
    [now, activeProfile.lat, activeProfile.lng],
  );

  const birthObj = useMemo(() => new Date(activeProfile.birth), [activeProfile.birth]);
  const naturalAge = ageAtDate(birthObj, now);
  const age =
    customAgeOverride.trim() !== "" && Number.isFinite(Number(customAgeOverride))
      ? Math.max(0, Math.floor(Number(customAgeOverride)))
      : naturalAge;

  const ascSignIdx = Math.floor(norm360(natalChart.asc) / 30);
  const profHouse = (age % 12) + 1;
  const profSignIdx = (ascSignIdx + (age % 12)) % 12;
  const profSign = SIGNS[profSignIdx];
  const timeLord: PlanetKey = RULER[profSign];
  const timeLordNatal = natalChart.bodies.find((b) => b.key === timeLord);
  const timeLordDignity = natalChart.dignities.find((d) => d.planet === timeLord);

  // Active transits from today's classical sky to the natal Time Lord
  const transitsToLord = useMemo(() => {
    if (!timeLordNatal) return [];
    const hits: Array<{ planet: PlanetKey; aspect: string; orb: number }> = [];
    for (const b of liveChart.bodies) {
      if (!CLASSICAL_SET.has(b.key)) continue;
      const sep = Math.abs(angleDiff(b.lon, timeLordNatal.lon));
      for (const def of ASPECT_DEFS) {
        const orb = Math.abs(sep - def.angle);
        if (orb <= def.orb) {
          hits.push({ planet: b.key, aspect: def.key, orb });
        }
      }
    }
    return hits.sort((a, b) => a.orb - b.orb);
  }, [liveChart, timeLordNatal]);

  // 12-year timeline centered around current age
  const startAge = Math.max(0, age - 2);
  const timeline = Array.from({ length: 12 }, (_, idx) => {
    const a = startAge + idx;
    const h = (a % 12) + 1;
    const s = SIGNS[(ascSignIdx + (a % 12)) % 12];
    const lord = RULER[s];
    const yearStart = birthObj.getUTCFullYear() + a;
    return { age: a, yearStart, house: h, sign: s, lord };
  });

  const handleSave = () => {
    saveNatal(activeProfile);
    setSaved(activeProfile);
  };

  const fullNatalUrl = archaicYamesUrl("profections_tool", "full_natal", "/full-natal/");
  const oneQUrl = archaicYamesUrl("profections_tool", "one_question", "/");

  return (
    <div>
      <h1 className="text-3xl font-bold mb-1 font-display font-smallcaps">
        Annual Profections Calculator &amp; Time Lord
      </h1>
      <p className="text-[14px] text-ink-soft max-w-3xl mb-5">
        Hellenistic Annual Profections (Vettius Valens, <i>Anthology</i>): advance your Rising Sign one
        whole-sign house each birthday to reveal your active House of the Year, Lord of the Year (Time
        Lord), and the transits that matter most in 2026–2027.
      </p>

      {/* Birth data panel */}
      <section className="border-2 border-line bg-card p-4 mb-6">
        {saved ? (
          <div className="flex flex-wrap items-center justify-between gap-3 text-[13px]">
            <div>
              <b>Using saved natal chart:</b> {saved.name ? `${saved.name} · ` : ""}
              {new Date(saved.birth).toUTCString().slice(0, 22)} · {saved.placeName} · Rising{" "}
              <b>
                {SIGN_GLYPH[SIGNS[ascSignIdx]]} {SIGN_LABEL[SIGNS[ascSignIdx]]}
              </b>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5">
                Inspect age:
                <input
                  type="number"
                  min={0}
                  max={110}
                  placeholder={String(naturalAge)}
                  value={customAgeOverride}
                  onChange={(e) => setCustomAgeOverride(e.target.value)}
                  className="w-16 border border-line bg-parchment px-2 py-0.5 text-[13px]"
                />
              </label>
              <Link to="/natal" className="underline">
                Edit chart →
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-[13px] font-bold">
              Enter birth details (stays only in your browser — or{" "}
              <Link to="/natal" className="underline">
                cast your full natal chart first
              </Link>
              ):
            </p>
            <div className="grid sm:grid-cols-4 gap-3 text-[13px]">
              <label className="block">
                Birth date
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="mt-1 w-full border border-line bg-parchment px-2 py-1.5"
                />
              </label>
              <label className="block">
                Birth time (UTC / local approx)
                <input
                  type="time"
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  className="mt-1 w-full border border-line bg-parchment px-2 py-1.5"
                />
              </label>
              <label className="block">
                Nearest city
                <select
                  value={cityName}
                  onChange={(e) => setCityName(e.target.value)}
                  className="mt-1 w-full border border-line bg-parchment px-2 py-1.5"
                >
                  {CITIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleSave}
                  className="w-full border-2 border-seal bg-seal text-card font-bold px-3 py-1.5 hover:bg-seal-deep"
                >
                  Save Chart Locally
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Active Profection Year summary */}
      <section className="border-2 border-seal bg-parchment-deep p-5 mb-6">
        <p className="text-[11px] uppercase tracking-[0.25em] text-seal mb-1">
          Age {age} · Active Annual Profection
        </p>
        <h2 className="text-2xl font-bold font-smallcaps">
          House {profHouse} in {SIGN_GLYPH[profSign]} {SIGN_LABEL[profSign]} · Lord of the Year:{" "}
          {PLANET_GLYPH[timeLord]} {PLANET_LABEL[timeLord]}
        </h2>
        <p className="text-[14px] mt-2 leading-relaxed">
          <b>Activated life themes:</b> {HOUSE_TOPICS[profHouse]}.
        </p>
        <div className="grid md:grid-cols-2 gap-4 mt-4 text-[13px]">
          <div className="border border-line bg-card p-3.5">
            <h3 className="font-bold mb-1">Natal Condition of Your Time Lord</h3>
            <p className="text-ink-soft">
              <b>
                {PLANET_GLYPH[timeLord]} {PLANET_LABEL[timeLord]}
              </b>{" "}
              sits natally at{" "}
              <b>
                {timeLordNatal ? `${timeLordNatal.deg}° ${SIGN_LABEL[timeLordNatal.sign]}` : "—"}
              </b>{" "}
              in House {timeLordNatal?.house ?? "?"}
              {timeLordNatal?.retro ? " (Retrograde)" : ""}. Essential dignity score:{" "}
              <b>{timeLordDignity ? (timeLordDignity.score >= 0 ? `+${timeLordDignity.score}` : timeLordDignity.score) : "0"}</b>
              {timeLordDignity
                ? (() => {
                    const tags = [
                      timeLordDignity.ruler && "domicile",
                      timeLordDignity.exalt && "exaltation",
                      timeLordDignity.tripActive && "triplicity",
                      timeLordDignity.term === timeLord && "own term",
                      timeLordDignity.face === timeLord && "own face",
                      timeLordDignity.detriment && "detriment",
                      timeLordDignity.fall && "fall",
                      timeLordDignity.peregrine && "peregrine",
                    ].filter(Boolean);
                    return tags.length ? ` (${tags.join(", ")})` : "";
                  })()
                : ""}.
            </p>
          </div>
          <div className="border border-line bg-card p-3.5">
            <h3 className="font-bold mb-1">Live Sky Transits to Your Time Lord Today</h3>
            {transitsToLord.length > 0 ? (
              <ul className="space-y-1 text-ink-soft">
                {transitsToLord.slice(0, 4).map((h, i) => (
                  <li key={i}>
                    <b>
                      {PLANET_GLYPH[h.planet]} {PLANET_LABEL[h.planet]}
                    </b>{" "}
                    {h.aspect} natal {PLANET_LABEL[timeLord]} (orb {h.orb.toFixed(1)}°)
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-ink-soft">
                No classical planet is within major Ptolemaic orb of your natal {PLANET_LABEL[timeLord]} today.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 12-Year Timeline Table */}
      <section className="mb-8">
        <h2 className="text-xl font-bold font-smallcaps mb-2">12-Year Annual Profection Cycle</h2>
        <div className="overflow-x-auto border-2 border-line bg-card">
          <table className="w-full text-left text-[13px] border-collapse">
            <thead>
              <tr className="border-b-2 border-line bg-parchment-deep">
                <th className="p-2.5">Age</th>
                <th className="p-2.5">Birthday Year</th>
                <th className="p-2.5">House</th>
                <th className="p-2.5">Profected Sign</th>
                <th className="p-2.5">Lord of the Year</th>
                <th className="p-2.5">Primary Topics</th>
              </tr>
            </thead>
            <tbody>
              {timeline.map((row) => {
                const isCurrent = row.age === age;
                return (
                  <tr
                    key={row.age}
                    className={`border-b border-line/50 ${isCurrent ? "bg-parchment-deep font-bold" : ""}`}
                  >
                    <td className="p-2.5 whitespace-nowrap">
                      {row.age} {isCurrent ? "★" : ""}
                    </td>
                    <td className="p-2.5 whitespace-nowrap">{row.yearStart}</td>
                    <td className="p-2.5 whitespace-nowrap">House {row.house}</td>
                    <td className="p-2.5 whitespace-nowrap">
                      {SIGN_GLYPH[row.sign]} {SIGN_LABEL[row.sign]}
                    </td>
                    <td className="p-2.5 whitespace-nowrap">
                      {PLANET_GLYPH[row.lord]} {PLANET_LABEL[row.lord]}
                    </td>
                    <td className="p-2.5 text-ink-soft font-normal">{HOUSE_TOPICS[row.house]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Conversion bridge to Archaic Yames */}
      <section className="border-2 border-seal bg-card p-5 mb-8">
        <h2 className="text-lg font-bold font-smallcaps mb-1">
          Want Your 2027 Time Lord &amp; Natal Chart Read By Hand?
        </h2>
        <p className="text-[13px] text-ink-soft leading-relaxed mb-3">
          Annual profections tell you <em>which</em> planet holds the microphone this year — a full
          traditional reading traces every transit to that planet, its solar return condition, and your exact
          high-leverage dates.
        </p>
        <div className="flex flex-wrap gap-3 text-[13px]">
          <a
            href={oneQUrl}
            onClick={() => trackOutbound("cta_profections_one_question", oneQUrl)}
            className="inline-block border-2 border-seal bg-seal text-card font-bold px-4 py-2 hover:bg-seal-deep"
          >
            Ask One 2027 Question ($19, 48h) →
          </a>
          <a
            href={fullNatalUrl}
            onClick={() => trackOutbound("cta_profections_full_natal", fullNatalUrl)}
            className="inline-block border-2 border-line px-4 py-2 font-bold hover:bg-parchment-deep"
          >
            Traditional &amp; Hellenistic Full Natal Reading ($347) →
          </a>
        </div>
      </section>

      <nav aria-label="Next steps" className="border-t-2 border-line mt-6 pt-4 text-[13px]">
        <b>Next:</b>{" "}
        <Link to="/natal" className="underline">Natal &amp; Live Transits</Link> ·{" "}
        <Link to="/horary" className="underline">Free Horary Chart Calculator</Link> ·{" "}
        <Link to="/void-of-course-moon" className="underline">Void of Course Moon Today</Link>
      </nav>
    </div>
  );
}
