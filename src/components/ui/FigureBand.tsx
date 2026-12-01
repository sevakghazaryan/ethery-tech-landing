import type { ReactNode } from "react";

export interface Figure {
  value: string;
  label: ReactNode;
}

interface FigureBandProps {
  figures: Figure[];
  /** Accessible name; when given the band is a labelled section. */
  label?: string;
  /** Keep each value on one line (short values such as "MIL-STD-810G"). */
  nowrapValues?: boolean;
}

const lgCols: Record<number, string> = {
  3: "lg:grid-cols-3 print:grid-cols-3",
  4: "lg:grid-cols-4 print:grid-cols-4",
};

// Key-figure strip under a dark hero: one solid band with hairline dividers.
// Used on the home page and on every product page so the pattern looks the same.
const FigureBand = ({ figures, label, nowrapValues = false }: FigureBandProps) => {
  const Tag = label ? "section" : "div";
  return (
    <Tag aria-label={label} className="relative border-y border-white/10 bg-night-band text-white">
      <div className="container-x">
        <dl className={`grid grid-cols-2 gap-px bg-white/10 ${lgCols[figures.length] ?? ""}`}>
          {figures.map((f) => (
            <div
              key={f.value}
              className="flex flex-col bg-night-band px-4 py-5 sm:py-6 print:py-3 [&:nth-child(odd)]:pl-0 [&:nth-child(even)]:pr-0 lg:[&:nth-child(even)]:pr-4 lg:[&:nth-child(odd)]:pl-4 lg:first:!pl-0"
            >
              <dt className="order-last mt-1 text-sm text-white/65">{f.label}</dt>
              <dd className={`text-lg font-bold sm:text-2xl xl:text-3xl ${nowrapValues ? "whitespace-nowrap" : ""}`}>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Tag>
  );
};

export default FigureBand;
