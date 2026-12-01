"use client";

import Link from "next/link";
import { useState } from "react";
import { reveal } from "@/components/ui/reveal";

// Interactive part of the home "How it fits together" section. Kept as a small
// client island: the figures arrive as props, so the product data file is not
// shipped to the browser.

export type LegData = {
  key: "handheld" | "base" | "bridge" | "air";
  title: string;
  fact: { value: string; label: string };
  products: { name: string; id: string }[];
};

type P = [number, number];

type Leg = LegData & {
  /** Diagram geometry (viewBox 480 × 300): the link path, its range label and its end nodes. */
  points: P[];
  label: P;
  nodes: P[];
};

const NODES = {
  handheld: [44, 236] as P,
  base: [168, 196] as P,
  endpoint: [284, 244] as P,
  repeater: [376, 158] as P,
  remote: [452, 244] as P,
  uav: [292, 54] as P,
};

const GEOMETRY: Record<LegData["key"], Pick<Leg, "points" | "label" | "nodes">> = {
  handheld: { points: [NODES.handheld, NODES.base], label: [106, 216], nodes: [NODES.handheld, NODES.base] },
  base: { points: [NODES.base, NODES.endpoint], label: [226, 220], nodes: [NODES.base, NODES.endpoint] },
  bridge: { points: [NODES.base, NODES.repeater, NODES.remote], label: [272, 177], nodes: [NODES.base, NODES.repeater, NODES.remote] },
  air: { points: [NODES.base, NODES.uav], label: [230, 125], nodes: [NODES.base, NODES.uav] },
};

const pathOf = (pts: P[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
const GROUND = 262;
// Ground line with a broad ridge under the repeater.
const RIDGE = `M12 ${GROUND} H300 C340 ${GROUND} 350 176 376 176 C402 176 412 ${GROUND} 448 ${GROUND}`;

// Type sizes in diagram units. The diagram scales to about 0.65× on phones, so
// it uses larger type there to stay readable (about 10–11 px on screen). Both
// sets are rendered and CSS picks one (sm:), so the first paint is already
// right on every screen; a JS media query made phone labels jump after hydration.
const TYPE = {
  desktop: { label: 11, pill: 12.5, char: 7.6, pillH: 26, base: "Base station" },
  phone: { label: 16, pill: 17, char: 10.3, pillH: 34, base: "Base" },
};
type TypeScale = { label: number; pill: number; char: number; pillH: number; base: string };

const NodeLabel = ({ x, y, text, size, anchor = "middle" }: { x: number; y: number; text: string; size: number; anchor?: "start" | "middle" | "end" }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} className="fill-white/60 font-mono uppercase tracking-[0.12em]">{text}</text>
);

// Node names and range pills at one type scale.
const Labels = ({ legs, active, t }: { legs: Leg[]; active: Leg; t: TypeScale }) => (
  <>
    <NodeLabel size={t.label} x={NODES.handheld[0]} y={286} text="Handheld" />
    <NodeLabel size={t.label} x={NODES.base[0]} y={286} text={t.base} />
    <NodeLabel size={t.label} x={NODES.endpoint[0]} y={286} text="Endpoint" />
    <NodeLabel size={t.label} x={NODES.remote[0] + 14} y={286} text="Endpoint" anchor="end" />
    <NodeLabel size={t.label} x={NODES.repeater[0]} y={NODES.repeater[1] - 18} text="Repeater" />
    <NodeLabel size={t.label} x={NODES.uav[0] + 16} y={NODES.uav[1] + 5} text="UAV" anchor="start" />

    {/* Range labels sit on their link; the selected one is highlighted. */}
    {legs.map((l) => {
      const on = l.key === active.key;
      const w = l.fact.value.length * t.char + 22;
      return (
        <g key={`label-${l.key}`} transform={`translate(${l.label[0]} ${l.label[1]})`} style={{ transition: "opacity var(--dur-base) ease" }} opacity={on ? 1 : 0.55}>
          <rect x={-w / 2} y={-t.pillH / 2} width={w} height={t.pillH} rx={t.pillH / 2} className={on ? "fill-brand" : "fill-night stroke-white/20"} />
          <text y={t.pill * 0.36} textAnchor="middle" fontSize={t.pill} className="fill-white font-mono font-medium">{l.fact.value}</text>
        </g>
      );
    })}
  </>
);

const Diagram = ({ legs, active }: { legs: Leg[]; active: Leg }) => {
  const activeNodes = new Set(active.nodes.map((n) => n.join(",")));
  return (
    <svg viewBox="0 0 480 300" className="h-auto w-full" aria-hidden="true">
      {/* Terrain: flat ground with a ridge that blocks the direct line to the far endpoint. */}
      <path
        d={RIDGE + " H468"}
        className="fill-none stroke-white/20"
        strokeWidth="1.5"
      />
      <path d={RIDGE + " Z"} className="fill-white/[0.04]" />
      {/* Base station mast */}
      <path d={`M${NODES.base[0]} ${NODES.base[1]} V${GROUND} M${NODES.base[0] - 10} ${GROUND} L${NODES.base[0]} ${NODES.base[1] + 26} L${NODES.base[0] + 10} ${GROUND}`} className="fill-none stroke-white/35" strokeWidth="1.5" />

      {/* Links: every leg drawn quietly, the selected one bright with data flowing along it. */}
      {legs.map((l) => {
        const on = l.key === active.key;
        return (
          <g key={l.key}>
            <path d={pathOf(l.points)} fill="none" strokeWidth={on ? 2 : 1.5} className={on ? "stroke-brand-light/50" : "stroke-brand-light/20"} style={{ transition: "stroke var(--dur-base) ease" }} />
            {on && <path key={`flow-${l.key}`} d={pathOf(l.points)} fill="none" strokeWidth="2.5" strokeLinecap="round" className="net-flow stroke-brand-light" />}
          </g>
        );
      })}

      {/* Nodes */}
      {Object.values(NODES).map(([x, y]) => {
        const on = activeNodes.has(`${x},${y}`);
        return (
          <g key={`${x},${y}`}>
            {on && <circle key={`ping-${active.key}`} cx={x} cy={y} r="7" className="net-ping fill-brand-light" />}
            <circle cx={x} cy={y} r="6.5" strokeWidth="2" className={on ? "fill-brand-light stroke-brand-light" : "fill-night stroke-brand-light/60"} style={{ transition: "fill var(--dur-base) ease" }} />
          </g>
        );
      })}

      <g className="sm:hidden"><Labels legs={legs} active={active} t={TYPE.phone} /></g>
      <g className="hidden sm:inline"><Labels legs={legs} active={active} t={TYPE.desktop} /></g>
    </svg>
  );
};

const ProductLinks = ({ leg }: { leg: Leg }) => (
  <>
    {leg.products.map((p, j) => (
      <span key={p.id}>
        {j > 0 && ", "}
        <Link href={`/product/${p.id}/`} className="inline-block py-1 font-medium text-brand underline-offset-4 hover:underline dark:text-brand-light">{p.name}</Link>
      </span>
    ))}
  </>
);

const Network = ({ legs: data }: { legs: LegData[] }) => {
  const legs: Leg[] = data.map((l) => ({ ...l, ...GEOMETRY[l.key] }));
  const [activeKey, setActiveKey] = useState(legs[0].key);
  const active = legs.find((l) => l.key === activeKey) ?? legs[0];

  return (
    <div className="mt-10 grid items-start gap-6 lg:mt-12 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
      {/* Diagram first on phones so the picture leads; on the right from lg. */}
      <figure {...reveal()} className="relative overflow-hidden rounded-3xl border border-transparent bg-night px-3 py-4 text-white sm:p-8 lg:order-2 lg:sticky lg:top-28 dark:border-white/10">
        <div aria-hidden="true" className="absolute inset-0 bg-grid" />
        <div aria-hidden="true" className="absolute inset-0 bg-glow opacity-70" />
        <div className="relative">
          <Diagram legs={legs} active={active} />
        </div>
        <figcaption className="relative mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
          Ranges as published for each product
        </figcaption>
      </figure>

      <div className="lg:order-1">
        {/* Phones: a compact 2 × 2 picker with the selected link's products below it.
            From sm: full cards, each with its own product links. */}
        <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-1 sm:gap-3">
          {legs.map((l, i) => {
            const on = l.key === active.key;
            return (
              // Reveal lives on the <li> and the card styling on the inner div, so the reveal
              // transition does not override the card's own border/ring fade. No overflow
              // clipping, so the button's keyboard focus outline is always visible.
              <li key={l.key} {...reveal(i)}>
                <div
                  onMouseEnter={() => setActiveKey(l.key)}
                  className={`card h-full transition-colors ${on ? "border-brand ring-1 ring-brand dark:border-brand-light dark:ring-brand-light" : "hover:border-brand/40 dark:hover:border-brand-light/40"}`}
                >
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActiveKey(l.key)}
                  onFocus={() => setActiveKey(l.key)}
                  className="flex h-full w-full flex-col gap-1 p-3.5 text-left sm:h-auto sm:flex-row sm:items-start sm:gap-4 sm:px-5 sm:pb-2 sm:pt-5"
                >
                  <span className={`font-mono text-xs font-medium sm:mt-0.5 ${on ? "text-brand dark:text-brand-light" : "text-steel dark:text-slate-400"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink sm:hidden dark:text-white">{l.fact.value}</span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-steel sm:mt-0 sm:text-base sm:font-semibold sm:text-ink dark:text-slate-300 sm:dark:text-white">{l.title}</span>
                    <span className="mt-1 hidden text-sm text-steel sm:block dark:text-slate-300">
                      <span className="font-semibold text-ink dark:text-white">{l.fact.value}</span> {l.fact.label}
                    </span>
                  </span>
                </button>
                <p className="hidden pb-5 pl-[3.5rem] pr-5 text-sm sm:block">
                  <ProductLinks leg={l} />
                </p>
                </div>
              </li>
            );
          })}
        </ol>
        {/* Not a live region: the focused button already announces the same figure. */}
        <p className="mt-3 text-sm text-steel sm:hidden dark:text-slate-300">
          <span className="font-semibold text-ink dark:text-white">{active.fact.value}</span> {active.fact.label} · <ProductLinks leg={active} />
        </p>
      </div>
    </div>
  );
};

export default Network;
