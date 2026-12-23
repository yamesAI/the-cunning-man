// Shared guide renderer so React pages visibly display the exact same
// reference guides, tables, and Q&As that scripts/prerender.ts injects into
// static HTML (eliminates raw-HTML vs. hydrated-DOM divergence).

import { Link } from "react-router";
import { GUIDES, type GuideSection } from "@/site/staticContent";

function GuideSectionView({ section }: { section: GuideSection }) {
  return (
    <div className="mt-5">
      {section.heading && (
        <h3 className="text-[16px] font-bold font-display mb-1.5">{section.heading}</h3>
      )}
      {section.paragraphs?.map((p, i) => (
        <p key={i} className="text-[14px] leading-relaxed text-ink mb-2.5">
          {p}
        </p>
      ))}
      {section.list && section.list.length > 0 && (
        <ul className="list-disc ml-5 space-y-1 text-[14px] leading-relaxed text-ink mb-3">
          {section.list.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
      {section.table && (
        <div className="overflow-x-auto my-3">
          <table className="tbl-ledger w-full text-[13px]">
            {section.table.caption && (
              <caption className="text-left font-bold mb-1.5 font-display font-smallcaps text-[13px]">
                {section.table.caption}
              </caption>
            )}
            <thead>
              <tr>
                {section.table.headers.map((h) => (
                  <th key={h} scope="col" className="text-left py-1.5 pr-3 border-b-2 border-line font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, ri) => (
                <tr key={ri} className="border-b border-line/60">
                  {row.map((cell, ci) => (
                    <td key={ci} className={`py-1.5 pr-3 align-top ${ci === 0 ? "font-bold whitespace-nowrap" : ""}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function RouteGuide({
  path,
  maxSections,
  showRelated = true,
  className = "mt-10 border-t-2 border-line pt-6 max-w-4xl",
}: {
  path: string;
  /** Optional slice limit when a page already renders live Q&A sections separately (e.g. /clock). */
  maxSections?: number;
  showRelated?: boolean;
  className?: string;
}) {
  const guide = GUIDES[path];
  if (!guide) return null;
  const sections = maxSections !== undefined ? guide.sections.slice(0, maxSections) : guide.sections;

  return (
    <section aria-label={guide.heading} className={className}>
      <h2 className="text-xl font-bold font-smallcaps mb-2">{guide.heading}</h2>
      {guide.intro.map((p, i) => (
        <p key={i} className="text-[14px] leading-relaxed text-ink mb-3">
          {p}
        </p>
      ))}
      {sections.map((s, i) => (
        <GuideSectionView key={s.heading ?? i} section={s} />
      ))}
      {showRelated && guide.related.length > 0 && (
        <nav aria-label="Keep exploring" className="mt-6 pt-4 border-t border-line">
          <h3 className="text-[14px] font-bold font-smallcaps mb-2">Keep exploring</h3>
          <ul className="space-y-1 text-[13px]">
            {guide.related.map((l) => (
              <li key={l.to}>
                {l.to.startsWith("http") ? (
                  <a href={l.to} className="underline hover:text-seal">
                    {l.label}
                  </a>
                ) : (
                  <Link to={l.to} className="underline hover:text-seal">
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </section>
  );
}
