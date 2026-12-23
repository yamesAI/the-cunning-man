// The Cunning Man — homepage / directory of free arts.

import { Link } from "react-router";
import { useMeta } from "@/hooks/useMeta";
import { STATIC_META } from "@/site/pageMeta";
import { HOME_FAQ } from "@/site/structuredData";
import { archaicYamesUrl, trackOutbound } from "@/site/analytics";

const TOOLS = [
  {
    to: "/clock", glyph: "♈", title: "Shield Astrological Clock",
    blurb: "A living Renaissance shield chart — Ascendant, houses, dignities, planetary hours and Moon, recomputed every second for your horizon.",
    tag: "Live",
  },
  {
    to: "/void-of-course-moon", glyph: "☾", title: "Void of Course Moon Today",
    blurb: "Is the Moon void right now? Live classical VoC status, 14-day schedule in your timezone, and free 30-day .ics calendar download.",
    tag: "Live",
  },
  {
    to: "/horary", glyph: "⛥", title: "Free Horary Calculator",
    blurb: "Cast a Regiomontanus horary chart for the exact moment of your question, check Lilly's strictures before judgement, and find house significators.",
    tag: "Horary",
  },
  {
    to: "/profections", glyph: "☉", title: "Annual Profections & Time Lord",
    blurb: "Hellenistic annual profections: compute your active whole-sign house, Lord of the Year, live transits, and 12-year timeline.",
    tag: "Hellenistic",
  },
  {
    to: "/sky", glyph: "☉", title: "Session Sky",
    blurb: "Choose a time window and a place, and read the traditional sky across it — essential dignities, every planetary hour, and the Moon's sign, phase and mansion.",
    tag: "Live",
  },
  {
    to: "/natal", glyph: "☽", title: "Natal & Transits",
    blurb: "Cast your natal figure once, then watch the living sky aspect it — exact hits, applying and separating, with testimony from Lilly, Ptolemy and the tradition.",
    tag: "Live",
  },
  {
    to: "/synastry", glyph: "☌", title: "Synastry Meter",
    blurb: "Two birth moments weighed against each other — the old sympathy of Sun, Moon, Venus and Mars, read as one score.",
    tag: "Love",
  },
  {
    to: "/launches", glyph: "♃", title: "Launch Elections",
    blurb: "Elect the hour to begin: the scanner finds the strongest windows in the next seven days and warns you off the cursed ones.",
    tag: "Business",
  },
  {
    to: "/sigil", glyph: "🝰", title: "Chaos Sigil Engine",
    blurb: "Write your desire, and watch it distilled into a sigil by the letter-reduction method of the chaos current.",
    tag: "Chaos Magic",
  },
  {
    to: "/runes", glyph: "ᚠ", title: "Rune Cast",
    blurb: "Cast the Elder Futhark — one rune for counsel, three for the road past, present and to come.",
    tag: "Runes",
  },
  {
    to: "/spells/love", glyph: "♀", title: "The Love Spell",
    blurb: "A traditional working for love: Venus her day and hour, the waxing Moon, the runes of union — with the next fit times computed for you.",
    tag: "Spell",
  },
  {
    to: "/vedic", glyph: "ॐ", title: "Vedic Remedies",
    blurb: "Jyotish upayas to strengthen the planets: mantras, offerings, fasting days, gemstones and rudraksha — and the house-lord rule, strengthen a house by strengthening its lord.",
    tag: "Vedic",
  },
  {
    to: "/spells/money", glyph: "♃", title: "The Money Spell",
    blurb: "A traditional working for money: Jupiter's bounty, Fehu's flow, and the hours that carry the charge.",
    tag: "Spell",
  },
];

const PRESS_TEASERS = [
  { to: "/press/launch", title: "The Cunning Man Opens Its Doors: Centuries-Old Arts, Free for All" },
  { to: "/press/trading-clock", title: "Renaissance Astrological Clock Adds a Three-Day Electional Scanner" },
  { to: "/press/synastry-meter", title: "Free Synastry Meter Reads Relationships the Old Way" },
];

export default function SiteHome() {
  useMeta(STATIC_META["/"].title, STATIC_META["/"].description);
  const homeReadingsUrl = archaicYamesUrl("home", "start_here");
  return (
    <div>
      {/* hero */}
      <section className="text-center border-4 border-double border-line bg-card px-6 py-10 mb-8">
        <p className="text-[13px] tracking-[0.3em] uppercase text-seal mb-2">Est. in the old tradition</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-3 font-smallcaps">
          The Cunning Man
        </h1>
        <p className="max-w-2xl mx-auto text-[15px] leading-relaxed text-ink-soft">
          In every village there was one who kept the old arts — reading the stars, casting the runes,
          and knowing the hour to act. These are those arts, made free for all: Renaissance astrology,
          chaos magic, and the Elder Futhark, computed live and honest.
        </p>
        <p className="mt-4 text-[13px] italic text-ink-soft">No coin asked. No account. No gate.</p>
      </section>

      {/* start here — two doors, in plain words */}
      <section aria-label="Start here" className="mb-10">
        <h2 className="text-xl font-bold mb-3 font-smallcaps">Start Here</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <article className="border-2 border-seal bg-card p-5">
            <h3 className="text-lg font-bold font-smallcaps">You begin things for a living</h3>
            <p className="text-[13px] leading-snug mt-1 text-ink-soft">
              If your money rides on <i>when</i> you start — a launch, a post, a sale, a session,
              a contract — timing is your trade. Three steps, all free:
            </p>
            <ol className="list-decimal ml-5 mt-3 space-y-1 text-[13px]">
              <li><Link to="/launches" className="underline font-bold">Launch Elections</Link> — your strongest hour in the next seven days, and the hours to avoid.</li>
              <li><Link to="/clock" className="underline font-bold">Shield Clock</Link> — the sky over your place, live, today.</li>
              <li><Link to="/spells/money" className="underline font-bold">The Money Working</Link> — the fit Jupiter hours for money moves.</li>
            </ol>
            <p className="text-[13px] mt-4">
              Want a personal human reading on your own chart?{" "}
              <a
                href={homeReadingsUrl}
                onClick={() => trackOutbound("cta_home_readings", homeReadingsUrl)}
                className="underline font-bold"
              >
                Archaic Yames — One Question ($19) &amp; personal readings →
              </a>
            </p>
          </article>
          <article className="border-2 border-seal bg-card p-5">
            <h3 className="text-lg font-bold font-smallcaps">You want your days mapped</h3>
            <p className="text-[13px] leading-snug mt-1 text-ink-soft">
              Start with your own chart, cast once and read the old way — then watch
              the living sky move across it. Three steps, all free:
            </p>
            <ol className="list-decimal ml-5 mt-3 space-y-1 text-[13px]">
              <li><Link to="/natal" className="underline font-bold">Natal &amp; Transits</Link> — cast your chart and see what today is doing to it.</li>
              <li><Link to="/synastry" className="underline font-bold">Synastry Meter</Link> — two charts weighed together, for love or for business.</li>
              <li><Link to="/charts" className="underline font-bold">Charts</Link> — famous charts read by the old rules, so you can learn the method.</li>
            </ol>
            <p className="text-[13px] mt-4">
              Daily timing in plain words:{" "}
              <a href="https://www.instagram.com/archaicyames" className="underline font-bold">@archaicyames on Instagram →</a>
            </p>
          </article>
        </div>
      </section>

      {/* tools grid */}
      <section aria-label="Free tools">
        <h2 className="text-xl font-bold mb-3 font-smallcaps">The Free Arts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOOLS.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              className="border-2 border-line bg-card p-4 hover:bg-parchment-deep hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-3xl">{t.glyph}</span>
                <span className="text-[10px] uppercase tracking-widest bg-seal text-card px-1.5 py-0.5">{t.tag}</span>
              </div>
              <h3 className="text-lg font-bold mt-2 font-smallcaps">{t.title}</h3>
              <p className="text-[13px] leading-snug mt-1 text-ink-soft">{t.blurb}</p>
              <span className="text-[12px] mt-3 underline">Enter →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* traditions */}
      <section aria-label="The traditions" className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mt-10">
        <article className="border border-line bg-card p-4">
          <h3 className="font-bold font-smallcaps">Renaissance Astrology</h3>
          <p className="text-[13px] mt-1 text-ink-soft">
            The art of Lilly, Ficino and the masters of the shield chart: essential dignities,
            planetary days and hours, the Moon's applications, and elections for the fit moment.
          </p>
        </article>
        <article className="border border-line bg-card p-4">
          <h3 className="font-bold font-smallcaps">Vedic Remedies (Jyotish)</h3>
          <p className="text-[13px] mt-1 text-ink-soft">
            The Indian art of upaya, kept in its own tradition: mantra, offerings, fasting and
            gemstones to strengthen a weak graha — and its lord, for the house he rules.{" "}
            <Link to="/vedic" className="underline">Enter →</Link>
          </p>
        </article>
        <article className="border border-line bg-card p-4">
          <h3 className="font-bold font-smallcaps">Chaos Magic</h3>
          <p className="text-[13px] mt-1 text-ink-soft">
            The pragmatic current: belief as a tool, the sigil as the vehicle, gnosis as the key.
            Our engine distils intention into symbol by the classic letter method.
          </p>
        </article>
        <article className="border border-line bg-card p-4">
          <h3 className="font-bold font-smallcaps">The Runes</h3>
          <p className="text-[13px] mt-1 text-ink-soft">
            The Elder Futhark — twenty-four staves of the North, cast for counsel as they were
            for a thousand years before the printed book.
          </p>
        </article>
      </section>

      {/* frequently asked questions — mirrors FAQPage JSON-LD visibly */}
      <section aria-labelledby="home-faq-h" className="mt-10 border-t-2 border-line pt-4">
        <h2 id="home-faq-h" className="text-lg font-bold mb-3 font-smallcaps">Frequently Asked Questions</h2>
        <dl className="space-y-3 max-w-3xl">
          {HOME_FAQ.map((f) => (
            <div key={f.q} className="border-l-2 border-line pl-3">
              <dt className="font-bold text-[14px] font-display">{f.q}</dt>
              <dd className="text-[13px] text-ink-soft mt-0.5 leading-relaxed">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* press teasers */}
      <section className="mt-10 border-t-2 border-line pt-4">
        <h2 className="text-lg font-bold mb-2 font-smallcaps">From the Press Room</h2>
        <ul className="text-[13px] space-y-1">
          {PRESS_TEASERS.map((p) => (
            <li key={p.to}>
              <Link to={p.to} className="underline hover:text-seal">{p.title}</Link>
            </li>
          ))}
        </ul>
        <Link to="/press" className="inline-block py-1 mt-2 text-[13px] underline">All press releases →</Link>
      </section>
    </div>
  );
}
