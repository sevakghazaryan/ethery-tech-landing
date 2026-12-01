import Link from "next/link";
import type { ReactNode } from "react";

export type Crumb = { href?: string; text: string };

interface PageHeroProps {
  title: string;
  /** Pages that render their own <h1> elsewhere pass "p" so each page keeps exactly one <h1>. */
  titleTag?: "h1" | "p";
  eyebrow?: string;
  lead?: ReactNode;
  breadcrumbs: Crumb[];
  actions?: ReactNode;
  media?: ReactNode;
}

// Dark technical banner shared by every sub page: breadcrumbs, a monospace
// eyebrow, the page title and an optional image or action row.
const PageHero = ({ title, titleTag: TitleTag = "h1", eyebrow, lead, breadcrumbs, actions, media }: PageHeroProps) => (
  <section className="relative overflow-hidden bg-night text-white">
    <div aria-hidden="true" className="absolute inset-0 bg-grid" />
    <div aria-hidden="true" className="absolute inset-0 bg-glow" />
    <div className={`container-x relative grid gap-10 py-12 md:py-16 ${media ? "lg:grid-cols-[1.1fr_1fr] lg:items-center print:grid-cols-[1.5fr_1fr] print:items-center print:gap-6" : ""}`}>
      <div className="min-w-0">
        <nav aria-label="Breadcrumb" className="print:hidden">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/60">
            {breadcrumbs.map((c, i) => (
              <li key={i} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-white/30">/</span>}
                {c.href && i < breadcrumbs.length - 1 ? (
                  <Link href={c.href} className="inline-block py-1 hover:text-white">{c.text}</Link>
                ) : (
                  <span aria-current="page" className="text-white/85">{c.text}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow-on-dark mt-8 print:mt-0">{eyebrow}</p>}
        <TitleTag className={`${eyebrow ? "mt-3" : "mt-8"} text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-white sm:text-5xl`}>
          {title}
        </TitleTag>
        {lead && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{lead}</div>}
        {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row print:hidden">{actions}</div>}
      </div>
      {media && <div className="min-w-0">{media}</div>}
    </div>
  </section>
);

export default PageHero;
