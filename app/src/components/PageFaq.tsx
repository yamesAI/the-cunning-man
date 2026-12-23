// Renders the per-page FAQ block from src/site/faqs.ts visibly inside <main>,
// guaranteeing 100% parity with staticContent.ts prerendered HTML and FAQPage
// JSON-LD. Returns null on routes without a PAGE_FAQS entry (e.g. /, /vedic,
// /vedic/<graha>, /about, /contact, and 404 pages).

import { useLocation } from "react-router";
import { pageFaq } from "@/site/faqs";

export function PageFaq() {
  const { pathname } = useLocation();
  const items = pageFaq(pathname);
  if (!items || items.length === 0) return null;

  const onClock = pathname.replace(/\/+$/, "") === "/clock";

  return (
    <section
      aria-labelledby="page-faq-h"
      className={
        onClock
          ? "max-w-6xl mx-auto px-4 pb-10 border-t-2 border-line pt-6 font-ui text-ink"
          : "mt-10 border-t-2 border-line pt-6 max-w-4xl"
      }
    >
      <h2 id="page-faq-h" className="text-xl font-bold font-smallcaps mb-3">
        Frequently Asked Questions
      </h2>
      <dl className="space-y-3">
        {items.map((f) => (
          <div key={f.q} className="border-l-2 border-line pl-3">
            <dt className="font-bold text-[14px] font-display">{f.q}</dt>
            <dd className="text-[13px] text-ink-soft mt-0.5 leading-relaxed">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
