// Void of Course Moon Today — live status, 14-day schedule in your timezone,
// and one-click 30-day .ics calendar download (Google / Apple / Outlook).

import { useMemo, useState } from "react";
import { Link } from "react-router";
import { useSky } from "@/sky/sky-context";
import { tzForLocation } from "@/astro/engine";
import { fmtTimeTz, tzOffsetLabel } from "@/astro/format";
import { PLANET_GLYPH, PLANET_LABEL, SIGN_GLYPH, SIGN_LABEL } from "@/astro/constants";
import { useMeta } from "@/hooks/useMeta";
import { STATIC_META } from "@/site/pageMeta";
import { currentVocStatus, scanVocWindows, buildVocIcs } from "@/site/vocMoon";
import { archaicYamesUrl, trackOutbound } from "@/site/analytics";

function fmtDateTime(d: Date, tz: string): string {
  const day = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(d);
  return `${day}, ${fmtTimeTz(d, tz)}`;
}

function fmtDuration(ms: number): string {
  const mins = Math.max(1, Math.round(ms / 60000));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export default function VoidMoonPage() {
  useMeta(STATIC_META["/void-of-course-moon"].title, STATIC_META["/void-of-course-moon"].description);
  const { now, loc } = useSky();
  const tz = tzForLocation(loc.lat, loc.lng);
  const [downloaded, setDownloaded] = useState(false);

  // Recompute status every 5 minutes (Moon moves ~0.045° in 5 min)
  const bucket = Math.floor(now.getTime() / 300000);
  const status = useMemo(
    () => currentVocStatus(new Date(bucket * 300000), loc.lat, loc.lng),
    [bucket, loc.lat, loc.lng],
  );

  // Recompute 14-day schedule once per hour
  const hourBucket = Math.floor(now.getTime() / 3600000);
  const windows = useMemo(
    () => scanVocWindows(new Date(hourBucket * 3600000), 14, loc.lat, loc.lng),
    [hourBucket, loc.lat, loc.lng],
  );

  const downloadIcs = () => {
    const thirtyDay = scanVocWindows(now, 30, loc.lat, loc.lng);
    const ics = buildVocIcs(thirtyDay);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "void-of-course-moon-30-days.ics";
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    trackOutbound("download_voc_ics", "/void-of-course-moon");
  };

  const powerDaysUrl = archaicYamesUrl("voc_moon", "power_days", "/power-days/");
  const gateUrl = archaicYamesUrl("voc_moon", "launch_gate", "/gate/");

  return (
    <div>
      <h1 className="text-3xl font-bold mb-1 font-display font-smallcaps">
        Void of Course Moon Today
      </h1>
      <p className="text-[14px] text-ink-soft max-w-3xl mb-5">
        Live classical Void-of-Course Moon checker (William Lilly's sign-boundary rule, using the seven
        traditional planets) with the next 14 days of void windows in your local time zone ({loc.name},{" "}
        {tzOffsetLabel(now, tz)}).
      </p>

      {/* Live status banner */}
      <section
        aria-label="Current Void of Course Moon status"
        className={`border-2 p-5 mb-6 ${
          status.isVoc ? "border-seal bg-parchment-deep" : "border-line bg-card"
        }`}
      >
        <p className="text-[11px] uppercase tracking-[0.25em] text-seal mb-1">
          Live Status · {loc.name}
        </p>
        <h2 className="text-2xl font-bold font-smallcaps">
          {status.isVoc
            ? `Yes — The Moon Is Void of Course in ${SIGN_LABEL[status.moonSign]} ${SIGN_GLYPH[status.moonSign]}`
            : `No — The Moon Is Active in ${SIGN_LABEL[status.moonSign]} ${SIGN_GLYPH[status.moonSign]}`}
        </h2>
        <p className="text-[14px] mt-2 leading-relaxed">
          {status.isVoc ? (
            <>
              The Moon ({status.moonDeg.toFixed(1)}° {SIGN_LABEL[status.moonSign]}) makes no further
              Ptolemaic aspect before entering <b>{SIGN_LABEL[status.nextSign]}</b> at{" "}
              <b>{fmtDateTime(status.signIngressAt, tz)}</b>.
              {status.lessImpeded
                ? ` Note: Lilly marks ${SIGN_LABEL[status.moonSign]} as one of the four signs (Taurus, Cancer, Sagittarius, Pisces) where a void Moon still performs somewhat.`
                : " Traditional electional advice: finish existing work and wait until the sign change before signing, launching, or starting new ventures."}
            </>
          ) : (
            <>
              The Moon ({status.moonDeg.toFixed(1)}° {SIGN_LABEL[status.moonSign]}) next applies by{" "}
              <b>{status.nextAspect?.aspect}</b> to{" "}
              <b>
                {status.nextAspect ? `${PLANET_GLYPH[status.nextAspect.other]} ${PLANET_LABEL[status.nextAspect.other]}` : ""}
              </b>{" "}
              in about <b>{status.nextAspect ? `${status.nextAspect.inHours.toFixed(1)} hours` : ""}</b>. She
              enters <b>{SIGN_LABEL[status.nextSign]}</b> at{" "}
              <b>{fmtDateTime(status.signIngressAt, tz)}</b>.
            </>
          )}
        </p>
        <div className="mt-4 flex flex-wrap gap-3 items-center">
          <button
            type="button"
            onClick={downloadIcs}
            className="border-2 border-seal bg-seal text-card font-bold px-4 py-2 text-[13px] hover:bg-seal-deep"
          >
            Download 30-Day Void Moon Calendar (.ics)
          </button>
          <span className="text-[12px] text-ink-soft">
            {downloaded
              ? "Downloaded! Import into Google Calendar, Apple Calendar, or Outlook."
              : "Works with Google Calendar, Apple Calendar & Outlook — free, no account."}
          </span>
        </div>
      </section>

      {/* 14-day schedule table */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-2 font-smallcaps">
          Next 14 Days of Void-of-Course Moon Windows ({tzOffsetLabel(now, tz)})
        </h2>
        <div className="overflow-x-auto border-2 border-line bg-card">
          <table className="w-full text-left text-[13px] border-collapse">
            <thead>
              <tr className="border-b-2 border-line bg-parchment-deep">
                <th className="p-2.5">Void Begins</th>
                <th className="p-2.5">Ends (Sign Ingress)</th>
                <th className="p-2.5">Duration</th>
                <th className="p-2.5">Moon Sign → Next</th>
                <th className="p-2.5">Last Classical Aspect</th>
                <th className="p-2.5">Traditional Note</th>
              </tr>
            </thead>
            <tbody>
              {windows.map((w, i) => (
                <tr key={i} className="border-b border-line/50">
                  <td className="p-2.5 whitespace-nowrap">{fmtDateTime(w.start, tz)}</td>
                  <td className="p-2.5 whitespace-nowrap font-bold">{fmtDateTime(w.end, tz)}</td>
                  <td className="p-2.5 whitespace-nowrap">{fmtDuration(w.end.getTime() - w.start.getTime())}</td>
                  <td className="p-2.5 whitespace-nowrap">
                    {SIGN_GLYPH[w.sign]} {SIGN_LABEL[w.sign]} → {SIGN_GLYPH[w.nextSign]} {SIGN_LABEL[w.nextSign]}
                  </td>
                  <td className="p-2.5">
                    {w.lastAspect
                      ? `${PLANET_GLYPH[w.lastAspect.other]} ${PLANET_LABEL[w.lastAspect.other]} (${w.lastAspect.aspect})`
                      : "—"}
                  </td>
                  <td className="p-2.5 text-ink-soft">
                    {w.lessImpeded ? "Less impeded (Lilly)" : "Avoid new launches"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Conversion bridge to Archaic Yames */}
      <section className="border-2 border-seal bg-card p-5 mb-8">
        <h2 className="text-lg font-bold font-smallcaps mb-1">
          Need Your Own Personal Strong Days — Not Just the General Moon?
        </h2>
        <p className="text-[13px] text-ink-soft leading-relaxed mb-3">
          Avoiding a Void-of-Course Moon keeps a launch from stalling, but the strongest days depend on how
          the sky hits <em>your</em> birth chart. Archaic Yames prepares hand-worked personal timing within 48 hours:
        </p>
        <div className="flex flex-wrap gap-3 text-[13px]">
          <a
            href={powerDaysUrl}
            onClick={() => trackOutbound("cta_voc_power_days", powerDaysUrl)}
            className="inline-block border-2 border-seal bg-seal text-card font-bold px-4 py-2 hover:bg-seal-deep"
          >
            Your 3 Power Days ($3) →
          </a>
          <a
            href={gateUrl}
            onClick={() => trackOutbound("cta_voc_gate", gateUrl)}
            className="inline-block border-2 border-line px-4 py-2 font-bold hover:bg-parchment-deep"
          >
            Business Launch Election ($97) →
          </a>
        </div>
      </section>

      {/* Traditional explanation */}
      <section className="max-w-3xl space-y-3 text-[14px] mb-6">
        <h2 className="text-xl font-bold font-smallcaps">How Classical Astrology Defines Void of Course</h2>
        <p>
          In William Lilly's <i>Christian Astrology</i> (1647), the Moon is Void of Course after she
          completes her last applying Ptolemaic aspect (conjunction, sextile, square, trine, or opposition)
          to any of the other six traditional planets (Sun, Mercury, Venus, Mars, Jupiter, Saturn) and makes
          no further major aspect before crossing into the next zodiac sign.
        </p>
        <p>
          Traditional electional astrologers avoid beginning major contracts, product launches, or important
          purchases while the Moon is void — because ventures begun then tend to drift, stall, or turn out
          differently than intended. Routine maintenance, rest, and wrapping up unfinished work are well suited
          to void windows.
        </p>
      </section>

      <nav aria-label="Next steps" className="border-t-2 border-line mt-6 pt-4 text-[13px]">
        <b>Next:</b>{" "}
        <Link to="/launches" className="underline">Electional Astrology Calculator</Link> ·{" "}
        <Link to="/horary" className="underline">Free Horary Chart Calculator</Link> ·{" "}
        <Link to="/clock" className="underline">Live Shield Astrological Clock</Link>
      </nav>
    </div>
  );
}
