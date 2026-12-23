// Join popup — invites the visitor to The Thread — Free Circle on Whop.
// Shows once per session, after a short read, never in the iframe embed.
// Owner direction 2026-11-29: a popup to join the free Whop community, with
// the lineage plainly stated — mages of an ancient lineage, quality free
// astro magic. Dismissal is remembered for the session only.

import { useEffect, useState } from "react";
import { archaicYamesUrl, trackOutbound } from "@/site/analytics";

const KEY = "cm-join-popup-seen";

export default function JoinPopup() {
  const [open, setOpen] = useState(false);
  const readingUrl = archaicYamesUrl("popup", "horary_reading", "/");
  const powerDaysUrl = archaicYamesUrl("popup", "power_days", "/power-days/");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    const id = setTimeout(() => setOpen(true), 12000);
    return () => clearTimeout(id);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // private mode: the popup simply will not repeat this session
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/60 p-4"
      onClick={close}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="join-popup-h"
        className="border-4 border-double border-seal bg-card max-w-md w-full p-6 text-center shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-seal mb-2">
          Traditional Astrology · Read By Hand
        </p>
        <h2 id="join-popup-h" className="text-2xl font-bold font-smallcaps mb-3">
          One Question, Read From Your Chart
        </h2>
        <p className="text-[14px] leading-relaxed text-ink-soft mb-3">
          Every calculator on The Cunning Man is free. When you have one real
          question on money, love, or timing, our astrologer works your chart
          by hand in the line of Lilly, Bonatti, and Valens.
        </p>
        <p className="text-[14px] leading-relaxed mb-5">
          Written horary &amp; natal answer, your best &amp; worst days over the
          next 30 days, and a personal voice note — delivered in <b>48 hours</b>.
        </p>
        <a
          href={readingUrl}
          className="inline-block border-2 border-seal bg-seal text-card font-bold px-5 py-2.5 hover:bg-seal-deep"
          onClick={() => {
            trackOutbound("cta_popup_horary_19", readingUrl);
            close();
          }}
        >
          Ask My Question — $19 (48h) →
        </a>
        <p className="mt-3 text-[13px]">
          <a
            href={powerDaysUrl}
            className="underline font-bold hover:text-seal"
            onClick={() => {
              trackOutbound("cta_popup_power_days_3", powerDaysUrl);
              close();
            }}
          >
            Or try first: Your 3 Power Days ($3) →
          </a>
        </p>
        <p className="mt-3">
          <button
            type="button"
            onClick={close}
            className="text-[12px] underline text-ink-soft hover:text-ink"
          >
            Not now — keep using the free tools
          </button>
        </p>
      </div>
    </div>
  );
}
