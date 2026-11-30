import React from "react";
import Link from "next/link";
import DidYouMean from "./DidYouMean";
import { ArrowRight } from "@/components/ui/Icons";

const routes = [
  { href: "/products/", title: "Products", text: "Radio systems, handhelds, UAV, industrial and OEM modules" },
  { href: "/solutions/", title: "Solutions", text: "Defense · UAV · Industrial · Utilities · OEM" },
  { href: "/contact/", title: "Contact", text: "contact@ethery.tech · +374 94 426764" },
];

// 404 (concept B): literal wording on the left; the radio idea lives only in
// the receiver-style readout on the right, where a large "404" dominates.
// No Wi-Fi or "offline" symbols, so it never reads as a connection problem.
const NotFound = () => (
  <section className="relative overflow-hidden">
    <div aria-hidden="true" className="absolute inset-0 bg-grid-light [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
    <div className="container-x relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
      <div className="min-w-0">
        <p className="eyebrow">Error 404 · Page not found</p>
        <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-ink sm:text-6xl dark:text-white">
          We couldn&rsquo;t find that page
        </h1>
        <p className="lead mt-5 max-w-lg">
          The link may be out of date or the address mistyped. These are the pages people usually look for:
        </p>
        <DidYouMean />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">Back to Home</Link>
          <Link href="/contact/?form=demo" className="btn-secondary">Request a demo</Link>
        </div>
        <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10 dark:divide-line dark:border-line">
          {routes.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="group flex min-h-[64px] items-center justify-between gap-4 py-3">
                <span>
                  <span className="block font-semibold text-ink group-hover:text-brand dark:text-white dark:group-hover:text-brand-light">{r.title}</span>
                  <span className="block text-sm text-steel dark:text-slate-400">{r.text}</span>
                </span>
                <ArrowRight className="shrink-0 text-brand dark:text-brand-light" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-steel dark:text-slate-400">
          Or explore <Link href="/about/" className="font-medium text-ink underline underline-offset-4 dark:text-white">About Ethery Tech</Link> and <Link href="/leadership/" className="font-medium text-ink underline underline-offset-4 dark:text-white">Leadership</Link>.
        </p>
      </div>

      <div aria-hidden="true" className="rounded-3xl border border-ink/10 bg-mist p-6 shadow-[0_30px_80px_-40px_rgba(11,27,46,.35)] sm:p-8 dark:border-line dark:bg-panel">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-steel dark:text-slate-400">
          <span>RX · CH 404</span>
          <span className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" />NOT FOUND</span>
        </div>
        <svg viewBox="0 0 520 260" className="mt-6 w-full text-brand dark:text-brand-light">
          <g className="text-ink/10 dark:text-white/10" stroke="currentColor">
            <line x1="0" y1="65" x2="520" y2="65" /><line x1="0" y1="130" x2="520" y2="130" /><line x1="0" y1="195" x2="520" y2="195" />
            <line x1="130" y1="0" x2="130" y2="260" /><line x1="260" y1="0" x2="260" y2="260" /><line x1="390" y1="0" x2="390" y2="260" />
          </g>
          <path d="M0 130 C 20 40, 40 40, 60 130 S 100 220, 120 130 S 160 40, 180 130 S 220 220, 240 130" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <path d="M240 130 C 252 95, 262 110, 272 130 S 290 150, 300 130" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
          <path d="M300 130 H520" stroke="currentColor" strokeOpacity=".3" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
          <text x="318" y="112" fontWeight="700" fontSize="88" className="fill-ink dark:fill-white" style={{ fontFamily: "var(--font-dm-sans)" }}>404</text>
        </svg>
        <div className="mt-6 grid grid-cols-3 gap-3 font-mono text-[11px]">
          <div className="rounded-lg bg-white p-3 dark:bg-night"><div className="text-steel dark:text-slate-500">PATH</div><div className="mt-1 text-ink dark:text-white">unknown</div></div>
          <div className="rounded-lg bg-white p-3 dark:bg-night"><div className="text-steel dark:text-slate-500">CODE</div><div className="mt-1 text-ink dark:text-white">404</div></div>
          <div className="rounded-lg bg-white p-3 dark:bg-night"><div className="text-steel dark:text-slate-500">STATUS</div><div className="mt-1 text-amber-700 dark:text-amber-400">NOT FOUND</div></div>
        </div>
      </div>
    </div>
  </section>
);

export default NotFound;
