import Link from "next/link";
import { ArrowRight } from "./Icons";

export interface Figure {
  value: string;
  label: string;
  /** Product the figure belongs to (home page). Shown first and linked. */
  source?: { name: string; href: string };
}

interface FigureBandProps {
  figures: Figure[];
  /** Accessible name; when given the band is a labelled section. */
  label?: string;
  /** Keep each value on one line (short values such as "MIL-STD-810G"). */
  nowrapValues?: boolean;
}

// Three figures fit on one row from tablet (sm) up; four need desktop (lg).
const cols: Record<number, string> = {
  3: "sm:grid-cols-3 print:grid-cols-3",
  4: "lg:grid-cols-4 print:grid-cols-4",
};
// Cell padding: flush with the container edges in the 2-column phone grid,
// even gutters once the figures share one row (class names spelled out for Tailwind).
const cellLayout: Record<"sm" | "lg", string> = {
  sm: "[&:nth-child(odd)]:pl-0 [&:nth-child(even)]:pr-0 sm:[&:nth-child(even)]:pr-4 sm:[&:nth-child(odd)]:pl-4 sm:first:!pl-0 [&:last-child:nth-child(odd)]:col-span-2 sm:[&:last-child:nth-child(odd)]:col-span-1",
  lg: "[&:nth-child(odd)]:pl-0 [&:nth-child(even)]:pr-0 lg:[&:nth-child(even)]:pr-4 lg:[&:nth-child(odd)]:pl-4 lg:first:!pl-0 [&:last-child:nth-child(odd)]:col-span-2 lg:[&:last-child:nth-child(odd)]:col-span-1",
};

// "Up to 50 km": the qualifier stays, set smaller so the number reads first.
const Value = ({ text }: { text: string }) => {
  const m = /^(Up to) (.+)$/.exec(text);
  if (!m) return <>{text}</>;
  return (
    <>
      <span className="text-sm font-medium text-white/70 sm:text-base xl:text-lg">{m[1]}</span> {m[2]}
    </>
  );
};

// Key-figure strip under a dark hero: one solid band with hairline dividers.
// Used on the home page and on every product page so the pattern looks the same.
// An odd last figure spans the row on phones, so the 2-column grid has no empty cell.
const FigureBand = ({ figures, label, nowrapValues = false }: FigureBandProps) => {
  const Tag = label ? "section" : "div";
  const valueClass = `text-lg font-bold sm:text-2xl xl:text-3xl ${nowrapValues ? "whitespace-nowrap" : ""}`;
  return (
    <Tag aria-label={label} className="relative border-y border-white/10 bg-night-band text-white">
      <div className="container-x">
        <dl className={`grid grid-cols-2 gap-px bg-white/10 ${cols[figures.length] ?? ""}`}>
          {figures.map((f) => (
            <div
              key={`${f.source?.href ?? ""}${f.value}`}
              className={`flex flex-col bg-night-band px-4 py-5 sm:py-6 print:py-3 ${cellLayout[figures.length === 3 ? "sm" : "lg"]} print:[&:last-child:nth-child(odd)]:col-span-1 ${
                f.source ? "group relative" : ""
              }`}
            >
              {f.source ? (
                <>
                  {/* The product is the term: "Et Air 100: Up to 100 km, coverage". */}
                  <dt className="mb-1.5">
                    <Link
                      href={f.source.href}
                      className="inline-flex min-h-6 items-center gap-1 text-[13px] font-medium text-brand-light after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:underline-offset-4 sm:text-sm"
                    >
                      {f.source.name}
                      <ArrowRight width={14} height={14} aria-hidden="true" />
                    </Link>
                  </dt>
                  <dd className={valueClass}><Value text={f.value} /></dd>
                  <dd className="mt-1 text-sm text-white/65">{f.label}</dd>
                </>
              ) : (
                <>
                  <dt className="order-last mt-1 text-sm text-white/65">{f.label}</dt>
                  <dd className={valueClass}><Value text={f.value} /></dd>
                </>
              )}
            </div>
          ))}
        </dl>
      </div>
    </Tag>
  );
};

export default FigureBand;
