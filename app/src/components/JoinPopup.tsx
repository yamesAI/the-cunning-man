// Join popup — invites the visitor to The Thread — Free Circle on Whop.
// Shows once per session, after a short read, never in the iframe embed.
// Owner direction 2026-11-29: a popup to join the free Whop community, with
// the lineage plainly stated — mages of an ancient lineage, quality free
// astro magic. Dismissal is remembered for the session only.

import { useEffect, useState } from "react";
import { archaicYamesUrl, trackOutbound } from "@/site/analytics";

const JOIN_URL = "https://whop.com/checkout/plan_AMoSmEXF2j31A";
const KEY = "cm-join-popup-seen";

export default function JoinPopup() {
  const [open, setOpen] = useState(false);
  const readingUrl = archaicYamesUrl("popup", "one_question");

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open ]);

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
          Mages of an ancient lineage
        </p>
        <h2 id="join-popup-h" className="text-2xl font-bold font-smallcaps mb-3">
          Free Astro Magic, Kept Properly
        </h2>
        <p className="text-[14px] leading-relaxed text-ink-soft mb-3">
          This site is kept by working mages of an old lineage — the line of
          Agrippa, of Lilly and the Renaissance masters. The tools here are
          free, and so is the circle behind them.
        </p>
        <p className="text-[14px] leading-relaxed mb-5">
          Join <b>The Thread — Free Circle</b> and get quality free astro
          magic in your hands: your power days, the week's best windows, and
          timing posts written by hand, not by a content machine.
        </p>
        <a
          href={JOIN_URL}
          className="inline-block border-2 border-seal bg-seal text-card font-bold px-5 py-2.5 hover:bg-seal-deep"
          onClick={() => {
            trackOutbound("cta_popup_free_circle", JOIN_URL);
            close();
          }}
        >
          Join the Free Circle — no fee →
        </a>
        <p className="mt-3 text-[13px]">
          <a
            href={readingUrl}
            className="underline font-bold hover:text-seal"
            onClick={() => {
              trackOutbound("cta_popup_readings", readingUrl);
              close();
            }}
          >
            Or ask one personal question ($19) at Archaic Yames →
          </a>
        </p>
        <p className="mt-3">
          <button
            type="button"
            onClick={close}
            className="text-[12px] underline text-ink-soft hover:text-ink"
          >
            Not now — the tools on this site are free too
          </button>
        </p>
      </div>
    </div>
  );
}
