import Link from "next/link";
import type { ReactNode } from "react";
import { ProductItems } from "@/app/api/data";
import { productFacts } from "@/app/api/catalog";

// Product comparison. Values are the verbatim strings from catalog.ts (copied
// from each product's features); only presentation is added here.

// Figures such as "Up to 100 km", "5 km", "0.35 Mbps", "15 years".
const FIGURE = /((?:[Uu]p to )?\d+(?:\.\d+)?\s?(?:km|Mbps|years))/g;

/** Same text, with the figures set in bold so they can be compared at a glance. */
const emphasize = (text: string): ReactNode =>
  text.split(FIGURE).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="whitespace-nowrap font-semibold text-ink dark:text-white">{part}</strong>
    ) : (
      part
    )
  );

const NotSpecified = () => <span className="text-steel dark:text-slate-400">Not specified</span>;

const value = (v: string | undefined) => (!v || v === "—" ? <NotSpecified /> : emphasize(v));

const label = "font-mono text-[11px] uppercase tracking-[0.1em] text-steel dark:text-slate-400";

/** One card per product (phones and tablets). The whole card is the link. */
const Cards = ({ className = "" }: { className?: string }) => (
  <ul className={`grid gap-3 ${className}`}>
    {ProductItems.map((p) => {
      const f = productFacts[p.id];
      return (
        <li key={p.id} className="card group relative p-4 transition-colors hover:border-brand/40 dark:hover:border-brand-light/40">
          <Link
            href={`/product/${p.id}/`}
            className="inline-block py-1 font-semibold text-brand after:absolute after:inset-0 after:rounded-2xl after:content-[''] group-hover:underline dark:text-brand-light"
          >
            {p.title}
          </Link>
          <p className="text-sm text-steel dark:text-slate-400">{p.subTitle}</p>
          <dl className="mt-3 grid grid-cols-[88px_1fr] gap-x-3 gap-y-1.5 text-sm text-ink dark:text-slate-200">
            <dt className={label}>Range</dt>
            <dd>{value(f?.range)}</dd>
            {f?.dataRate && f.dataRate !== "—" && (
              <>
                <dt className={label}>Data rate</dt>
                <dd>{value(f.dataRate)}</dd>
              </>
            )}
            <dt className={label}>Mode</dt>
            <dd>{value(f?.mode)}</dd>
            <dt className={label}>Built for</dt>
            <dd>{value(f?.builtFor)}</dd>
          </dl>
        </li>
      );
    })}
  </ul>
);

const Comparison = () => (
  <>
    {/* Phones: collapsed by default to keep the page short */}
    <details className="group mt-8 md:hidden">
      <summary className="btn-secondary w-full cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Compare all {ProductItems.length} products</span>
        <span className="hidden group-open:inline">Hide comparison</span>
      </summary>
      <Cards className="mt-4" />
    </details>

    {/* Tablets: always visible, two cards per row */}
    <Cards className="mt-10 hidden grid-cols-2 md:grid lg:hidden" />

    {/* Desktop: comparison table; the whole row is clickable */}
    <div className="mt-10 hidden overflow-hidden rounded-2xl border border-ink/10 lg:block dark:border-line">
      <table className="w-full table-fixed text-left text-[15px]">
        <caption className="sr-only">Comparison of Ethery Tech products</caption>
        <colgroup>
          <col className="w-[24%]" />
          <col className="w-[30%]" />
          <col className="w-[23%]" />
          <col className="w-[23%]" />
        </colgroup>
        <thead className="bg-mist font-mono text-[11px] uppercase tracking-[0.12em] text-steel dark:bg-panel dark:text-slate-400">
          <tr>
            <th scope="col" className="px-5 py-3.5 font-medium">Product</th>
            <th scope="col" className="px-5 py-3.5 font-medium">Range &amp; data rate</th>
            <th scope="col" className="px-5 py-3.5 font-medium">Operating mode</th>
            <th scope="col" className="px-5 py-3.5 font-medium">Built for</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/10 dark:divide-line">
          {ProductItems.map((p) => {
            const f = productFacts[p.id];
            return (
              <tr key={p.id} className="group relative align-top transition-colors hover:bg-mist dark:hover:bg-white/[0.03]">
                <th scope="row" className="px-5 py-4 font-semibold">
                  <Link
                    href={`/product/${p.id}/`}
                    className="inline-block py-1 text-brand after:absolute after:inset-0 after:content-[''] group-hover:underline dark:text-brand-light"
                  >
                    {p.title}
                  </Link>
                  <span className="block text-sm font-normal text-steel dark:text-slate-400">{p.subTitle}</span>
                </th>
                <td className="px-5 py-4 text-ink dark:text-slate-200">
                  <div>{value(f?.range)}</div>
                  {f?.dataRate && f.dataRate !== "—" && (
                    <div className="mt-2 text-sm">
                      <span className={`${label} mr-2`}>Data rate</span>
                      {value(f.dataRate)}
                    </div>
                  )}
                </td>
                <td className="px-5 py-4 text-ink dark:text-slate-200">{value(f?.mode)}</td>
                <td className="px-5 py-4 text-steel dark:text-slate-300">{value(f?.builtFor)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
    <p className="mt-3 text-sm text-steel dark:text-slate-400">All values are taken from each product’s published features.</p>
  </>
);

export default Comparison;
