import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Mail } from "./Icons";
import { reveal } from "./reveal";

interface CtaBandProps {
  title?: ReactNode;
  text?: ReactNode;
  media?: ReactNode;
  primaryHref?: string;
  primaryLabel?: string;
  /** Show the email address as a second button (default true). */
  showEmail?: boolean;
}

const EMAIL = "contact@ethery.tech";

// Closing call to action used at the end of most pages.
const CtaBand = ({
  title = (<>Security Starts <span className="text-brand-light">With Communication</span></>),
  text = "Let’s build the safest link in your system.",
  media,
  primaryHref = "/contact/?form=demo",
  primaryLabel = "Request demo",
  showEmail = true,
}: CtaBandProps) => (
  <section className="section">
    <div className="container-x">
      <div {...reveal()} className="relative overflow-hidden rounded-3xl border border-transparent bg-night px-6 py-12 text-white sm:px-10 lg:px-14 dark:border-white/10">
        <div aria-hidden="true" className="absolute inset-0 bg-grid" />
        <div aria-hidden="true" className="absolute inset-0 bg-glow" />
        <div className={`relative grid items-center gap-10 ${media ? "lg:grid-cols-[1.3fr_1fr]" : ""}`}>
          <div>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-xl text-lg text-white/75">{text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={primaryHref} className="btn-primary">{primaryLabel} <ArrowRight /></Link>
              {showEmail && <a href={`mailto:${EMAIL}`} className="btn-on-dark"><Mail /> {EMAIL}</a>}
            </div>
          </div>
          {media && <div className="relative flex justify-center">{media}</div>}
        </div>
      </div>
    </div>
  </section>
);

export default CtaBand;
