// Classical Void-of-Course Moon calculator (William Lilly sign-boundary definition)
// plus RFC 5545 .ics calendar export for Google / Apple / Outlook Calendar.

import { buildHoroscope, lonOf } from "@/astro/engine";
import { norm360, angleDiff } from "@/astro/format";
import { PLANET_LABEL, SIGNS, SIGN_LABEL, type PlanetKey, type SignKey } from "@/astro/constants";

const CLASSICAL_OTHERS: PlanetKey[] = ["sun", "mercury", "venus", "mars", "jupiter", "saturn"];
const PTOLEMAIC = [0, 60, 90, 120, 180] as const;
const ASPECT_LABELS: Record<number, string> = {
  0: "conjunction",
  60: "sextile",
  90: "square",
  120: "trine",
  180: "opposition",
};

// Lilly, Christian Astrology: the Moon performs somewhat even when void in Taurus, Cancer, Sagittarius, Pisces.
export const LESS_IMPEDED_SIGNS = new Set<SignKey>(["taurus", "cancer", "sagittarius", "pisces"]);

export interface VocStatus {
  isVoc: boolean;
  moonSign: SignKey;
  moonDeg: number;
  nextSign: SignKey;
  nextAspect: { other: PlanetKey; aspect: string; inHours: number } | null;
  signIngressAt: Date;
  lessImpeded: boolean;
}

export interface VocWindow {
  start: Date;
  end: Date;
  sign: SignKey;
  nextSign: SignKey;
  lastAspect: { other: PlanetKey; aspect: string } | null;
  lessImpeded: boolean;
}

function sampleBodies(date: Date, lat: number, lng: number) {
  const h = buildHoroscope(date, lat, lng);
  const h2 = buildHoroscope(new Date(date.getTime() + 3600000), lat, lng); // +1h for speed
  const moonLon = lonOf(h, "moon");
  const moonSpd = angleDiff(moonLon, lonOf(h2, "moon")) * 24;
  const others = CLASSICAL_OTHERS.map((k) => {
    const lon = lonOf(h, k);
    const spd = angleDiff(lon, lonOf(h2, k)) * 24;
    return { key: k, lon, spd };
  });
  return { moonLon, moonSpd: moonSpd > 0 ? moonSpd : 13.176, others };
}

function nextMoonAspectBeforeIngress(
  moonLon: number,
  moonSpd: number,
  others: Array<{ key: PlanetKey; lon: number; spd: number }>,
): { other: PlanetKey; angle: number; degAway: number } | null {
  const degLeft = 30 - (norm360(moonLon) % 30);
  let best: { other: PlanetKey; angle: number; degAway: number } | null = null;
  const STEP = 0.25;
  for (const p of others) {
    const ratio = p.spd / moonSpd;
    let prevG = angleDiff(moonLon, p.lon);
    for (let x = STEP; x <= degLeft + 1e-6; x += STEP) {
      const g = prevG + angleDiff(angleDiff(moonLon + x, p.lon + ratio * x), prevG);
      const lo = Math.min(prevG, g);
      const hi = Math.max(prevG, g);
      for (const a of PTOLEMAIC) {
        for (let k = -1; k <= 1; k++) {
          const goal = a + 360 * k;
          if (goal > lo && goal <= hi) {
            if (!best || x < best.degAway) {
              best = { other: p.key, angle: a, degAway: x };
            }
          }
        }
      }
      prevG = g;
    }
  }
  return best;
}

function lastMoonAspectInSign(
  moonLon: number,
  moonSpd: number,
  others: Array<{ key: PlanetKey; lon: number; spd: number }>,
): { other: PlanetKey; aspect: string } | null {
  const degSinceIngress = norm360(moonLon) % 30;
  let best: { other: PlanetKey; angle: number; degBack: number } | null = null;
  const STEP = 0.25;
  for (const p of others) {
    const ratio = p.spd / moonSpd;
    let prevG = angleDiff(moonLon, p.lon);
    for (let x = STEP; x <= degSinceIngress + 1e-6; x += STEP) {
      const g = prevG + angleDiff(angleDiff(moonLon - x, p.lon - ratio * x), prevG);
      const lo = Math.min(prevG, g);
      const hi = Math.max(prevG, g);
      for (const a of PTOLEMAIC) {
        for (let k = -1; k <= 1; k++) {
          const goal = a + 360 * k;
          if (goal >= lo && goal < hi) {
            if (!best || x < best.degBack) {
              best = { other: p.key, angle: a, degBack: x };
            }
          }
        }
      }
      prevG = g;
    }
  }
  return best ? { other: best.other, aspect: ASPECT_LABELS[best.angle] ?? `${best.angle}°` } : null;
}

function signIdxAt(date: Date, lat: number, lng: number): number {
  const h = buildHoroscope(date, lat, lng);
  return Math.floor(norm360(lonOf(h, "moon")) / 30);
}

function refineSignIngress(loMs: number, hiMs: number, startSign: number, lat: number, lng: number): Date {
  let lo = loMs;
  let hi = hiMs;
  while (hi - lo > 60000) {
    const mid = Math.floor((lo + hi) / 2);
    if (signIdxAt(new Date(mid), lat, lng) === startSign) lo = mid;
    else hi = mid;
  }
  return new Date(hi);
}

function isVocAt(date: Date, lat: number, lng: number): boolean {
  const s = sampleBodies(date, lat, lng);
  return nextMoonAspectBeforeIngress(s.moonLon, s.moonSpd, s.others) === null;
}

function refineVocStart(loMs: number, hiMs: number, lat: number, lng: number): Date {
  let lo = loMs;
  let hi = hiMs;
  while (hi - lo > 60000) {
    const mid = Math.floor((lo + hi) / 2);
    if (isVocAt(new Date(mid), lat, lng)) hi = mid;
    else lo = mid;
  }
  return new Date(hi);
}

export function currentVocStatus(now: Date, lat: number, lng: number): VocStatus {
  const s = sampleBodies(now, lat, lng);
  const signIdx = Math.floor(norm360(s.moonLon) / 30);
  const moonSign = SIGNS[signIdx];
  const nextSign = SIGNS[(signIdx + 1) % 12];
  const moonDeg = norm360(s.moonLon) % 30;
  const nextAsp = nextMoonAspectBeforeIngress(s.moonLon, s.moonSpd, s.others);

  // Estimate ingress and refine precisely
  const estHours = (30 - moonDeg) / (s.moonSpd / 24);
  let hiMs = now.getTime() + Math.max(1, estHours + 6) * 3600000;
  while (signIdxAt(new Date(hiMs), lat, lng) === signIdx) {
    hiMs += 6 * 3600000;
  }
  const signIngressAt = refineSignIngress(now.getTime(), hiMs, signIdx, lat, lng);

  return {
    isVoc: nextAsp === null,
    moonSign,
    moonDeg,
    nextSign,
    nextAspect: nextAsp
      ? {
          other: nextAsp.other,
          aspect: ASPECT_LABELS[nextAsp.angle] ?? `${nextAsp.angle}°`,
          inHours: (nextAsp.degAway / s.moonSpd) * 24,
        }
      : null,
    signIngressAt,
    lessImpeded: LESS_IMPEDED_SIGNS.has(moonSign),
  };
}

/** Scan forward `days` days from `from` and return all Void-of-Course Moon windows. */
export function scanVocWindows(from: Date, days: number, lat: number, lng: number): VocWindow[] {
  const windows: VocWindow[] = [];
  const endLimit = from.getTime() + days * 86400000;
  const STEP = 3 * 3600000; // 3-hour scan; Moon stays in a sign ~54 hours
  let cursor = from.getTime();
  let curSign = signIdxAt(new Date(cursor), lat, lng);

  while (cursor < endLimit) {
    // Advance until Moon enters next sign
    let probe = cursor + STEP;
    while (probe < endLimit + 72 * 3600000 && signIdxAt(new Date(probe), lat, lng) === curSign) {
      probe += STEP;
    }
    const ingress = refineSignIngress(probe - STEP, probe, curSign, lat, lng);
    const ingressMs = ingress.getTime();

    // Walk backward from 2 minutes before ingress to find when VoC started
    const justBefore = ingressMs - 120000;
    if (justBefore > from.getTime() - 3600000 && isVocAt(new Date(justBefore), lat, lng)) {
      let back = justBefore - STEP;
      const signStartFloor = Math.max(cursor - 60 * 3600000, ingressMs - 65 * 3600000);
      while (back > signStartFloor && signIdxAt(new Date(back), lat, lng) === curSign && isVocAt(new Date(back), lat, lng)) {
        back -= STEP;
      }
      const vocStart = refineVocStart(back, back + STEP, lat, lng);
      const midSample = sampleBodies(new Date(Math.max(vocStart.getTime() + 60000, justBefore)), lat, lng);
      const sign = SIGNS[curSign];
      const nextSign = SIGNS[(curSign + 1) % 12];
      if (ingressMs >= from.getTime() && vocStart.getTime() <= endLimit) {
        windows.push({
          start: vocStart,
          end: ingress,
          sign,
          nextSign,
          lastAspect: lastMoonAspectInSign(midSample.moonLon, midSample.moonSpd, midSample.others),
          lessImpeded: LESS_IMPEDED_SIGNS.has(sign),
        });
      }
    }

    cursor = ingressMs + 180000;
    curSign = (curSign + 1) % 12;
  }

  return windows;
}

function icsStamp(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    "T" +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    "Z"
  );
}

/** Build an RFC 5545 .ics calendar file for Void-of-Course Moon windows. */
export function buildVocIcs(windows: VocWindow[]): string {
  const nowStamp = icsStamp(new Date());
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//The Cunning Man//Void of Course Moon//EN",
    "CALSCALE:GREGORIAN",
    "X-WR-CALNAME:Void of Course Moon (Traditional)",
  ];
  windows.forEach((w, idx) => {
    const last = w.lastAspect ? `Last classical aspect: Moon ${w.lastAspect.aspect} ${PLANET_LABEL[w.lastAspect.other]}. ` : "";
    const note = w.lessImpeded
      ? "Lilly notes the Moon performs somewhat even when void in Taurus, Cancer, Sagittarius or Pisces. "
      : "Traditional electional rule: avoid launching new ventures or signing new agreements while the Moon is void. ";
    lines.push(
      "BEGIN:VEVENT",
      `UID:voc-${w.start.getTime()}-${idx}@cunning.archaic-yames.uk`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART:${icsStamp(w.start)}`,
      `DTEND:${icsStamp(w.end)}`,
      `SUMMARY:Moon Void of Course (${SIGN_LABEL[w.sign]} -> ${SIGN_LABEL[w.nextSign]})`,
      `DESCRIPTION:${last}${note}Generated at https://cunning.archaic-yames.uk/void-of-course-moon`,
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}
