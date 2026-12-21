// Vedic Remedies (VEDIC-001): hub, one page per graha, the house-lord
// reference, the Navagraha mantra sheet and the Sade Sati page. Data and
// sources live in src/site/vedic.ts. JSON-LD comes from
// src/site/structuredData.ts via RouteHead.

import { Link, useLocation } from "react-router";
import NotFoundPage from "./NotFoundPage";
import { useMeta } from "@/hooks/useMeta";
import {
  GRAHAS, HOUSES, HUB_FAQ, SIGNS, VEDIC_DESCRIPTION, VEDIC_DISCLAIMER, VEDIC_PATH, VEDIC_SOURCES,
  VEDIC_SUBTITLE, VEDIC_TITLE, grahaFromPath, grahaPageDescription, grahaPageName, grahaPath,
  houseLord, houseSign, type Graha,
} from "@/site/vedic";

const grahaName = (key: string) => GRAHAS.find((g) => g.key === key)?.name ?? key;

function Crumbs({ leaf }: { leaf: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px] mb-4">
      <ol className="flex flex-wrap gap-x-2">
        <li><Link to="/" className="underline">The Cunning Man</Link> <span aria-hidden="true">›</span></li>
        <li><Link to={VEDIC_PATH} className="underline">Vedic Remedies</Link> <span aria-hidden="true">›</span></li>
        <li aria-current="page">{leaf}</li>
      </ol>
    </nav>
  );
}

function FaqList({ faq }: { faq: { q: string; a: string }[] }) {
  return (
    <section aria-labelledby="faq-h" className="mb-10">
      <h2 id="faq-h" className="text-xl font-bold mb-2 font-smallcaps">Questions people ask</h2>
      <dl className="space-y-3 max-w-3xl">
        {faq.map((f) => (
          <div key={f.q} className="border-l-2 border-line pl-3">
            <dt className="font-bold font-display text-[13px]">{f.q}</dt>
            <dd className="text-[13px]">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Sources() {
  return (
    <section aria-labelledby="sources-h" className="mb-10">
      <h2 id="sources-h" className="text-xl font-bold mb-2 font-smallcaps">Sources</h2>
      <ul className="space-y-1 max-w-3xl text-[13px]">
        {VEDIC_SOURCES.map((s) => (
          <li key={s.title}><cite>{s.title}</cite> — {s.note}</li>
        ))}
      </ul>
      <p className="text-[12px] italic text-ink-soft max-w-3xl mt-3">{VEDIC_DISCLAIMER}</p>
    </section>
  );
}

function ReferenceTable() {
  return (
    <div className="overflow-x-auto">
      <table className="text-[12px] border-collapse border border-line bg-card">
        <caption className="text-left text-[12px] italic text-ink-soft pb-1">
          The nine grahas and their remedies at a glance (BPHS tradition)
        </caption>
        <thead>
          <tr className="bg-parchment-deep">
            {["Graha", "Weekday", "Mantra", "Offering (dana)", "Gemstone (ratna)", "Rudraksha"].map((h) => (
              <th key={h} scope="col" className="border border-line px-2 py-1 text-left">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {GRAHAS.map((g) => (
            <tr key={g.key}>
              <th scope="row" className="border border-line px-2 py-1 text-left whitespace-nowrap">
                <Link to={grahaPath(g.key)} className="underline">{g.glyph} {g.name} ({g.sanskrit})</Link>
              </th>
              <td className="border border-line px-2 py-1">{g.weekday}</td>
              <td className="border border-line px-2 py-1">{g.mantra}</td>
              <td className="border border-line px-2 py-1">{g.offerings.slice(0, 3).join(", ")}</td>
              <td className="border border-line px-2 py-1">{g.gemstone}</td>
              <td className="border border-line px-2 py-1">{g.rudraksha}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Hub() {
  useMeta(VEDIC_TITLE, VEDIC_DESCRIPTION);
  return (
    <div>
      <h1 className="text-3xl font-bold mb-1 font-smallcaps">ॐ {VEDIC_TITLE}</h1>
      <p className="text-[14px] text-ink-soft max-w-3xl mb-2">{VEDIC_SUBTITLE}</p>
      <p className="text-[12px] italic text-ink-soft max-w-3xl mb-4">{VEDIC_DISCLAIMER}</p>
      <p className="text-[13px] max-w-3xl mb-4">
        This module is <strong>Jyotish</strong> — the Vedic tradition of India — kept separate from this site&apos;s
        Western traditional pages, and never blended with them. Its remedies (upaya) come in four families:{" "}
        <strong>mantra</strong>, sacred sound counted in japa; <strong>dana</strong>, charity of the planet&apos;s own
        things to the people the planet signifies; <strong>vrata</strong>, fasting on the planet&apos;s weekday; and{" "}
        <strong>ratna</strong>, the planet&apos;s gemstone — with rudraksha beside them. Start with the mantra. It
        costs nothing and carries no caution.
      </p>
      <section aria-labelledby="table-h" className="mb-10">
        <h2 id="table-h" className="text-xl font-bold mb-2 font-smallcaps">The nine grahas at a glance</h2>
        <ReferenceTable />
      </section>
      <section aria-labelledby="planets-h" className="mb-10">
        <h2 id="planets-h" className="text-xl font-bold mb-2 font-smallcaps">Remedies planet by planet</h2>
        <ul className="space-y-1 text-[13px]">
          {GRAHAS.map((g) => (
            <li key={g.key}>
              <Link to={grahaPath(g.key)} className="underline">{g.glyph} {g.name} remedies — the {g.searchMantra}</Link>{" "}
              <span className="text-ink-soft">({g.weekday}: {g.mantra})</span>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="houses-h" className="mb-10">
        <h2 id="houses-h" className="text-xl font-bold mb-2 font-smallcaps">Strengthen a house: strengthen its lord</h2>
        <p className="text-[13px] max-w-3xl mb-2">
          The question behind half of all remedy searches is not about a planet but a house — money, marriage,
          career. The classical answer is a rule: <strong>you do not strengthen a house directly; you strengthen its
          lord</strong>, the graha who rules the sign on that house&apos;s cusp. To strengthen the 2nd house you
          strengthen the 2nd lord. The <Link to="/vedic/houses" className="underline">house-lord reference</Link>{" "}
          gives the rule, a worked example for every house, and the full table of lords for all twelve Ascendants.
        </p>
        <ul className="space-y-1 text-[13px]">
          <li><Link to="/vedic/houses" className="underline">How to strengthen a house — the house-lord rule and full table</Link></li>
          <li><Link to="/vedic/navagraha" className="underline">Navagraha mantra — all nine mantras on one page</Link></li>
          <li><Link to="/vedic/sade-sati" className="underline">Sade Sati remedies — Saturn&apos;s seven and a half years</Link></li>
        </ul>
      </section>
      <FaqList faq={HUB_FAQ} />
      <Sources />
    </div>
  );
}

function PlanetPage({ g }: { g: Graha }) {
  useMeta(grahaPageName(g), grahaPageDescription(g));
  const siblings = GRAHAS.filter((x) => x.key !== g.key);
  const rulesHouses: { asc: string; house: number }[] = [];
  SIGNS.forEach((s, i) => {
    for (let h = 1; h <= 12; h++) if (houseLord(i, h) === g.key) rulesHouses.push({ asc: s.name, house: h });
  });
  return (
    <div>
      <Crumbs leaf={`${g.name} remedies`} />
      <h1 className="text-3xl font-bold mb-1 font-smallcaps">{g.glyph} {g.name} Remedies ({g.sanskrit})</h1>
      <p className="text-[14px] text-ink-soft max-w-3xl mb-2">{grahaPageDescription(g)}</p>
      <p className="text-[12px] italic text-ink-soft max-w-3xl mb-4">{VEDIC_DISCLAIMER}</p>

      <section aria-labelledby="mantra-h" className="mb-8">
        <h2 id="mantra-h" className="text-xl font-bold mb-2 font-smallcaps">The {g.searchMantra}</h2>
        <p className="text-[13px] max-w-3xl mb-1"><strong>Vedic mantra:</strong> {g.mantra}</p>
        <p className="text-[13px] max-w-3xl mb-1"><strong>Beej (seed) mantra:</strong> {g.beej}</p>
        <p className="text-[13px] max-w-3xl">
          Traditional count: {g.japa}. In daily practice the mantra is chanted 108 times — one mala — on{" "}
          {g.weekday}, {g.key === "rahu" || g.key === "ketu" ? "in the evening" : "in the morning"}, facing east.
          Deity: {g.deity}.
        </p>
      </section>

      <section aria-labelledby="weak-h" className="mb-8">
        <h2 id="weak-h" className="text-xl font-bold mb-2 font-smallcaps">Signs {g.name} is weak</h2>
        <ul className="list-disc pl-5 space-y-1 max-w-3xl text-[13px]">
          {g.weakSigns.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      <section aria-labelledby="remedies-h" className="mb-8">
        <h2 id="remedies-h" className="text-xl font-bold mb-2 font-smallcaps">The remedies</h2>
        <dl className="space-y-2 max-w-3xl">
          <div className="border-l-2 border-line pl-3">
            <dt className="font-bold font-display text-[13px]">Offerings and charity (dana) — {g.weekday}</dt>
            <dd className="text-[13px]">{g.offerings.join("; ")}. Grain of the day: {g.grain}. Colour: {g.colour}.</dd>
          </div>
          <div className="border-l-2 border-line pl-3">
            <dt className="font-bold font-display text-[13px]">Fasting (vrata)</dt>
            <dd className="text-[13px]">{g.fasting}.</dd>
          </div>
          <div className="border-l-2 border-line pl-3">
            <dt className="font-bold font-display text-[13px]">Gemstone (ratna)</dt>
            <dd className="text-[13px]">
              {g.gemstone}, in {g.metal}.
              {g.gemCaution ? <span className="block text-[12px] italic text-ink-soft mt-1">{g.gemCaution}</span> : null}
            </dd>
          </div>
          <div className="border-l-2 border-line pl-3">
            <dt className="font-bold font-display text-[13px]">Rudraksha</dt>
            <dd className="text-[13px]">{g.rudraksha}.</dd>
          </div>
        </dl>
        <ul className="list-disc pl-5 space-y-1 max-w-3xl text-[13px] mt-3">
          {g.practice.map((s) => <li key={s}>{s}</li>)}
        </ul>
        {g.extra ? <p className="text-[13px] max-w-3xl mt-3">{g.extra}</p> : null}
      </section>

      <section aria-labelledby="lord-h" className="mb-8">
        <h2 id="lord-h" className="text-xl font-bold mb-2 font-smallcaps">{g.name} as a house lord</h2>
        <p className="text-[13px] max-w-3xl mb-2">
          To strengthen a house you strengthen its lord — so {g.name}&apos;s remedies are also the remedies for
          these houses, for these Ascendants:
        </p>
        <ul className="list-disc pl-5 space-y-1 max-w-3xl text-[13px]">
          {rulesHouses.map((r) => (
            <li key={`${r.asc}-${r.house}`}>
              {r.asc} Ascendant — the {r.house}{r.house === 1 ? "st" : r.house === 2 ? "nd" : r.house === 3 ? "rd" : "th"} house
              ({houseSign(SIGNS.findIndex((s) => s.name === r.asc), r.house)})
            </li>
          ))}
        </ul>
        <p className="text-[13px] max-w-3xl mt-2">
          Full rule and table: <Link to="/vedic/houses" className="underline">how to strengthen a house</Link>.
          {["rahu", "ketu"].includes(g.key) ? (
            <>The nodes have no Western traditional page; the Western planet accounts stand apart in{" "}
            <Link to="/dignities" className="underline">Dignities and Correspondences</Link>.</>
          ) : (
            <>The Western account of {g.name} stands apart, in{" "}
            <Link to={`/dignities/${g.key}`} className="underline">Dignities and Correspondences</Link>.</>
          )}
        </p>
      </section>

      <FaqList faq={g.faq} />
      <Sources />
      <nav aria-label="Other grahas" className="text-[13px] mt-8 flex flex-wrap gap-x-3 gap-y-1">
        {siblings.map((x) => (
          <Link key={x.key} to={grahaPath(x.key)} className="inline-block py-1 underline">{x.name}</Link>
        ))}
      </nav>
    </div>
  );
}

function HousesPage() {
  useMeta("How to Strengthen a House — The House-Lord Rule", "To strengthen a house in Vedic astrology, strengthen its lord: the full rule, a worked example for every house (the 2nd house and the 2nd lord first), the dusthana cautions, and the complete table of house lords for all twelve Ascendants.");
  return (
    <div>
      <Crumbs leaf="Strengthen a house" />
      <h1 className="text-3xl font-bold mb-1 font-smallcaps">How to Strengthen a House: Strengthen Its Lord</h1>
      <p className="text-[14px] text-ink-soft max-w-3xl mb-2">
        The house-lord rule of Jyotish: a house is only as strong as the graha who rules it. Find the lord, and his
        remedies are the house&apos;s remedies.
      </p>
      <p className="text-[12px] italic text-ink-soft max-w-3xl mb-4">{VEDIC_DISCLAIMER}</p>
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-2 font-smallcaps">The rule, step by step</h2>
        <ol className="list-decimal pl-5 space-y-1 max-w-3xl text-[13px]">
          <li>Take the house you want to strengthen — say the 2nd house, of money, savings, speech and family.</li>
          <li>Find the sign on that house&apos;s cusp. In whole-sign Jyotish the house is the sign counted from the Ascendant: the 2nd house is the next sign after the Ascendant sign.</li>
          <li>Take that sign&apos;s ruler. That graha is the house&apos;s lord — the 2nd lord, in the example.</li>
          <li>Strengthen the lord: his mantra, his weekday, his dana, his fast — all on his page here. The house is strengthened through him, never directly.</li>
          <li>Check where the lord stands: a lord in a kendra (1, 4, 7, 10) or trikona (1, 5, 9) carries his house well; a lord in a dusthana (6, 8, 12) needs the remedies most, and takes them by mantra and dana first.</li>
        </ol>
        <p className="text-[13px] max-w-3xl mt-3">
          <strong>Worked example — the 2nd house.</strong> Leo Ascendant: the 2nd house is Virgo, whose lord is
          Mercury. To strengthen money and speech for this chart you strengthen Mercury — the Budha mantra on
          Wednesdays, moong and book dana, study — not the house in the abstract. Aries Ascendant: the 2nd is
          Taurus, lord Venus — the Shukra remedies. Same house, different lord, different remedy. That is the whole
          art of it.
        </p>
      </section>
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-2 font-smallcaps">Every house, and where its strength comes from</h2>
        <dl className="space-y-2 max-w-3xl">
          {HOUSES.map((h) => (
            <div key={h.n} className="border-l-2 border-line pl-3">
              <dt className="font-bold font-display text-[13px]">House {h.n} — {h.matters}</dt>
              <dd className="text-[13px]">{h.example}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-2 font-smallcaps">The cautions</h2>
        <ul className="list-disc pl-5 space-y-1 max-w-3xl text-[13px]">
          <li><strong>Dusthana lords (6, 8, 12)</strong> are strengthened by mantra and dana, rarely by gemstone: a stone feeds the lord&apos;s whole portfolio, the good houses and the hard ones together.</li>
          <li><strong>Gemstones follow the Ascendant:</strong> wear the stone of the Lagna lord, or of a trikona/kendra lord friendly to it — never the stone of a maraka or dusthana lord on a guess.</li>
          <li><strong>Lord first, karaka second:</strong> for marriage read the 7th lord, then Venus; for career the 10th lord, then the Sun. The lord is the chart&apos;s own wiring; the karaka is the general significator.</li>
          <li><strong>A note on the nodes:</strong> in the Parashari scheme Rahu and Ketu rule no sign (a later tradition gives Rahu Aquarius and Ketu Scorpio as co-lords — it is flagged here, not used in the table).</li>
        </ul>
      </section>
      <section className="mb-10">
        <h2 className="text-xl font-bold mb-2 font-smallcaps">The full table: house lords for every Ascendant</h2>
        <div className="overflow-x-auto">
          <table className="text-[12px] border-collapse border border-line bg-card">
            <caption className="text-left text-[12px] italic text-ink-soft pb-1">
              Lord of each house (1–12) by Ascendant sign, whole-sign houses, Parashari lords
            </caption>
            <thead>
              <tr className="bg-parchment-deep">
                <th scope="col" className="border border-line px-2 py-1 text-left">Ascendant</th>
                {HOUSES.map((h) => (
                  <th key={h.n} scope="col" className="border border-line px-2 py-1 text-left">{h.n}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SIGNS.map((s, i) => (
                <tr key={s.name}>
                  <th scope="row" className="border border-line px-2 py-1 text-left whitespace-nowrap">{s.name}</th>
                  {HOUSES.map((h) => (
                    <td key={h.n} className="border border-line px-2 py-1 whitespace-nowrap">
                      <Link to={grahaPath(houseLord(i, h.n))} className="underline">{grahaName(houseLord(i, h.n))}</Link>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[12px] text-ink-soft max-w-3xl mt-2">
          Read across: the cell is the lord of that house for that Ascendant, and the link is his remedy page.
          Example, Leo row, house 2: Mercury — as worked above.
        </p>
      </section>
      <Sources />
    </div>
  );
}

function NavagrahaPage() {
  useMeta("Navagraha Mantra — All Nine Planet Mantras", "The Navagraha mantra set: all nine graha mantras in order — Surya, Chandra, Mangala, Budha, Guru, Shukra, Shani, Rahu, Ketu — with beej forms, the Navagraha Stotra tradition, how many times to chant, and the Navagraha puja at a glance.");
  return (
    <div>
      <Crumbs leaf="Navagraha mantra" />
      <h1 className="text-3xl font-bold mb-1 font-smallcaps">Navagraha Mantra — All Nine Mantras</h1>
      <p className="text-[14px] text-ink-soft max-w-3xl mb-2">
        The nine grahas prayed to in order, Sun first and Ketu last — the daily set, on one page.
      </p>
      <p className="text-[12px] italic text-ink-soft max-w-3xl mb-4">{VEDIC_DISCLAIMER}</p>
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-2 font-smallcaps">The nine mantras</h2>
        <ol className="list-decimal pl-5 space-y-2 max-w-3xl text-[13px]">
          {GRAHAS.map((g) => (
            <li key={g.key}>
              <strong>{g.name} ({g.sanskrit}):</strong> {g.mantra}
              <span className="block text-ink-soft">Beej: {g.beej} · Full remedies: <Link to={grahaPath(g.key)} className="underline">{g.name} page</Link></span>
            </li>
          ))}
        </ol>
      </section>
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-2 font-smallcaps">How many times, and how</h2>
        <ul className="list-disc pl-5 space-y-1 max-w-3xl text-[13px]">
          <li><strong>Daily:</strong> the set is chanted 9 or 11 times through, or one mala (108) of the whole cycle, morning after bath, facing east. Yes — it can be chanted every day; it is a daily prayer in the tradition, not a rite that wears out.</li>
          <li><strong>The Stotra:</strong> the Navagraha Stotra attributed to Vyasa gives each graha a verse; it is recited whole, once or three times, on Sundays or on the graha&apos;s own day for his verse.</li>
          <li><strong>Navagraha puja (Graha Shanti):</strong> the nine offered their grains, cloths and flowers together — the table on the <Link to={VEDIC_PATH} className="underline">Vedic Remedies hub</Link> is the puja list in brief: each graha&apos;s grain, colour and dana from the BPHS tradition.</li>
          <li><strong>Order matters:</strong> Sun to Ketu, the order of the week and of light descending — never begin with Rahu or Shani in the daily set.</li>
        </ul>
      </section>
      <Sources />
    </div>
  );
}

function SadeSatiPage() {
  useMeta("Sade Sati Remedies — Saturn's Seven and a Half Years", "Sade Sati remedies from the classical tradition: what Sade Sati is, how long it lasts, whether it is always bad (it is not), and the Shani remedies that answer it — mantra, Saturday dana and vrata, Hanuman worship, and the Neelam caution.");
  const shani = GRAHAS.find((g) => g.key === "saturn")!;
  return (
    <div>
      <Crumbs leaf="Sade Sati remedies" />
      <h1 className="text-3xl font-bold mb-1 font-smallcaps">Sade Sati Remedies</h1>
      <p className="text-[14px] text-ink-soft max-w-3xl mb-2">
        Saturn&apos;s seven and a half years across the Moon — what it is, and what the tradition does about it.
      </p>
      <p className="text-[12px] italic text-ink-soft max-w-3xl mb-4">{VEDIC_DISCLAIMER}</p>
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-2 font-smallcaps">What Sade Sati is</h2>
        <p className="text-[13px] max-w-3xl mb-2">
          Sade Sati is Saturn&apos;s transit through the sign before the natal Moon, the Moon&apos;s own sign, and the
          sign after: roughly two and a half years in each, seven and a half in all. The three passes are read as
          rising, peak and setting. It comes to most charts two or three times in a life.
        </p>
        <p className="text-[13px] max-w-3xl">
          <strong>Is Sade Sati always bad? No.</strong> The texts judge it by Saturn&apos;s lordship for the
          Ascendant — a yogakaraka Saturn (Taurus, Libra) can raise a chart in his seven years — by the Moon&apos;s
          strength, and by the ashtakavarga of the signs crossed. Fear of Sade Sati is more common than harm from
          it; the remedies below are the tradition&apos;s answer either way, and they are Saturn&apos;s own.
        </p>
      </section>
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-2 font-smallcaps">The remedies</h2>
        <ul className="list-disc pl-5 space-y-1 max-w-3xl text-[13px]">
          <li><strong>Mantra:</strong> {shani.mantra} — {shani.japa}; 108 on Saturdays through the period.</li>
          <li><strong>Dana (Saturdays):</strong> {shani.offerings.join("; ")}.</li>
          <li><strong>Vrata:</strong> {shani.fasting}.</li>
          <li><strong>Hanuman:</strong> the Hanuman Chalisa on Saturdays — the classic shelter, named on the <Link to="/vedic/saturn" className="underline">Saturn page</Link>.</li>
          <li><strong>The lamp:</strong> a mustard-oil lamp under a Peepal tree on Saturday evenings, and service to the old and to workers — Shani honours those who serve his own.</li>
          <li><strong>Neelam:</strong> {shani.gemCaution}</li>
        </ul>
      </section>
      <Sources />
    </div>
  );
}

export default function VedicPage() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === VEDIC_PATH) return <Hub />;
  if (path === "/vedic/houses") return <HousesPage />;
  if (path === "/vedic/navagraha") return <NavagrahaPage />;
  if (path === "/vedic/sade-sati") return <SadeSatiPage />;
  const g = grahaFromPath(path);
  if (g) return <PlanetPage g={g} />;
  return <NotFoundPage />;
}
